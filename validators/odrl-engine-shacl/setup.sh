#!/bin/sh
# Downloads the SHACL shapes and the ODRL ontology of ODRL-Engine at the commit used by the benchmark
# and installs pyshacl in a Python virtual environment.
# Requirements: curl and Python 3.10 or newer.
# Usage, from the root of this repository: sh validators/odrl-engine-shacl/setup.sh
set -e
DIR=validators/odrl-engine-shacl
VENV=$DIR/.venv
COMMIT=672a9e9c38f539b5d8e9b571d24df515a03433f1

if [ ! -f "$DIR/odrl-shacl.ttl" ] || [ ! -f "$DIR/ODRL22.ttl" ] || [ "$(cat "$DIR/shapes.commit" 2>/dev/null)" != "$COMMIT" ]; then
    curl -sSfL "https://raw.githubusercontent.com/DIPS-Tools/ODRL-Engine/$COMMIT/SHACL/odrl-shacl.ttl" -o "$DIR/odrl-shacl.ttl"
    curl -sSfL "https://raw.githubusercontent.com/DIPS-Tools/ODRL-Engine/$COMMIT/ODRL/ODRL22.ttl" -o "$DIR/ODRL22.ttl"
    echo "$COMMIT" > "$DIR/shapes.commit"
fi

if [ ! -x "$VENV/bin/python" ]; then
    python3 -m venv "$VENV"
fi
"$VENV/bin/pip" install --quiet --disable-pip-version-check -r "$DIR/requirements.txt"
echo "The SHACL shapes of ODRL-Engine are ready."
