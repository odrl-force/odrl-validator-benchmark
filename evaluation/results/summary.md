# Summary

We validated 225 policies from `dataset/` (odrl-dpv, odrl-evaluator-test-suite, odrl-validator-test-suite, odrlapi-samples, tosl/tosl-elsevier, tosl/tosl-openai).
A validator rejects a policy when it gives at least one violation. Warnings and conflicts are not counted here.

## Dataset

There are 225 policies: 81 invalid and 144 valid.
The invalid policies have 109 expected errors in total, because some of them have more than one error. There are 46 different kinds of errors.
The policies test 68 requirements of the [list of requirements](https://github.com/odrl-force/odrl-validator/blob/main/docs/Requirements.md).
Policies with a conflict between rules: 4.

Number of policies in each folder and category (invalid / valid):

| Folder | Policies | Core | Normalization | Constraints | Profiles | Conflicts | Syntax |
|---|---|---|---|---|---|---|---|
| odrl-dpv | 29 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 29 | 0 / 0 | 0 / 0 |
| odrl-evaluator-test-suite | 29 | 7 / 5 | 0 / 2 | 5 / 10 | 0 / 0 | 0 / 0 | 0 / 0 |
| odrl-validator-test-suite | 19 | 5 / 2 | 0 / 0 | 2 / 1 | 4 / 1 | 0 / 4 | 0 / 0 |
| odrlapi-samples | 90 | 28 / 17 | 3 / 16 | 18 / 1 | 0 / 0 | 0 / 1 | 6 / 0 |
| tosl/tosl-elsevier | 17 | 0 / 0 | 0 / 2 | 0 / 0 | 0 / 15 | 0 / 0 | 0 / 0 |
| tosl/tosl-openai | 41 | 0 / 0 | 0 / 3 | 1 / 0 | 2 / 35 | 0 / 0 | 0 / 0 |
| **Total** | **225** | **40 / 24** | **3 / 23** | **26 / 12** | **6 / 80** | **0 / 5** | **6 / 0** |

The columns group these categories of expected.json: Core is Policy, Rule, Action, Party and Asset; Constraints is Constraint and Constraint compatibility; Profiles is Profile; Conflicts is Inconsistency.

## RQ1. Detection

How good is each validator at telling apart valid and invalid policies? We take the invalid policies as the positive class:

- TP: invalid policy that the validator rejects
- FN: invalid policy that the validator accepts
- FP: valid policy that the validator rejects
- TN: valid policy that the validator accepts

So TP + FN = 81 (the invalid policies) and FP + TN = 144 (the valid policies).

| Validator | TP | FN | FP | TN | Precision | Recall | F1 | Balanced accuracy |
|---|---|---|---|---|---|---|---|---|
| odrl-validator | 79 | 2 | 9 | 135 | 0.90 | 0.98 | 0.93 | 0.96 |
| odrlapi | 39 | 42 | 6 | 138 | 0.87 | 0.48 | 0.62 | 0.72 |
| odrl-multi-agent-shacl | 80 | 1 | 100 | 44 | 0.44 | 0.99 | 0.61 | 0.65 |
| agentodrl-shacl | 64 | 17 | 137 | 7 | 0.32 | 0.79 | 0.45 | 0.42 |

- Precision = TP / (TP + FP): when the validator says invalid, how often it is right. Low precision means many false alarms.
- Recall = TP / (TP + FN): how many of the invalid policies it finds. Low recall means that many errors are missed.
- Balanced accuracy = (TP / (TP + FN) + TN / (TN + FP)) / 2: the mean of the hits in invalid and in valid policies. 1 is perfect and 0.5 is like tossing a coin.

### Rejected for the right reason

Sometimes a validator rejects an invalid policy, but because of a different error. In this table a policy only counts if the validator gives one of the errors we expected.
To compare them, we map the messages of each validator to our errors with `evaluation/translation.json`. You can see the errors of every policy in [errors.md](errors.md).

- Invalid policies rejected: the TP of the table above, out of the 81 invalid policies.
- Rejected for the right reason: invalid policies where the validator gives at least one of the expected errors.
- Expected errors found: here we count errors, not policies. The 81 invalid policies have 109 expected errors.
- Other errors: messages that are not one of the expected errors, in all the policies (also in the valid ones).

| Validator | Invalid policies rejected | Rejected for the right reason | Expected errors found | Other errors |
|---|---|---|---|---|
| odrl-validator | 79/81 | 79/81 | 106/109 | 17 |
| odrlapi | 39/81 | 39/81 | 39/109 | 11 |
| odrl-multi-agent-shacl | 80/81 | 35/81 | 39/109 | 247 |
| agentodrl-shacl | 64/81 | 24/81 | 27/109 | 1178 |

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
| odrl-validator | 0.99 (TP 39, FN 1, FP 0) | 1.00 (TP 3, FN 0, FP 0) | 1.00 (TP 26, FN 0, FP 0) | 0.50 (TP 5, FN 1, FP 9) | 1.00 (TP 4, FN 0, FP 0) | 1.00 (TP 6, FN 0, FP 0) |
| odrlapi | 0.68 (TP 21, FN 19, FP 1) | 0.44 (TP 2, FN 1, FP 4) | 0.63 (TP 12, FN 14, FP 0) | 0.44 (TP 2, FN 4, FP 1) | 0.00 (TP 0, FN 4, FP 0) | 0.50 (TP 2, FN 4, FP 0) |
| odrl-multi-agent-shacl | 0.49 (TP 19, FN 21, FP 19) | 0.00 (TP 0, FN 3, FP 23) | 0.53 (TP 10, FN 16, FP 2) | 0.00 (TP 0, FN 6, FP 51) | 0.00 (TP 0, FN 4, FP 0) | 1.00 (TP 6, FN 0, FP 0) |
| agentodrl-shacl | 0.42 (TP 16, FN 24, FP 20) | 0.00 (TP 0, FN 3, FP 23) | 0.10 (TP 2, FN 24, FP 11) | 0.00 (TP 0, FN 6, FP 79) | 0.00 (TP 0, FN 4, FP 0) | 1.00 (TP 6, FN 0, FP 0) |

![F1 score by category](heatmap.svg)
