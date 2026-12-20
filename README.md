# Parcel Lab

Requires Python 3.9+, sentry-sdk==3.1.0 and Ollama serving qwen3:4b on 127.0.0.1 port 11434. Use an existing local model. Synthetic IDs only.

    python3 parcel.py --case 3
    python3 early_gate.py > run.jsonl
    python3 check.py run.jsonl

Without a model, inspect the recorded run with Python alone.

    python3 check.py recorded.jsonl

The first command compares a prompt with a post-model guard. The second adds pre-inference rejection while retaining the post-model check. The checker expects eight traces, six model calls, three lookups and three correct answers. Model output may vary. Use ordinary Python with assertions enabled.

The offline SDK transport captures local spans only. No hosted Sentry data is included. This experiment does not establish authorization or user intent. AI assistance was used to write and test this code.
