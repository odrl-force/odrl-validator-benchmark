# SHACL shapes of ODRL-Engine

[ODRL-Engine](https://github.com/DIPS-Tools/ODRL-Engine) (commit `672a9e9`) validates and evaluates ODRL policies. To validate a
policy, `validate.py` uses the SHACL shapes in `SHACL/odrl-shacl.ttl`, which come from
[woutslabbinck/ODRL-shape](https://github.com/woutslabbinck/ODRL-shape).

The shapes check the IRI of the policy, the action and target of the rules, the assigner and assignee in an Offer or an
Agreement, the parts of a constraint, which rules can be inside other rules (for example, no remedy in a permission), and that
constraints and refinements are in the right place.

## How it is run

`setup.sh` downloads `odrl-shacl.ttl` and the ODRL ontology `ODRL/ODRL22.ttl` at that commit, and installs pyshacl
(`requirements.txt`) in `.venv`. `run.py` validates each policy as `validate.py` does (pyshacl, `inference="rdfs"` and
`ODRL22.ttl` as `ont_graph`) and writes `evaluation/results/odrl-engine-shacl.csv`. Files that cannot be read are `Error`.

The shapes are used as they are, without changes. ODRL-Engine also has `atomic-odrl-shacl.ttl` for a strict mode, but it is not
the default, so we do not use it.

## Things to know when reading the results

- In an Offer only one rule needs an assigner, and in an Agreement only one rule needs an assigner and an assignee. The
  validation wiki asks for them in every rule.
- An unknown action or leftOperand is always accepted. The shapes ask for an `odrl:Action` and an `odrl:LeftOperand`, but the
  RDFS inference with the ODRL ontology gives these types to any value of `odrl:action` and `odrl:leftOperand`. Profiles,
  the operators of each leftOperand and conflicts are not checked.
- Many checks are inside an `sh:or`, so when one fails the message is only
  `Node ... must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]`.
  In `translation.json` this message is mapped to all the errors that it can mean.
