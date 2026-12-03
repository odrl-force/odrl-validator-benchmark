# SHACL shapes of AgentODRL

[AgentODRL](https://github.com/keman-ruc/wanle-Agentodrl) (commit `d55ed23`) generates ODRL policies with LLM agents. To check the
generated policies, `ODRL_V3/ODRL_Check.py` uses the SHACL shapes in `ODRL_V3/data_preparation/shacl_for_validation/`. The
shapes say that they were written by Daham Mustafa ("drk shapes 0.01"), but they are not the same as the shapes of
[odrl-multi-agent-llm](../odrl-multi-agent-shacl): they have other rules and other messages.

The folder has three files, but `ODRL_Check.py` only uses `ODRL_Rule_Shapes.ttl` (its default file), so the benchmark also uses
only this one. The benchmark uses only the shapes, without any LLM, so the results are always the same.

## How it is run

`setup.sh` downloads `ODRL_Rule_Shapes.ttl` at that commit and installs pyshacl (`requirements.txt`) in `.venv`. `run.py`
validates each policy as `ODRL_Check.py` does (pyshacl, `inference="rdfs"`, `advanced=True`) and writes
`evaluation/results/agentodrl-shacl.csv`. Files that cannot be read are `Error`.

`ODRL_Check.py` reads the policies as JSON-LD. Our policies are in Turtle, so `run.py` reads them as Turtle. This does not
change the RDF graph that is validated.

The shapes are used as they are, without changes.

## Things to know when reading the results

- The shapes ask for things that the ODRL Information Model does not require: `dc:title`, `dc:creator`, `dc:description`,
  `dc:issued` (an `xsd:dateTime`) and `odrl:profile` in every policy, an `odrl:uid` in every policy, party, asset and constraint,
  and an assigner, an assignee and at least one constraint in every permission and prohibition. Almost no policy of the dataset
  has all of this, so almost every valid policy is rejected. In `translation.json` these messages are not mapped to any error.
- The policy shape uses `sh:targetClass odrl:Policy, odrl:Set`, so an `odrl:Offer` or an `odrl:Agreement` is only checked if it
  is also typed as `odrl:Policy` or `odrl:Set`.
- Many messages have no `sh:message`, so pyshacl writes its own one, for example `Less than 1 values on :perm1->odrl:assigner`.
