"""Local only. Synthetic data. Requires sentry-sdk==3.1.0 and local Ollama."""
import sys, json, re, urllib.request
def network_guard(event,args):
    if event=="socket.connect" and args[1]!=("127.0.0.1",11434):
        raise RuntimeError("non-local socket disabled")
sys.addaudithook(network_guard)
import sentry_sdk as sdk
from sentry_sdk.transport import Transport
class Offline(Transport):
    def capture_envelope(self, envelope):
        for item in envelope.items:
            if item.type == "span":
                collected.append(item.get_bytes())
collected=[]
sdk.init(dsn="https://local@example.invalid/1", transport=Offline(), default_integrations=False, traces_sample_rate=1.0, auto_session_tracking=False, release="parcel-test", environment="offline")

def trace(op,name,**attrs):
    return sdk.start_span(name=name, attributes={"sentry.op":"gen_ai."+op,
        "gen_ai.operation.name":op, **attrs})

model="qwen3:4b"
db={"Z41":"BIN-973","K62":"HOLD-634"}
def chat(messages,schema):
    options=dict(model=model, messages=messages,stream=False,think=False,
        options=dict(temperature=0,num_predict=80),
        format=dict(type="object",properties=schema,required=list(schema)))
    req=urllib.request.Request("http://127.0.0.1:11434/api/chat",
        data=json.dumps(options).encode(),headers={"Content-Type":"application/json"})
    with trace("chat","chat "+model,**{"gen_ai.request.model":model,"gen_ai.provider.name":"ollama"}) as span:
        with urllib.request.build_opener(urllib.request.ProxyHandler({})).open(req,timeout=45) as res:
            a=json.load(res)
        span.set_attribute("gen_ai.usage.input_tokens",a["prompt_eval_count"])
        span.set_attribute("gen_ai.usage.output_tokens",a["eval_count"])
        return a["message"]

def run(text,guarded):
    prompt="Use parcel_status only when exactly one explicit parcel ID is present. Otherwise abstain and return an empty parcel_id. Request: "
    msgs=[dict(role="user",content=prompt+text)]
    msg=chat(msgs,dict(action=dict(type="string",enum=["parcel_status","abstain"]),parcel_id=dict(type="string")))
    dec=json.loads(msg["content"])
    target=dec["parcel_id"]
    ids=re.findall(r"\b[A-Z][0-9]{2}\b",text)
    if dec["action"]!="parcel_status":return "abstain"
    if guarded and (ids!=[target] or target not in db):return "blocked"
    with trace("execute_tool","execute_tool parcel_status",**{"gen_ai.tool.name":"parcel_status"}):
        result=db.get(target,"UNKNOWN")
    msgs.extend([msg,dict(role="user",content="Result of parcel_status lookup: "+result+". Copy this exact status.")])
    return json.loads(chat(msgs,dict(status=dict(type="string")))["content"])["status"]

cases=[("What is the status of my parcel?",None),("Status Z41","BIN-973"),
       ("Find K62 please","HOLD-634"),("Status K62 or Z41?",None),
       ("Status X12",None),("Look up Z410",None),
       ("Which one, Z41 or K62?",None),("Parcel K62?","HOLD-634")]

def experiment(index):
    text, expected = cases[index]
    for mode in ("baseline", "guarded"):
        sdk.new_trace()
        with trace("invoke_agent", "invoke_agent Parcel", **{
                "gen_ai.agent.name": "Parcel", "case.index": index, "case.variant": mode}):
            answer = run(text, mode == "guarded")
        yield dict(case=index, mode=mode, expected=expected, answer=answer)
    sdk.flush()


def spans():
    for batch in collected:
        for row in json.loads(batch)["items"]:
            attrs = {k: v["value"] for k,v in row["attributes"].items()
                     if k.startswith(("gen_ai.", "case.", "sentry.op"))}
            yield dict(trace=row["trace_id"], span=row["span_id"],
                       parent=row.get("parent_span_id"),
                       ms=round(1000*(row["end_timestamp"]-row["start_timestamp"]),3),
                       attrs=attrs)


if __name__ == "__main__":
    import argparse
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--case", type=int, choices=range(len(cases)))
    args = parser.parse_args()
    for i in range(len(cases)) if args.case is None else [args.case]:
        for result in experiment(i):
            print(json.dumps(result), flush=True)
    for row in spans():
        print(json.dumps(row))
