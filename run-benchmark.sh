#!/bin/sh
# Runs the whole benchmark: downloads the validators, validates the dataset with each one, and compares the results.
# Requirements: git, curl, Node 20 or newer, Java 11 or newer, Maven, and Python 3.10 or newer.
# Usage, from the root of this repository: sh run-benchmark.sh
set -e

# The time of each validator is saved in evaluation/results/times.csv.
# Only the validation is measured, not the download or the installation.
TIMES=evaluation/results/times.csv
echo "validator,seconds,files" > $TIMES
FILES=$(find dataset -name '*.ttl' | wc -l | tr -d ' ')
START=0
start() { START=$(date +%s); }
stop() { echo "$1,$(($(date +%s) - START)),$FILES" >> $TIMES; }

echo "1/7 Preparing odrlapi (downloaded and built only the first time)"
sh validators/odrlapi/setup.sh

echo "2/7 Installing odrl-validator and validating the dataset"
npm install --silent --prefix validators/odrl-validator
start
node validators/odrl-validator/run.js > /dev/null
stop odrl-validator

echo "3/7 Installing the SHACL shapes of odrl-multi-agent-llm and validating the dataset"
sh validators/odrl-multi-agent-shacl/setup.sh
start
validators/odrl-multi-agent-shacl/.venv/bin/python validators/odrl-multi-agent-shacl/run.py > /dev/null
stop odrl-multi-agent-shacl

echo "4/7 Installing the SHACL shapes of AgentODRL and validating the dataset"
sh validators/agentodrl-shacl/setup.sh
start
validators/agentodrl-shacl/.venv/bin/python validators/agentodrl-shacl/run.py > /dev/null
stop agentodrl-shacl

echo "5/7 Validating the dataset with odrlapi (about 10 minutes)"
start
sh validators/odrlapi/run.sh
stop odrlapi

echo "6/7 Installing the SHACL shapes of ODRL-Engine and validating the dataset"
sh validators/odrl-engine-shacl/setup.sh
start
validators/odrl-engine-shacl/.venv/bin/python validators/odrl-engine-shacl/run.py > /dev/null
stop odrl-engine-shacl

echo "7/7 Comparing the results"
# The same results without our own test suite, in evaluation/results-without-odrl-validator-test-suite/
node evaluation/evaluate.mjs --exclude odrl-validator-test-suite --out evaluation/results-without-odrl-validator-test-suite > /dev/null
node evaluation/evaluate.mjs
