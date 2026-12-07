# odrl-validator-benchmark
A benchmark to compare ODRL policy validators. All the validators are run on the same dataset of valid and invalid policies.

We compare these validators:

- [odrl-validator](https://github.com/odrl-force/odrl-validator), commit `dc10ea9` (pull request #12), with the TOSL and DPV-ODRL profiles
- [odrlapi](https://github.com/oeg-upm/licensius/tree/master/odrlapi), commit `9949458`
- The SHACL shapes of [odrl-multi-agent-llm](https://github.com/Daham-Mustaf/odrl-multi-agent-llm) (`odrl-multi-agent-shacl`), commit `c701396`, see [its README](validators/odrl-multi-agent-shacl/README.md)
- The SHACL shapes of [AgentODRL](https://github.com/keman-ruc/wanle-Agentodrl) (`agentodrl-shacl`), commit `d55ed23`, see [its README](validators/agentodrl-shacl/README.md)

You can find the results in [evaluation/results/summary.md](evaluation/results/summary.md), and the errors that each validator found in every policy in [evaluation/results/errors.md](evaluation/results/errors.md).

## Structure

- `dataset/`: the policies, with one folder for each source. Every folder has an `expected.json` with the expected result of each policy, and a README that explains where the policies come from and what we changed.

  | Folder | Policies | Invalid | Valid | Source |
  |---|---|---|---|---|
  | [odrlapi-samples](dataset/odrlapi-samples) | 90 | 55 | 35 | Examples of odrlapi, and our fixed versions of some of them |
  | [odrl-evaluator-test-suite](dataset/odrl-evaluator-test-suite) | 29 | 12 | 17 | ODRL Test Suite (SolidLab) |
  | [odrl-validator-test-suite](dataset/odrl-validator-test-suite) | 130 | 90 | 40 | Tests of odrl-validator, and small tests that we wrote for the list of requirements |
  | [tosl/tosl-openai](dataset/tosl/tosl-openai) | 41 | 2 | 39 | OpenAI Europe Terms of Use, TOSL profile |
  | [tosl/tosl-elsevier](dataset/tosl/tosl-elsevier) | 17 | 0 | 17 | Elsevier API Service Agreement, TOSL profile |
  | [odrl-dpv](dataset/odrl-dpv) | 29 | 0 | 29 | DPV-ODRL profile (SDS 2026) |
  | **Total** | **336** | **159** | **177** | |
- `validators/`: one folder for each validator, with everything needed to run it on the dataset.
- `evaluation/`: `evaluate.mjs` compares the results of the validators with the expected ones. A policy is invalid for a validator when the validator gives a violation; warnings and conflicts are not counted. To compare the messages of each validator with the expected errors, we map them with `translation.json`. Everything is saved in `evaluation/results/`, also the time of each validator (`times.csv`, RQ4 in the summary).

## How to run

You need git, curl, Node 20 or newer, Java 11 or newer, Maven and Python 3.10 or newer.

```sh
git clone https://github.com/odrl-force/odrl-validator-benchmark.git
cd odrl-validator-benchmark
sh run-benchmark.sh
```

It takes around 12 minutes, most of it for odrlapi. The results are saved in `evaluation/results/` and the summary is printed at the end.

The script downloads every validator at a fixed commit, so everybody gets the same results:

- odrl-validator: from GitHub, at the commit in `validators/odrl-validator/package.json`.
- odrlapi: from the licensius repository, at the commit in `validators/odrlapi/setup.sh`. It is built locally with Maven.
- The SHACL shapes of odrl-multi-agent-llm: from GitHub, at the commit in `validators/odrl-multi-agent-shacl/setup.sh`. pyshacl is installed in a `.venv` folder inside that folder.
- The SHACL shapes of AgentODRL: the same, with `validators/agentodrl-shacl/setup.sh`.

## License

The code of this repository has the [MIT License](LICENSE.md).

The policies in `dataset/` are copied from other projects, so they keep the license of their source. The validators are not copied in this repository: `run-benchmark.sh` downloads them, and they keep their own license.

| | Source | License |
|---|---|---|
| **Policies** | | |
| odrlapi-samples | [oeg-upm/licensius](https://github.com/oeg-upm/licensius) | MIT |
| odrl-evaluator-test-suite | [SolidLabResearch/ODRL-Test-Suite](https://github.com/SolidLabResearch/ODRL-Test-Suite) | MIT |
| odrl-validator-test-suite | [odrl-force/odrl-validator](https://github.com/odrl-force/odrl-validator) and this repository | MIT |
| tosl/tosl-openai, tosl/tosl-elsevier | [isa-group/tosl](https://github.com/isa-group/tosl) | CC BY 4.0 |
| odrl-dpv | [besteves4/SDS2026-DPV-ODRL-mapping](https://github.com/besteves4/SDS2026-DPV-ODRL-mapping) | CC BY-SA 4.0 |
| **Validators (downloaded)** | | |
| odrl-validator | [odrl-force/odrl-validator](https://github.com/odrl-force/odrl-validator) | MIT |
| odrlapi | [oeg-upm/licensius](https://github.com/oeg-upm/licensius) | MIT |
| odrl-multi-agent-shacl | [Daham-Mustaf/odrl-multi-agent-llm](https://github.com/Daham-Mustaf/odrl-multi-agent-llm) | MIT |
| agentodrl-shacl | [keman-ruc/wanle-Agentodrl](https://github.com/keman-ruc/wanle-Agentodrl) | Apache 2.0 |
