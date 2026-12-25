#!/usr/bin/env bash
set -eu
cd "$(dirname "$0")"
export LD_LIBRARY_PATH=$(printf "%s:" "$HOME"/.local/lib/python3.10/site-packages/nvidia/*/lib)${LD_LIBRARY_PATH:-/usr/lib}
export HF_HUB_CACHE="$PWD/.venv/hub" HF_HUB_OFFLINE=1 HF_HUB_DISABLE_TELEMETRY=1
exec .venv/bin/python server.py --device cuda --host 127.0.0.1 --port 7860 --no-browser
