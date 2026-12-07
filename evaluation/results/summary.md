# Summary

We validated 336 policies from `dataset/` (odrl-dpv, odrl-evaluator-test-suite, odrl-validator-test-suite, odrlapi-samples, tosl/tosl-elsevier, tosl/tosl-openai).
A validator rejects a policy when it gives at least one violation. Warnings and conflicts are not counted here.

## Dataset

There are 336 policies: 159 invalid and 177 valid.
The invalid policies have 188 expected errors in total, because some of them have more than one error. There are 103 different kinds of errors.
The policies test 128 requirements of the [list of requirements](https://github.com/odrl-force/odrl-validator/blob/main/docs/Requirements.md).
Policies with a conflict between rules: 8.

Number of policies in each folder and category (invalid / valid):

| Folder | Policies | Core | Normalization | Constraints | Profiles | Conflicts | Syntax |
|---|---|---|---|---|---|---|---|
| odrl-dpv | 29 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 29 | 0 / 0 | 0 / 0 |
| odrl-evaluator-test-suite | 29 | 12 / 5 | 0 / 2 | 0 / 10 | 0 / 0 | 0 / 0 | 0 / 0 |
| odrl-validator-test-suite | 130 | 44 / 11 | 0 / 10 | 41 / 14 | 5 / 1 | 0 / 4 | 0 / 0 |
| odrlapi-samples | 90 | 36 / 16 | 3 / 16 | 3 / 0 | 7 / 2 | 0 / 1 | 6 / 0 |
| tosl/tosl-elsevier | 17 | 0 / 0 | 0 / 2 | 0 / 0 | 0 / 15 | 0 / 0 | 0 / 0 |
| tosl/tosl-openai | 41 | 0 / 0 | 0 / 3 | 1 / 0 | 1 / 36 | 0 / 0 | 0 / 0 |
| **Total** | **336** | **92 / 32** | **3 / 33** | **45 / 24** | **13 / 83** | **0 / 5** | **6 / 0** |

The columns group these categories of expected.json: Core is Policy, Rule, Action, Constraint, Party and Asset; Constraints is Constraint compatibility; Profiles is Profile; Conflicts is Inconsistency.

## RQ1. Detection

How good is each validator at telling apart valid and invalid policies? We take the invalid policies as the positive class:

- TP: invalid policy that the validator rejects
- FN: invalid policy that the validator accepts
- FP: valid policy that the validator rejects
- TN: valid policy that the validator accepts

So TP + FN = 159 (the invalid policies) and FP + TN = 177 (the valid policies).

| Validator | TP | FN | FP | TN | Precision | Recall | F1 | Balanced accuracy |
|---|---|---|---|---|---|---|---|---|
| odrl-validator | 157 | 2 | 9 | 168 | 0.95 | 0.99 | 0.97 | 0.97 |
| odrlapi | 55 | 104 | 9 | 168 | 0.86 | 0.35 | 0.49 | 0.65 |
| odrl-multi-agent-shacl | 157 | 2 | 133 | 44 | 0.54 | 0.99 | 0.70 | 0.62 |
| agentodrl-shacl | 142 | 17 | 170 | 7 | 0.46 | 0.89 | 0.60 | 0.47 |

- Precision = TP / (TP + FP): when the validator says invalid, how often it is right. Low precision means many false alarms.
- Recall = TP / (TP + FN): how many of the invalid policies it finds. Low recall means that many errors are missed.
- Balanced accuracy = (TP / (TP + FN) + TN / (TN + FP)) / 2: the mean of the hits in invalid and in valid policies. 1 is perfect and 0.5 is like tossing a coin.

### Rejected for the right reason

Sometimes a validator rejects an invalid policy, but because of a different error. In this table a policy only counts if the validator gives one of the errors we expected.
To compare them, we map the messages of each validator to our errors with `evaluation/translation.json`. You can see the errors of every policy in [errors.md](errors.md).

- Invalid policies rejected: the TP of the table above, out of the 159 invalid policies.
- Rejected for the right reason: invalid policies where the validator gives at least one of the expected errors.
- Expected errors found: here we count errors, not policies. The 159 invalid policies have 188 expected errors.
- Other errors: messages that are not one of the expected errors, in all the policies (also in the valid ones).

| Validator | Invalid policies rejected | Rejected for the right reason | Expected errors found | Other errors |
|---|---|---|---|---|
| odrl-validator | 157/159 | 157/159 | 185/188 | 25 |
| odrlapi | 55/159 | 51/159 | 51/188 | 18 |
| odrl-multi-agent-shacl | 157/159 | 46/159 | 50/188 | 364 |
| agentodrl-shacl | 142/159 | 28/159 | 32/188 | 2278 |

## RQ2. Coverage

In which categories each validator works well and in which it fails? For each category we calculate the F1 score, 2·TP / (2·TP + FN + FP), where:

- TP: invalid policy rejected for the right reason (the validator gives one of the expected errors)
- FN: invalid policy accepted, or rejected for another reason
- FP: valid policy rejected

For Conflicts, TP is an expected conflict that the validator finds, FN an expected conflict that it does not find, and FP a conflict found in a policy without conflicts.
Each column only counts the policies of its category (see the dataset table), so TP + FN is the number of invalid policies of the category.
With few invalid policies in a category, one more hit or miss changes the score a lot.
The score goes from 0 (worst) to 1 (best). A "–" means that there are no policies in that category.

| Validator | Core | Normalization | Constraints | Profiles | Conflicts | Syntax |
|---|---|---|---|---|---|---|
| odrl-validator | 0.99 (TP 90, FN 2, FP 0) | 1.00 (TP 3, FN 0, FP 0) | 1.00 (TP 45, FN 0, FP 0) | 0.74 (TP 13, FN 0, FP 9) | 0.62 (TP 4, FN 4, FP 1) | 1.00 (TP 6, FN 0, FP 0) |
| odrlapi | 0.60 (TP 40, FN 52, FP 2) | 0.40 (TP 2, FN 1, FP 5) | 0.00 (TP 0, FN 45, FP 0) | 0.64 (TP 7, FN 6, FP 2) | 0.00 (TP 0, FN 8, FP 0) | 0.50 (TP 2, FN 4, FP 0) |
| odrl-multi-agent-shacl | 0.50 (TP 40, FN 52, FP 27) | 0.00 (TP 0, FN 3, FP 33) | 0.00 (TP 0, FN 45, FP 14) | 0.00 (TP 0, FN 13, FP 54) | 0.00 (TP 0, FN 8, FP 0) | 1.00 (TP 6, FN 0, FP 0) |
| agentodrl-shacl | 0.31 (TP 22, FN 70, FP 27) | 0.00 (TP 0, FN 3, FP 33) | 0.00 (TP 0, FN 45, FP 24) | 0.00 (TP 0, FN 13, FP 82) | 0.00 (TP 0, FN 8, FP 0) | 1.00 (TP 6, FN 0, FP 0) |

![F1 score by category](heatmap.svg)

## RQ4. Performance

How long does the validation take? This is the total time of each validator for all the policies, and the mean time per policy.
It includes the start of each validator, so it is only an approximation.

| Validator | Total (s) | Policies | Per policy (s) |
|---|---|---|---|
| odrl-validator | 24 | 336 | 0.07 |
| odrl-multi-agent-shacl | 6 | 336 | 0.02 |
| agentodrl-shacl | 8 | 336 | 0.02 |
| odrlapi | 1045 | 336 | 3.11 |

- odrl-validator does more work than the other SHACL validators: it normalizes each policy first, it has many more shapes (around 100 node shapes, against 10 in odrl-multi-agent-shacl and 6 in agentodrl-shacl), it adds the shapes of the profiles, and it looks for conflicts with N3 rules.
- odrlapi starts a new Java process for each policy, so most of its time is the start of Java.
