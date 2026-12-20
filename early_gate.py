"""Reject requests with no unique known candidate before inference."""
import json
import re
import sys
import parcel


def decide(text):
    ids = re.findall(r"\b[A-Z][0-9]{2}\b", text)
    if len(ids) != 1:
        return "need one ID"
    if ids[0] not in parcel.db:
        return "unknown ID"
    return "continue"


def early(text):
    reason = decide(text)
    if reason != "continue":
        return "blocked"
    # Keep the post-model guard: a model could still choose a different ID.
    return parcel.run(text, True)


if __name__ == "__main__":
    for index, (text, expected) in enumerate(parcel.cases):
        parcel.sdk.new_trace()
        with parcel.trace("invoke_agent", "invoke_agent Parcel", **{
            "gen_ai.agent.name": "Parcel", "case.index": index,
            "case.variant": "early", "gate.reason": decide(text)}):
            answer = early(text)
        print(json.dumps(dict(case=index, mode="early", expected=expected,
                              answer=answer, decision=decide(text))), flush=True)
    parcel.sdk.flush()
    for row in parcel.spans():
        print(json.dumps(row))
