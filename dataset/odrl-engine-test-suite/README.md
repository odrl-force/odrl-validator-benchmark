# ODRL-Engine test suite

The 61 validation tests of [ODRL-Engine](https://github.com/DIPS-Tools/ODRL-Engine), a tool to validate and evaluate ODRL policies. The authors put each test in a folder: `valid_ODRL` (36 policies) or `invalid_ODRL` (25 policies).

Source: `test_cases/validation` in [DIPS-Tools/ODRL-Engine](https://github.com/DIPS-Tools/ODRL-Engine), commit `672a9e9`.

## Changes to the original files

- The JSON-LD files are converted to Turtle, with the base IRI `http://example.com/`.
- We kept the two folders, because some file names are in both of them (for example `odrl1`).

## Expected results

`originalLabel` in [expected.json](expected.json) is the folder of the file. We agree with it in 55 policies. These 6 policies are in `valid_ODRL`, but they are invalid for us:

- `odrl12`, `odrl13` and `odrl24_edit1` use terms that are not in the ODRL vocabulary, and their profile is not loaded (like sample056, sample059 and sample061 of odrlapi-samples).
- `odrl29` inherits from a policy that is not in the file (like sample049 of odrlapi-samples).
- In `only_one_assigner_needed` and `only_one_assigner_assignee_needed` only one rule has an assigner, but every rule of an Offer or an Agreement must have one ([validation wiki](https://www.w3.org/2016/poe/wiki/Validation), V4 to V6).
