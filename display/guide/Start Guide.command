#!/bin/sh
set -eu
cd "$(dirname "$0")"
if [ -x .venv/bin/python ]; then
    exec .venv/bin/python -m retro_guide "$@"
fi
exec uv run --locked python -m retro_guide "$@"
