# Run Parcel Lab locally

Use Python 3.9+ and an existing Ollama installation with qwen3:4b running on 127.0.0.1 port 11434. Run these commands from a checkout in a virtual environment.

    python3 -m pip install sentry-sdk==3.1.0
    python3 live.py

Open [the local judge screen](http://127.0.0.1:18761/) on that computer. Click Run all three. The server accepts eight fixed synthetic prompts. Stop it with Ctrl+C.

Try “Status K62 or Z41?” first. The model may pick one ID without justification. Compare the guarded run with the early rejection that needs no model calls. Next try “Status Z41” to confirm the service can still answer. Expect BIN-973. Answers can vary. Each comparison runs sequentially, so cold starts can affect the first latency. The isolated SDK transport exports no cloud data.

Without Ollama, [compare the recorded traces](https://estona815.github.io/parcel-lab/incident.html).
