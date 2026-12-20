"""Check early gate trace structure and count inference from captured spans."""
import json
import sys

with open(sys.argv[1]) as stream:
    records = [json.loads(line) for line in stream]
answers = [r for r in records if "case" in r]
roots = [r for r in records if r.get("parent", False) is None]
assert len(answers) == len(roots) == len({r["trace"] for r in roots}) == 8
assert sorted(r["case"] for r in answers) == list(range(8))
assert sorted(r["attrs"]["case.index"] for r in roots) == list(range(8))
expected = {1: "BIN-973", 2: "HOLD-634", 7: "HOLD-634"}
tokens = calls = tools = 0
for root in roots:
    index = root["attrs"]["case.index"]
    answer, = [r for r in answers if r["case"] == index]
    assert answer["answer"] == expected.get(index, "blocked")
    children = [r for r in records if r.get("trace") == root["trace"] and r != root]
    assert all(r["parent"] == root["span"] for r in children)
    ops = [r["attrs"]["gen_ai.operation.name"] for r in children]
    assert sorted(ops) == (["chat", "chat", "execute_tool"] if index in expected else [])
    calls += ops.count("chat")
    tools += ops.count("execute_tool")
    tokens += sum(v for r in children for k,v in r["attrs"].items() if k.endswith("_tokens"))
assert len(records) == len(answers) + len(roots) + calls + tools
print("Model calls", calls, "Tool calls", tools, "Tokens", tokens)
