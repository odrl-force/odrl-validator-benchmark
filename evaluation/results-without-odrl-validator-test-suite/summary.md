# Summary

We validated 267 policies from `dataset/` (odrl-dpv, odrl-engine-test-suite, odrl-evaluator-test-suite, odrlapi-samples, tosl/tosl-elsevier, tosl/tosl-openai).
These results leave out odrl-validator-test-suite.
A validator rejects a policy when it gives at least one violation. Warnings and conflicts are not counted here.

## Dataset

There are 267 policies: 109 invalid and 158 valid.
The invalid policies have 143 expected errors in total, because some of them have more than one error. There are 48 different kinds of errors.
The policies test 62 requirements of the [list of requirements](https://github.com/odrl-force/odrl-validator/blob/main/docs/Requirements.md).
Policies with a conflict between rules: 1.

Number of policies in each folder and category (invalid / valid):

| Folder | Policies | Core | Normalization | Constraints | Profiles | Conflicts | Syntax |
|---|---|---|---|---|---|---|---|
| odrl-dpv | 29 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 29 | 0 / 0 | 0 / 0 |
| odrl-engine-test-suite | 61 | 28 / 25 | 0 / 5 | 0 / 0 | 3 / 0 | 0 / 0 | 0 / 0 |
| odrl-evaluator-test-suite | 29 | 12 / 5 | 0 / 2 | 0 / 10 | 0 / 0 | 0 / 0 | 0 / 0 |
| odrlapi-samples | 90 | 36 / 16 | 3 / 16 | 3 / 0 | 7 / 2 | 0 / 1 | 6 / 0 |
| tosl/tosl-elsevier | 17 | 0 / 0 | 0 / 2 | 0 / 0 | 3 / 12 | 0 / 0 | 0 / 0 |
| tosl/tosl-openai | 41 | 0 / 0 | 0 / 3 | 1 / 0 | 7 / 30 | 0 / 0 | 0 / 0 |
| **Total** | **267** | **76 / 46** | **3 / 28** | **4 / 10** | **20 / 73** | **0 / 1** | **6 / 0** |

The columns group these categories of expected.json: Core is Policy, Rule, Action, Constraint, Party and Asset; Constraints is Constraint compatibility; Profiles is Profile; Conflicts is Inconsistency.

## RQ1. Detection

How good is each validator at telling apart valid and invalid policies? We take the invalid policies as the positive class:

- TP: invalid policy that the validator rejects
- FN: invalid policy that the validator accepts
- FP: valid policy that the validator rejects
- TN: valid policy that the validator accepts

So TP + FN = 109 (the invalid policies) and FP + TN = 158 (the valid policies).

| Validator | TP | FN | FP | TN | Precision | Recall | F1 | Balanced accuracy |
|---|---|---|---|---|---|---|---|---|
| odrl-validator | 108 | 1 | 0 | 158 | 1.00 | 0.99 | 1.00 | 1.00 |
| odrlapi | 48 | 61 | 6 | 152 | 0.89 | 0.44 | 0.59 | 0.70 |
| odrl-multi-agent-shacl | 108 | 1 | 114 | 44 | 0.49 | 0.99 | 0.65 | 0.63 |
| agentodrl-shacl | 81 | 28 | 137 | 21 | 0.37 | 0.74 | 0.50 | 0.44 |
| odrl-engine-shacl | 86 | 23 | 54 | 104 | 0.61 | 0.79 | 0.69 | 0.72 |

- Precision = TP / (TP + FP): when the validator says invalid, how often it is right. Low precision means many false alarms.
- Recall = TP / (TP + FN): how many of the invalid policies it finds. Low recall means that many errors are missed.
- Balanced accuracy = (TP / (TP + FN) + TN / (TN + FP)) / 2: the mean of the hits in invalid and in valid policies. 1 is perfect and 0.5 is like tossing a coin.

### Rejected for the right reason

Sometimes a validator rejects an invalid policy, but because of a different error. In this table a policy only counts if the validator gives one of the errors we expected.
To compare them, we map the messages of each validator to our errors with `evaluation/translation.json`. You can see the errors of every policy in [errors.md](errors.md).

- Invalid policies rejected: the TP of the table above, out of the 109 invalid policies.
- Rejected for the right reason: invalid policies where the validator gives at least one of the expected errors.
- Expected errors found: here we count errors, not policies. The 109 invalid policies have 143 expected errors.
- Other errors: messages that are not one of the expected errors, in all the policies (also in the valid ones).

| Validator | Invalid policies rejected | Rejected for the right reason | Expected errors found | Other errors |
|---|---|---|---|---|
| odrl-validator | 108/109 | 100/109 | 131/143 | 47 |
| odrlapi | 48/109 | 43/109 | 43/143 | 16 |
| odrl-multi-agent-shacl | 108/109 | 39/109 | 41/143 | 290 |
| agentodrl-shacl | 81/109 | 22/109 | 24/143 | 1210 |
| odrl-engine-shacl | 86/109 | 71/109 | 73/143 | 190 |

### Original labels

Some policies come with a label (valid or invalid) from the people who wrote them: `originalLabel` in expected.json.
Our expected results do not always agree with these labels. These tables only count the policies with an original label.

| Folder | Policies with an original label | Same label as ours | Valid for them, invalid for us | Invalid for them, valid for us |
|---|---|---|---|---|
| odrl-engine-test-suite | 61 | 55 | 6 | 0 |
| odrlapi-samples | 88 | 65 | 23 | 0 |

Policies that each validator gets right with the original labels and with our labels:

| Validator | odrl-engine-test-suite, original labels | odrl-engine-test-suite, our labels | odrlapi-samples, original labels | odrlapi-samples, our labels |
|---|---|---|---|---|
| odrl-validator | 55/61 | 61/61 | 66/88 | 87/88 |
| odrlapi | 41/61 | 41/61 | 84/88 | 61/88 |
| odrl-multi-agent-shacl | 25/61 | 31/61 | 30/88 | 53/88 |
| agentodrl-shacl | 38/61 | 34/61 | 35/88 | 44/88 |
| odrl-engine-shacl | 61/61 | 55/61 | 64/88 | 65/88 |

The table of RQ1 with the original labels, for the 149 policies with an original label (56 invalid and 93 valid for their authors):

| Validator | TP | FN | FP | TN | Precision | Recall | F1 | Balanced accuracy |
|---|---|---|---|---|---|---|---|---|
| odrl-validator | 56 | 0 | 28 | 65 | 0.67 | 1.00 | 0.80 | 0.85 |
| odrlapi | 38 | 18 | 6 | 87 | 0.86 | 0.68 | 0.76 | 0.81 |
| odrl-multi-agent-shacl | 55 | 1 | 93 | 0 | 0.37 | 0.98 | 0.54 | 0.49 |
| agentodrl-shacl | 41 | 15 | 61 | 32 | 0.40 | 0.73 | 0.52 | 0.54 |
| odrl-engine-shacl | 51 | 5 | 19 | 74 | 0.73 | 0.91 | 0.81 | 0.85 |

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
| odrl-validator | 0.99 (TP 74, FN 2, FP 0) | 1.00 (TP 3, FN 0, FP 0) | 1.00 (TP 4, FN 0, FP 0) | 0.79 (TP 13, FN 7, FP 0) | 1.00 (TP 1, FN 0, FP 0) | 1.00 (TP 6, FN 0, FP 0) |
| odrlapi | 0.64 (TP 36, FN 40, FP 1) | 0.44 (TP 2, FN 1, FP 4) | 0.00 (TP 0, FN 4, FP 0) | 0.25 (TP 3, FN 17, FP 1) | 0.00 (TP 0, FN 1, FP 0) | 0.50 (TP 2, FN 4, FP 0) |
| odrl-multi-agent-shacl | 0.44 (TP 33, FN 43, FP 41) | 0.00 (TP 0, FN 3, FP 28) | 0.00 (TP 0, FN 4, FP 0) | 0.00 (TP 0, FN 20, FP 44) | 0.00 (TP 0, FN 1, FP 0) | 1.00 (TP 6, FN 0, FP 0) |
| agentodrl-shacl | 0.27 (TP 16, FN 60, FP 27) | 0.00 (TP 0, FN 3, FP 28) | 0.00 (TP 0, FN 4, FP 10) | 0.00 (TP 0, FN 20, FP 72) | 0.00 (TP 0, FN 1, FP 0) | 1.00 (TP 6, FN 0, FP 0) |
| odrl-engine-shacl | 0.90 (TP 63, FN 13, FP 1) | 0.00 (TP 0, FN 3, FP 11) | 0.00 (TP 0, FN 4, FP 0) | 0.06 (TP 2, FN 18, FP 42) | 0.00 (TP 0, FN 1, FP 0) | 1.00 (TP 6, FN 0, FP 0) |

![F1 score by category](heatmap.svg)

## RQ3. Performance

How long does the validation take? This is the total time of each validator for all the policies, and the mean time per policy.
It includes the start of each validator, so it is only an approximation.

| Validator | Total (s) | Policies | Per policy (s) |
|---|---|---|---|
| odrl-validator | 25 | 407 | 0.06 |
| odrl-multi-agent-shacl | 6 | 407 | 0.01 |
| agentodrl-shacl | 6 | 407 | 0.01 |
| odrlapi | 1160 | 407 | 2.85 |
| odrl-engine-shacl | 136 | 407 | 0.33 |

- odrl-validator does more work than the other SHACL validators: it normalizes each policy first, it has many more shapes (around 100 node shapes, against 10 in odrl-multi-agent-shacl, 6 in agentodrl-shacl and 15 in odrl-engine-shacl), it adds the shapes of the profiles, and it looks for conflicts with N3 rules.
- odrlapi starts a new Java process for each policy, so most of its time is the start of Java.
- odrl-engine-shacl adds the ODRL ontology to each policy and uses RDFS inference, so it is slower than the other SHACL validators.
