# odrl-validator test suite

Small test policies that we wrote for the requirements that the other folders do not cover well. Each policy tests one requirement, and most of them have only one error.
The first ones come from the tests of [odrl-force/odrl-validator](https://github.com/odrl-force/odrl-validator).

There is one folder for each category of the evaluation: `core`, `normalization`, `constraints`, `profiles`, `conflicts` and `syntax`.

The name of each file is `<requirement>-<result>-<description>.ttl`:

- `requirement`: the main requirement that the policy tests, from the [list of requirements](https://github.com/odrl-force/odrl-validator/blob/main/docs/Requirements.md) (`R..`, `N..` or `I..`). The other requirements are in expected.json.
- `result`: `valid` or `invalid`. In `conflicts` it is `conflict` or `no-conflict`. A policy with a conflict is still valid.
- `description`: a few words about the policy.

For example, `constraints/R51-invalid-datetime-with-isa.ttl` tests R51 and is invalid.

The expected results are in [expected.json](expected.json).
