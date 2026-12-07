# odrl-validator test suite

Small test policies that we wrote for the [list of requirements](https://github.com/odrl-force/odrl-validator/blob/main/docs/Requirements.md), for the requirements that the other folders do not cover well. Each policy tests one requirement, and most of them have only one error.
The first ones come from the tests of [odrl-force/odrl-validator](https://github.com/odrl-force/odrl-validator).

There is one folder for each category of the evaluation:

- `core`: policies, rules, actions, constraints, parties and assets.
- `constraints-compatibility`: the operators that each leftOperand allows, and the type of its rightOperand.
- `normalization`: policies that are only right after the normalization (N1-N10). Some of them have a conflict that only appears after the normalization.
- `profiles`: terms from profiles (TOSL and DPV-ODRL).
- `conflicts`: conflicts between rules.

The name of each file is `<requirement>-<result>-<description>.ttl`:

- `requirement`: the main requirement that the policy tests (`R..`, `N..` or `I..`). The other requirements are in expected.json.
- `result`:
  - `valid` or `invalid`.
  - `warning`: the policy only gives a warning, so it is valid.
  - `conflict` or `no-conflict`: a policy with a conflict is still valid.
- `description`: a few words about the policy.

For example, `constraints-compatibility/R69-invalid-meteredtime-operator.ttl` tests R69 and is invalid.

Some requirements cannot have an invalid policy, because the normalization changes the policy before the validation. For example, a rule with two targets (R14) is split into two rules (N5).

The expected results are in [expected.json](expected.json).
