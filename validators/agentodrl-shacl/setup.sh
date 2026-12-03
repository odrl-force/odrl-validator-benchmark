#!/bin/sh
# Downloads the SHACL shapes of AgentODRL at the commit used by the benchmark
# and installs pyshacl in a Python virtual environment.
# Requirements: curl and Python 3.10 or newer.
# Usage, from the root of this repository: sh validators/agentodrl-shacl/setup.sh
set -e
DIR=validators/agentodrl-shacl
VENV=$DIR/.venv
COMMIT=d55ed231ba7de6c788b24ba82a4a681d0872e093

if [ ! -f "$DIR/ODRL_Rule_Shapes.ttl" ] || [ "$(cat "$DIR/shapes.commit" 2>/dev/null)" != "$COMMIT" ]; then
    curl -sSfL "https://raw.githubusercontent.com/keman-ruc/wanle-Agentodrl/$COMMIT/ODRL_V3/data_preparation/shacl_for_validation/ODRL_Rule_Shapes.ttl" -o "$DIR/ODRL_Rule_Shapes.ttl"
    echo "$COMMIT" > "$DIR/shapes.commit"
fi

if [ ! -x "$VENV/bin/python" ]; then
    python3 -m venv "$VENV"
fi
"$VENV/bin/pip" install --quiet --disable-pip-version-check -r "$DIR/requirements.txt"
echo "The SHACL shapes of AgentODRL are ready."
