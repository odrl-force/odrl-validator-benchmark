# Errors found by each validator

For every policy, which of the expected errors each validator finds and which other errors it gives.
We do not show warnings, or messages that come from another error (see `evaluation/translation.json`).

## odrl-dpv/data-age.ttl (valid)

Permission whose assignee is a PartyCollection with a refinement on dpv-odrl:Age

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | – | – | 0 |
| agentodrl-shacl | "Less than 1 values on ex:policy-age->dc1:description" + "Less than 1 values on ex:policy-age->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | – | 5 |
| odrl-engine-shacl | – | – | 0 |

## odrl-dpv/data-data-source.ttl (valid)

Permission with a constraint on dpv-odrl:DataSource

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | – | – | 0 |
| agentodrl-shacl | "Less than 1 values on ex:policy-datasource->dc1:description" + "Less than 1 values on ex:policy-datasource->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | – | 5 |
| odrl-engine-shacl | – | – | 0 |

## odrl-dpv/data-data.ttl (valid)

Permission with the DPV action dpv-odrl:Use, the target is typed with a term of the profile

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | – | – | 0 |
| agentodrl-shacl | "Less than 1 values on ex:policy-data->dc1:description" + "Less than 1 values on ex:policy-data->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | – | 5 |
| odrl-engine-shacl | – | – | 0 |

## odrl-dpv/data-gender.ttl (valid)

Permission whose assignee is a PartyCollection with a refinement on dpv-odrl:Gender

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | – | – | 0 |
| agentodrl-shacl | "Less than 1 values on ex:policy-gender->dc1:description" + "Less than 1 values on ex:policy-gender->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | – | 5 |
| odrl-engine-shacl | – | – | 0 |

## odrl-dpv/data-nationality.ttl (valid)

Permission whose assignee is a PartyCollection with a refinement on dpv-odrl:Nationality

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | – | – | 0 |
| agentodrl-shacl | "Less than 1 values on ex:policy-nationality->dc1:description" + "Less than 1 values on ex:policy-nationality->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | – | 5 |
| odrl-engine-shacl | – | – | 0 |

## odrl-dpv/data-personal-data.ttl (valid)

Permission whose target is an AssetCollection with a refinement on dpv-odrl:PersonalData, and a constraint on dpv-odrl:Purpose

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | – | – | 0 |
| agentodrl-shacl | "Less than 1 values on ex:policy-personaldata->dc1:description" + "Less than 1 values on ex:policy-personaldata->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | – | 5 |
| odrl-engine-shacl | – | – | 0 |

## odrl-dpv/entities-actor.ttl (valid)

Permission whose assignee is a PartyCollection with a refinement on dpv-odrl:Actor, and a constraint on dpv-odrl:HumanInvolvement

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | – | – | 0 |
| agentodrl-shacl | "Less than 1 values on ex:policy-actor->dc1:description" + "Less than 1 values on ex:policy-actor->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | – | 5 |
| odrl-engine-shacl | – | – | 0 |

## odrl-dpv/entities-agent.ttl (valid)

Permission whose assignee is a PartyCollection with a refinement on dpv-odrl:Agent

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | – | – | 0 |
| agentodrl-shacl | "Less than 1 values on ex:policy-agent->dc1:description" + "Less than 1 values on ex:policy-agent->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | – | 5 |
| odrl-engine-shacl | – | – | 0 |

## odrl-dpv/entities-entity.ttl (valid)

Permission with a constraint on dpv-odrl:Purpose

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | – | – | 0 |
| agentodrl-shacl | "Less than 1 values on ex:policy-entity->dc1:description" + "Less than 1 values on ex:policy-entity->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | – | 5 |
| odrl-engine-shacl | – | – | 0 |

## odrl-dpv/entities-human-subject.ttl (valid)

Permission whose assignee is a PartyCollection with a refinement on dpv-odrl:HumanSubject

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | – | – | 0 |
| agentodrl-shacl | "Less than 1 values on ex:policy-humansubject->dc1:description" + "Less than 1 values on ex:policy-humansubject->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | – | 5 |
| odrl-engine-shacl | – | – | 0 |

## odrl-dpv/entities-legal-entity.ttl (valid)

Permission whose assignee is a PartyCollection with a refinement on dpv-odrl:LegalEntity

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | – | – | 0 |
| agentodrl-shacl | "Less than 1 values on ex:policy-legalentity->dc1:description" + "Less than 1 values on ex:policy-legalentity->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | – | 5 |
| odrl-engine-shacl | – | – | 0 |

## odrl-dpv/entities-organisation.ttl (valid)

Permission whose assignee is a PartyCollection with a refinement on dpv-odrl:Organisation

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | – | – | 0 |
| agentodrl-shacl | "Less than 1 values on ex:policy-organisation->dc1:description" + "Less than 1 values on ex:policy-organisation->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | – | 5 |
| odrl-engine-shacl | – | – | 0 |

## odrl-dpv/entities-party-collection.ttl (valid)

Permission whose assignee is a PartyCollection with a refinement on dpv-odrl:Entity, and a constraint on dpv-odrl:Purpose

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | – | – | 0 |
| agentodrl-shacl | "Less than 1 values on ex:policy-partycollection->dc1:description" + "Less than 1 values on ex:policy-partycollection->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | – | 5 |
| odrl-engine-shacl | – | – | 0 |

## odrl-dpv/entities-recipient.ttl (valid)

Permission with the DPV action dpv-odrl:Transfer and a constraint on dpv-odrl:Recipient

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | – | – | 0 |
| agentodrl-shacl | "Less than 1 values on ex:policy-recipient->dc1:description" + "Less than 1 values on ex:policy-recipient->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | – | 5 |
| odrl-engine-shacl | – | – | 0 |

## odrl-dpv/legal-gdpr-consent.ttl (valid)

Permission with constraints on dpv-odrl:Law and dpv-odrl:LegalBasis

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | – | – | 0 |
| agentodrl-shacl | "Less than 1 values on ex:policy-legal->dc1:description" + "Less than 1 values on ex:policy-legal->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | – | 5 |
| odrl-engine-shacl | – | – | 0 |

## odrl-dpv/location-location.ttl (valid)

Permission with a constraint on dpv-odrl:Location

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | – | – | 0 |
| agentodrl-shacl | "Less than 1 values on ex:policy-location->dc1:description" + "Less than 1 values on ex:policy-location->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | – | 5 |
| odrl-engine-shacl | – | – | 0 |

## odrl-dpv/processing-action-refinement.ttl (valid)

Permission with the DPV action dpv-odrl:Use refined on dpv-odrl:Location

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | – | – | 0 |
| agentodrl-shacl | "Less than 1 values on ex:policy-actionrefinement->dc1:description" + "Less than 1 values on ex:policy-actionrefinement->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | – | 5 |
| odrl-engine-shacl | – | – | 0 |

## odrl-dpv/processing-processing.ttl (valid)

Permission with the DPV action dpv-odrl:Anonymise

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | – | – | 0 |
| agentodrl-shacl | "Less than 1 values on ex:policy-processing->dc1:description" + "Less than 1 values on ex:policy-processing->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | – | 5 |
| odrl-engine-shacl | – | – | 0 |

## odrl-dpv/purpose-purpose.ttl (valid)

Permission with a constraint on dpv-odrl:Purpose

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | – | – | 0 |
| agentodrl-shacl | "Less than 1 values on ex:policy-purpose->dc1:description" + "Less than 1 values on ex:policy-purpose->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | – | 5 |
| odrl-engine-shacl | – | – | 0 |

## odrl-dpv/rights-justifications-rights-justifications.ttl (valid)

Agreement with an obligation to delete (dpv-odrl:Delete) and constraints on dpv-odrl:Right and dpv-odrl:Justification

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | – | – | 0 |
| agentodrl-shacl | – | – | 0 |
| odrl-engine-shacl | – | – | 0 |

## odrl-dpv/risk-risk.ttl (valid)

Prohibition with a constraint on dpv-odrl:Risk

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | – | – | 0 |
| agentodrl-shacl | "Less than 1 values on ex:policy-risk->dc1:description" + "Less than 1 values on ex:policy-risk->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | – | 5 |
| odrl-engine-shacl | – | – | 0 |

## odrl-dpv/risk-severity.ttl (valid)

Prohibition with a constraint on dpv-odrl:Severity

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | – | – | 0 |
| agentodrl-shacl | "Less than 1 values on ex:policy-severity->dc1:description" + "Less than 1 values on ex:policy-severity->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | – | 5 |
| odrl-engine-shacl | – | – | 0 |

## odrl-dpv/sector-sector.ttl (valid)

Permission with a constraint on dpv-odrl:Sector

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | – | – | 0 |
| agentodrl-shacl | "Less than 1 values on ex:policy-sector->dc1:description" + "Less than 1 values on ex:policy-sector->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | – | 5 |
| odrl-engine-shacl | – | – | 0 |

## odrl-dpv/status-status.ttl (valid)

Permission with a constraint on dpv-odrl:Status

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | – | – | 0 |
| agentodrl-shacl | "Less than 1 values on ex:policy-status->dc1:description" + "Less than 1 values on ex:policy-status->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | – | 5 |
| odrl-engine-shacl | – | – | 0 |

## odrl-dpv/tech-tech-constraint.ttl (valid)

Permission with a constraint on dpv-odrl:Technology

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | – | – | 0 |
| agentodrl-shacl | "Less than 1 values on ex:policy-techconstraint->dc1:description" + "Less than 1 values on ex:policy-techconstraint->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | – | 5 |
| odrl-engine-shacl | – | – | 0 |

## odrl-dpv/tech-tech.ttl (valid)

Permission with the DPV action dpv-odrl:Use, the target is typed with a term of the profile

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | – | – | 0 |
| agentodrl-shacl | "Less than 1 values on ex:policy-tech->dc1:description" + "Less than 1 values on ex:policy-tech->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | – | 5 |
| odrl-engine-shacl | – | – | 0 |

## odrl-dpv/temporal-duration.ttl (valid)

Permission with a constraint on dpv-odrl:Duration

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | – | – | 0 |
| agentodrl-shacl | "Less than 1 values on ex:policy-duration->dc1:description" + "Less than 1 values on ex:policy-duration->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | – | 5 |
| odrl-engine-shacl | – | – | 0 |

## odrl-dpv/temporal-frequency.ttl (valid)

Permission with a constraint on dpv-odrl:Frequency

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | – | – | 0 |
| agentodrl-shacl | "Less than 1 values on ex:policy-frequency->dc1:description" + "Less than 1 values on ex:policy-frequency->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | – | 5 |
| odrl-engine-shacl | – | – | 0 |

## odrl-dpv/tom-tom.ttl (valid)

Permission with a constraint on dpv-odrl:TechnicalOrganisationalMeasure

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | – | – | 0 |
| agentodrl-shacl | "Less than 1 values on ex:policy-tom->dc1:description" + "Less than 1 values on ex:policy-tom->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | – | 5 |
| odrl-engine-shacl | – | – | 0 |

## odrl-engine-test-suite/invalid_ODRL/constraint_instead_of_refinement.ttl (invalid)

The action of the duty has an odrl:constraint instead of an odrl:refinement. Also, adminLevel and example.com/age are not in the ODRL vocabulary (the profile is not loaded), and one odrl:dateTime rightOperand is a plain string

Expected errors: "Constraint in an action, party or asset", "Unknown leftOperand", "Wrong rightOperand datatype for odrl:dateTime"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Action is neither part of the ODRL Vocabulary nor typed as odrl:Action in a profile." + "The constraint leftOperand should be part of the ODRL vocabulary or typed as odrl:LeftOperand in a profile." + "The rightOperand of odrl:dateTime must be an xsd:date or xsd:dateTime." | 2 of 3 (missing: Constraint in an action, party or asset) | 1 |
| odrlapi | – | 0 of 3 (missing: Constraint in an action, party or asset, Unknown leftOperand, Wrong rightOperand datatype for odrl:dateTime) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 3 (missing: Constraint in an action, party or asset, Unknown leftOperand, Wrong rightOperand datatype for odrl:dateTime) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on <http://example.com/policy:6161>->dc1:description" + "Less than 1 values on <http://example.com/policy:6161>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." + "The Constraint's 'odrl:uid' property is missing or not an IRI." | 0 of 3 (missing: Constraint in an action, party or asset, Unknown leftOperand, Wrong rightOperand datatype for odrl:dateTime) | 7 |
| odrl-engine-shacl | "An action, party or asset cannot have a constraint, it should use a refinement." | 1 of 3 (missing: Unknown leftOperand, Wrong rightOperand datatype for odrl:dateTime) | 0 |

## odrl-engine-test-suite/invalid_ODRL/edited_odrl22.ttl (invalid)

IM example 22 without the actions

Expected errors: "Rule without action"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "A Rule must have one action." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Rule without action) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Rule without action) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on <http://example.com/policy:8888>->dc1:description" + "Less than 1 values on <http://example.com/policy:8888>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | 0 of 1 (missing: Rule without action) | 6 |
| odrl-engine-shacl | "Node <http://example.com/policy:8888> must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | 1 of 1 | 0 |

## odrl-engine-test-suite/invalid_ODRL/edited_odrl24.ttl (invalid)

IM example 24 without the policy-level action

Expected errors: "Rule without action"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "A Rule must have one action." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Rule without action) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Rule without action) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on <http://example.com/policy:8888>->dc1:description" + "Less than 1 values on <http://example.com/policy:8888>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | 0 of 1 (missing: Rule without action) | 6 |
| odrl-engine-shacl | "Node <http://example.com/policy:8888> must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | 1 of 1 | 0 |

## odrl-engine-test-suite/invalid_ODRL/edited2_odrl24.ttl (invalid)

IM example 24 without the policy-level action: the first permission and the consequence have no action

Expected errors: "Rule without action"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "A Rule must have one action." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Rule without action) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Rule without action) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on <http://example.com/policy:8888>->dc1:description" + "Less than 1 values on <http://example.com/policy:8888>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | 0 of 1 (missing: Rule without action) | 6 |
| odrl-engine-shacl | "Node <http://example.com/policy:8888> must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | 1 of 1 | 0 |

## odrl-engine-test-suite/invalid_ODRL/obligation_permission.ttl (invalid)

An obligation with a permission inside

Expected errors: "Rule inside another rule"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Policies must have at least one permission, obligation or prohibition." + "Policies must be identified by an IRI." + "The policy type must be an ODRL policy class, or a subclass of odrl:Policy defined in a loaded profile." + "Predicate is not allowed (closed shape)" + "A rule must be typed as odrl:Permission, odrl:Prohibition or odrl:Duty." | 1 of 1 | 3 |
| odrlapi | – | 0 of 1 (missing: Rule inside another rule) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Rule inside another rule) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <http://example.com/policy:1010>->dc1:description" + "Less than 1 values on <http://example.com/policy:1010>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | 0 of 1 (missing: Rule inside another rule) | 7 |
| odrl-engine-shacl | "Value is not of Node Kind sh:IRI" + "Node [ odrl:action odrl:use ; odrl:permission [ odrl:action odrl:use ; odrl:relation <http://example.com/asset:1234.movie> ; odrl:target <http://example.com/asset:1234.movie> ; rdf:type [ owl:unionOf ( odrl:Rule odrl:Policy ), ( odrl:Rule odrl:Policy ) ; rdf:type owl:Class, rdfs:Resource ], [ owl:unionOf ( odrl:Rule odrl:Policy ), ( odrl:Rule odrl:Policy ) ; rdf:type owl:Class, rdfs:Resource ], [ owl:unionOf ( odrl:Rule odrl:Policy ), ( odrl:Rule odrl:Policy ) ; rdf:type owl:Class, rdfs:Resource ], odrl:Permission, odrl:Rule, rdfs:Resource ] ; odrl:relation <http://example.com/asset:9898.movie> ; odrl:target <http://example.com/asset:9898.movie> ; rdf:type [ owl:unionOf ( odrl:Rule odrl:Policy ), ( odrl:Rule odrl:Policy ) ; rdf:type owl:Class, rdfs:Resource ], [ owl:unionOf ( odrl:Rule odrl:Policy ), ( odrl:Rule odrl:Policy ) ; rdf:type owl:Class, rdfs:Resource ], [ owl:unionOf ( odrl:Rule odrl:Policy ), ( odrl:Rule odrl:Policy ) ; rdf:type owl:Class, rdfs:Resource ], odrl:Duty, odrl:Policy, odrl:Rule, rdfs:Resource ] must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" + "A duty/obligation must not have an outgoing odrl:permission relation." | 1 of 1 | 2 |

## odrl-engine-test-suite/invalid_ODRL/obligation_remedy.ttl (invalid)

An obligation with a remedy. Only a prohibition can have a remedy

Expected errors: "Remedy outside a prohibition"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "A duty must not have a remedy." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Remedy outside a prohibition) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Remedy outside a prohibition) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <http://example.com/policy:1010>->dc1:description" + "Less than 1 values on <http://example.com/policy:1010>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | 0 of 1 (missing: Remedy outside a prohibition) | 7 |
| odrl-engine-shacl | "A duty/obligation must not have an outgoing odrl:remedy relation." | 1 of 1 | 0 |

## odrl-engine-test-suite/invalid_ODRL/odrl_9_invalid.ttl (invalid)

IM example 9 with an odrl:refinement in the permission instead of an odrl:constraint

Expected errors: "Refinement in a policy or rule"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Predicate is not allowed (closed shape)" + "A collection with refinement must have one source." | 1 of 1 | 1 |
| odrlapi | – | 0 of 1 (missing: Refinement in a policy or rule) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Refinement in a policy or rule) | 1 |
| agentodrl-shacl | – | 0 of 1 (missing: Refinement in a policy or rule) | 0 |
| odrl-engine-shacl | "A policy cannot have a refinement, it should use constraints." | 1 of 1 | 0 |

## odrl-engine-test-suite/invalid_ODRL/odrl1.ttl (invalid)

IM example 1 without the action

Expected errors: "Rule without action"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "A Rule must have one action." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Rule without action) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Rule without action) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <http://example.com/policy:1010>->dc1:description" + "Less than 1 values on <http://example.com/policy:1010>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | 0 of 1 (missing: Rule without action) | 7 |
| odrl-engine-shacl | "Node <http://example.com/policy:1010> must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | 1 of 1 | 0 |

## odrl-engine-test-suite/invalid_ODRL/odrl12_invalid.ttl (invalid)

IM example 12 with an odrl:constraint in the AssetCollection instead of an odrl:refinement. runningTime is not in the ODRL vocabulary and the profile is not loaded

Expected errors: "Constraint in an action, party or asset", "Unknown leftOperand"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "The constraint leftOperand should be part of the ODRL vocabulary or typed as odrl:LeftOperand in a profile." | 1 of 2 (missing: Constraint in an action, party or asset) | 0 |
| odrlapi | – | 0 of 2 (missing: Constraint in an action, party or asset, Unknown leftOperand) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 2 (missing: Constraint in an action, party or asset, Unknown leftOperand) | 1 |
| agentodrl-shacl | – | 0 of 2 (missing: Constraint in an action, party or asset, Unknown leftOperand) | 0 |
| odrl-engine-shacl | "An action, party or asset cannot have a constraint, it should use a refinement." | 1 of 2 (missing: Unknown leftOperand) | 0 |

## odrl-engine-test-suite/invalid_ODRL/odrl26.ttl (invalid)

IM example 26: the permission is empty

Expected errors: "Rule without action", "Permission without target"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "A Permission must have one odrl:target." + "A Rule must have one action." | 2 of 2 | 0 |
| odrlapi | "Permissions must have at least one target" | 1 of 2 (missing: Rule without action) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 2 (missing: Rule without action, Permission without target) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | 0 of 2 (missing: Rule without action, Permission without target) | 4 |
| odrl-engine-shacl | "Node <http://example.com/policy:8888> must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | 1 of 2 (missing: Permission without target) | 0 |

## odrl-engine-test-suite/invalid_ODRL/odrl28.ttl (invalid)

IM example 28: the assigner should come from the parent policy, but the parent is not in the document

Expected errors: "Agreement rule without assigner", "Parent policy not available"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "inheritFrom must reference an existing odrl:Policy." + "An Agreement rule must have one assigner." | 2 of 2 | 0 |
| odrlapi | "inheritsFrom must be used pointing to an existing policy" | 1 of 2 (missing: Agreement rule without assigner) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Every Agreement rule must identify assigner and assignee" | 1 of 2 (missing: Parent policy not available) | 1 |
| agentodrl-shacl | – | 0 of 2 (missing: Agreement rule without assigner, Parent policy not available) | 0 |
| odrl-engine-shacl | "A policy of type Agreement should have at least one permission, prohibition or obligation rule with an assigner and assignee." | 1 of 2 (missing: Parent policy not available) | 0 |

## odrl-engine-test-suite/invalid_ODRL/one_assigner_assignee_needed.ttl (invalid)

The prohibition of the Agreement has no assignee and the permission has no assigner

Expected errors: "Agreement rule without assigner", "Agreement rule without assignee"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "An Agreement rule must have one assigner." + "An Agreement rule must have one assignee." | 2 of 2 | 0 |
| odrlapi | "Agreements must have an assigner and an assignee" + "Agreement must have an assigner and an assignee, either directly or on its rules" | 1 of 2 (missing: Agreement rule without assignee) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Every Agreement rule must identify assigner and assignee" | 1 of 2 (missing: Agreement rule without assignee) | 1 |
| agentodrl-shacl | – | 0 of 2 (missing: Agreement rule without assigner, Agreement rule without assignee) | 0 |
| odrl-engine-shacl | "A policy of type Agreement should have at least one permission, prohibition or obligation rule with an assigner and assignee." | 1 of 2 (missing: Agreement rule without assignee) | 0 |

## odrl-engine-test-suite/invalid_ODRL/one_assigner_needed.ttl (invalid)

No rule of the Offer has an assigner

Expected errors: "Offer rule without assigner"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "An Offer rule must have one assigner." | 1 of 1 | 0 |
| odrlapi | "Rule in offer without assigner" | 1 of 1 | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Every Offer rule must identify an assigner" | 1 of 1 | 1 |
| agentodrl-shacl | – | 0 of 1 (missing: Offer rule without assigner) | 0 |
| odrl-engine-shacl | "A policy of type Offer should have at least one permission, prohibition or obligation rule with an assigner." | 1 of 1 | 0 |

## odrl-engine-test-suite/invalid_ODRL/permission_consequence.ttl (invalid)

A permission with a consequence. Only a duty can have a consequence

Expected errors: "Consequence outside a duty"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "A permission must not have a consequence." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Consequence outside a duty) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Consequence outside a duty) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <http://example.com/policy:1010>->dc1:description" + "Less than 1 values on <http://example.com/policy:1010>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | 0 of 1 (missing: Consequence outside a duty) | 7 |
| odrl-engine-shacl | "A permission must not have an outgoing odrl:consequence relation." | 1 of 1 | 0 |

## odrl-engine-test-suite/invalid_ODRL/permission_duty_consequence_permission.ttl (invalid)

The consequence of the duty has a permission inside

Expected errors: "Rule inside another rule"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Policies must be identified by an IRI." + "The policy type must be an ODRL policy class, or a subclass of odrl:Policy defined in a loaded profile." + "Predicate is not allowed (closed shape)" + "A rule must be typed as odrl:Permission, odrl:Prohibition or odrl:Duty." | 1 of 1 | 2 |
| odrlapi | – | 0 of 1 (missing: Rule inside another rule) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Rule inside another rule) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <http://example.com/policy:1010>->dc1:description" + "Less than 1 values on <http://example.com/policy:1010>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | 0 of 1 (missing: Rule inside another rule) | 7 |
| odrl-engine-shacl | "A consequence or remedy must not have an outgoing odrl:permission relation." + "Value is not of Node Kind sh:IRI" + "Node [ odrl:action odrl:use ; odrl:permission [ odrl:action odrl:use ; odrl:relation <http://example.com/asset:5555.movie> ; odrl:target <http://example.com/asset:5555.movie> ; rdf:type [ owl:unionOf ( odrl:Rule odrl:Policy ), ( odrl:Rule odrl:Policy ) ; rdf:type owl:Class, rdfs:Resource ], [ owl:unionOf ( odrl:Rule odrl:Policy ), ( odrl:Rule odrl:Policy ) ; rdf:type owl:Class, rdfs:Resource ], [ owl:unionOf ( odrl:Rule odrl:Policy ), ( odrl:Rule odrl:Policy ) ; rdf:type owl:Class, rdfs:Resource ], odrl:Permission, odrl:Rule, rdfs:Resource ] ; odrl:relation <http://example.com/asset:5555.movie> ; odrl:target <http://example.com/asset:5555.movie> ; rdf:type [ owl:unionOf ( odrl:Rule odrl:Policy ), ( odrl:Rule odrl:Policy ) ; rdf:type owl:Class, rdfs:Resource ], [ owl:unionOf ( odrl:Rule odrl:Policy ), ( odrl:Rule odrl:Policy ) ; rdf:type owl:Class, rdfs:Resource ], [ owl:unionOf ( odrl:Rule odrl:Policy ), ( odrl:Rule odrl:Policy ) ; rdf:type owl:Class, rdfs:Resource ], odrl:Duty, odrl:Policy, odrl:Rule, rdfs:Resource ] must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | 1 of 1 | 2 |

## odrl-engine-test-suite/invalid_ODRL/permission_duty_prohibition.ttl (invalid)

The duty of the permission has a prohibition inside

Expected errors: "Rule inside another rule"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Policies must be identified by an IRI." + "The policy type must be an ODRL policy class, or a subclass of odrl:Policy defined in a loaded profile." + "Predicate is not allowed (closed shape)" + "A rule must be typed as odrl:Permission, odrl:Prohibition or odrl:Duty." | 1 of 1 | 2 |
| odrlapi | "Undefined conflict strategy while the policy does not use a profile." | 0 of 1 (missing: Rule inside another rule) | 1 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Rule inside another rule) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <http://example.com/policy:1010>->dc1:description" + "Less than 1 values on <http://example.com/policy:1010>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | 0 of 1 (missing: Rule inside another rule) | 7 |
| odrl-engine-shacl | "Value is not of Node Kind sh:IRI" + "Node [ odrl:action odrl:use ; odrl:prohibition [ odrl:action odrl:use ; odrl:relation <http://example.com/asset:5555.movie> ; odrl:target <http://example.com/asset:5555.movie> ; rdf:type [ owl:unionOf ( odrl:Rule odrl:Policy ), ( odrl:Rule odrl:Policy ) ; rdf:type owl:Class, rdfs:Resource ], [ owl:unionOf ( odrl:Rule odrl:Policy ), ( odrl:Rule odrl:Policy ) ; rdf:type owl:Class, rdfs:Resource ], [ owl:unionOf ( odrl:Rule odrl:Policy ), ( odrl:Rule odrl:Policy ) ; rdf:type owl:Class, rdfs:Resource ], odrl:Prohibition, odrl:Rule, rdfs:Resource ] ; odrl:relation <http://example.com/asset:1234.movie> ; odrl:target <http://example.com/asset:1234.movie> ; rdf:type [ owl:unionOf ( odrl:Rule odrl:Policy ), ( odrl:Rule odrl:Policy ) ; rdf:type owl:Class, rdfs:Resource ], [ owl:unionOf ( odrl:Rule odrl:Policy ), ( odrl:Rule odrl:Policy ) ; rdf:type owl:Class, rdfs:Resource ], [ owl:unionOf ( odrl:Rule odrl:Policy ), ( odrl:Rule odrl:Policy ) ; rdf:type owl:Class, rdfs:Resource ], odrl:Duty, odrl:Policy, odrl:Rule, rdfs:Resource ] must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" + "A duty/obligation must not have an outgoing odrl:prohibition relation." | 1 of 1 | 2 |

## odrl-engine-test-suite/invalid_ODRL/permission_duty_remedy.ttl (invalid)

The duty of the permission has a remedy. Only a prohibition can have a remedy

Expected errors: "Remedy outside a prohibition"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "A duty must not have a remedy." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Remedy outside a prohibition) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Remedy outside a prohibition) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <http://example.com/policy:1010>->dc1:description" + "Less than 1 values on <http://example.com/policy:1010>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | 0 of 1 (missing: Remedy outside a prohibition) | 7 |
| odrl-engine-shacl | "A duty/obligation must not have an outgoing odrl:remedy relation." | 1 of 1 | 0 |

## odrl-engine-test-suite/invalid_ODRL/permission_obligation.ttl (invalid)

A permission with an obligation inside (it should be a duty)

Expected errors: "Rule inside another rule"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Policies must have at least one permission, obligation or prohibition." + "Policies must be identified by an IRI." + "The policy type must be an ODRL policy class, or a subclass of odrl:Policy defined in a loaded profile." + "Predicate is not allowed (closed shape)" + "A rule must be typed as odrl:Permission, odrl:Prohibition or odrl:Duty." | 1 of 1 | 3 |
| odrlapi | – | 0 of 1 (missing: Rule inside another rule) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Rule inside another rule) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <http://example.com/policy:1010>->dc1:description" + "Less than 1 values on <http://example.com/policy:1010>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | 0 of 1 (missing: Rule inside another rule) | 7 |
| odrl-engine-shacl | "A permission must not have an outgoing odrl:obligation relation." + "Value is not of Node Kind sh:IRI" + "Node [ odrl:action odrl:use ; odrl:obligation [ odrl:action odrl:use ; odrl:relation <http://example.com/asset:1234.movie> ; odrl:target <http://example.com/asset:1234.movie> ; rdf:type [ owl:unionOf ( odrl:Rule odrl:Policy ), ( odrl:Rule odrl:Policy ) ; rdf:type owl:Class, rdfs:Resource ], [ owl:unionOf ( odrl:Rule odrl:Policy ), ( odrl:Rule odrl:Policy ) ; rdf:type owl:Class, rdfs:Resource ], [ owl:unionOf ( odrl:Rule odrl:Policy ), ( odrl:Rule odrl:Policy ) ; rdf:type owl:Class, rdfs:Resource ], odrl:Duty, odrl:Rule, rdfs:Resource ] ; odrl:relation <http://example.com/asset:9898.movie> ; odrl:target <http://example.com/asset:9898.movie> ; rdf:type [ owl:unionOf ( odrl:Rule odrl:Policy ), ( odrl:Rule odrl:Policy ) ; rdf:type owl:Class, rdfs:Resource ], [ owl:unionOf ( odrl:Rule odrl:Policy ), ( odrl:Rule odrl:Policy ) ; rdf:type owl:Class, rdfs:Resource ], [ owl:unionOf ( odrl:Rule odrl:Policy ), ( odrl:Rule odrl:Policy ) ; rdf:type owl:Class, rdfs:Resource ], odrl:Permission, odrl:Policy, odrl:Rule, rdfs:Resource ] must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | 1 of 1 | 2 |

## odrl-engine-test-suite/invalid_ODRL/permission_permission.ttl (invalid)

A permission with a permission inside

Expected errors: "Rule inside another rule"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Policies must have at least one permission, obligation or prohibition." + "Policies must be identified by an IRI." + "The policy type must be an ODRL policy class, or a subclass of odrl:Policy defined in a loaded profile." + "Predicate is not allowed (closed shape)" + "A rule must be typed as odrl:Permission, odrl:Prohibition or odrl:Duty." | 1 of 1 | 3 |
| odrlapi | – | 0 of 1 (missing: Rule inside another rule) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Rule inside another rule) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <http://example.com/policy:1010>->dc1:description" + "Less than 1 values on <http://example.com/policy:1010>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | 0 of 1 (missing: Rule inside another rule) | 7 |
| odrl-engine-shacl | "A permission must not have an outgoing odrl:permission relation." + "Value is not of Node Kind sh:IRI" + "Node [ odrl:action odrl:use ; odrl:permission [ odrl:action odrl:use ; odrl:relation <http://example.com/asset:1234.movie> ; odrl:target <http://example.com/asset:1234.movie> ; rdf:type [ owl:unionOf ( odrl:Rule odrl:Policy ), ( odrl:Rule odrl:Policy ) ; rdf:type owl:Class, rdfs:Resource ], [ owl:unionOf ( odrl:Rule odrl:Policy ), ( odrl:Rule odrl:Policy ) ; rdf:type owl:Class, rdfs:Resource ], [ owl:unionOf ( odrl:Rule odrl:Policy ), ( odrl:Rule odrl:Policy ) ; rdf:type owl:Class, rdfs:Resource ], odrl:Permission, odrl:Rule, rdfs:Resource ] ; odrl:relation <http://example.com/asset:9898.movie> ; odrl:target <http://example.com/asset:9898.movie> ; rdf:type [ owl:unionOf ( odrl:Rule odrl:Policy ), ( odrl:Rule odrl:Policy ) ; rdf:type owl:Class, rdfs:Resource ], [ owl:unionOf ( odrl:Rule odrl:Policy ), ( odrl:Rule odrl:Policy ) ; rdf:type owl:Class, rdfs:Resource ], [ owl:unionOf ( odrl:Rule odrl:Policy ), ( odrl:Rule odrl:Policy ) ; rdf:type owl:Class, rdfs:Resource ], odrl:Permission, odrl:Policy, odrl:Rule, rdfs:Resource ] must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | 1 of 1 | 2 |

## odrl-engine-test-suite/invalid_ODRL/permission_prohibition.ttl (invalid)

A permission with a prohibition inside

Expected errors: "Rule inside another rule"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Policies must have at least one permission, obligation or prohibition." + "Policies must be identified by an IRI." + "The policy type must be an ODRL policy class, or a subclass of odrl:Policy defined in a loaded profile." + "Predicate is not allowed (closed shape)" + "A rule must be typed as odrl:Permission, odrl:Prohibition or odrl:Duty." | 1 of 1 | 3 |
| odrlapi | "Undefined conflict strategy while the policy does not use a profile." | 0 of 1 (missing: Rule inside another rule) | 1 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Rule inside another rule) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <http://example.com/policy:1010>->dc1:description" + "Less than 1 values on <http://example.com/policy:1010>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | 0 of 1 (missing: Rule inside another rule) | 7 |
| odrl-engine-shacl | "A permission must not have an outgoing odrl:prohibition relation." + "Value is not of Node Kind sh:IRI" + "Node [ odrl:action odrl:use ; odrl:prohibition [ odrl:action odrl:use ; odrl:relation <http://example.com/asset:1234.movie> ; odrl:target <http://example.com/asset:1234.movie> ; rdf:type [ owl:unionOf ( odrl:Rule odrl:Policy ), ( odrl:Rule odrl:Policy ) ; rdf:type owl:Class, rdfs:Resource ], [ owl:unionOf ( odrl:Rule odrl:Policy ), ( odrl:Rule odrl:Policy ) ; rdf:type owl:Class, rdfs:Resource ], [ owl:unionOf ( odrl:Rule odrl:Policy ), ( odrl:Rule odrl:Policy ) ; rdf:type owl:Class, rdfs:Resource ], odrl:Prohibition, odrl:Rule, rdfs:Resource ] ; odrl:relation <http://example.com/asset:9898.movie> ; odrl:target <http://example.com/asset:9898.movie> ; rdf:type [ owl:unionOf ( odrl:Rule odrl:Policy ), ( odrl:Rule odrl:Policy ) ; rdf:type owl:Class, rdfs:Resource ], [ owl:unionOf ( odrl:Rule odrl:Policy ), ( odrl:Rule odrl:Policy ) ; rdf:type owl:Class, rdfs:Resource ], [ owl:unionOf ( odrl:Rule odrl:Policy ), ( odrl:Rule odrl:Policy ) ; rdf:type owl:Class, rdfs:Resource ], odrl:Permission, odrl:Policy, odrl:Rule, rdfs:Resource ] must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | 1 of 1 | 2 |

## odrl-engine-test-suite/invalid_ODRL/permission_remedy.ttl (invalid)

A permission with a remedy. Only a prohibition can have a remedy

Expected errors: "Remedy outside a prohibition"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "A permission must not have a remedy." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Remedy outside a prohibition) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Remedy outside a prohibition) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <http://example.com/policy:1010>->dc1:description" + "Less than 1 values on <http://example.com/policy:1010>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | 0 of 1 (missing: Remedy outside a prohibition) | 7 |
| odrl-engine-shacl | "A permission must not have an outgoing odrl:remedy relation." | 1 of 1 | 0 |

## odrl-engine-test-suite/invalid_ODRL/prohibition_permission.ttl (invalid)

A prohibition with a permission inside

Expected errors: "Rule inside another rule"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Policies must have at least one permission, obligation or prohibition." + "Policies must be identified by an IRI." + "The policy type must be an ODRL policy class, or a subclass of odrl:Policy defined in a loaded profile." + "A rule must be typed as odrl:Permission, odrl:Prohibition or odrl:Duty." + "Predicate is not allowed (closed shape)" | 1 of 1 | 3 |
| odrlapi | "Undefined conflict strategy while the policy does not use a profile." | 0 of 1 (missing: Rule inside another rule) | 1 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Rule inside another rule) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <http://example.com/policy:1010>->dc1:description" + "Less than 1 values on <http://example.com/policy:1010>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | 0 of 1 (missing: Rule inside another rule) | 7 |
| odrl-engine-shacl | "A prohibition must not have an outgoing odrl:permission relation." + "Value is not of Node Kind sh:IRI" + "Node [ odrl:action odrl:use ; odrl:permission [ odrl:action odrl:use ; odrl:relation <http://example.com/asset:1234.movie> ; odrl:target <http://example.com/asset:1234.movie> ; rdf:type [ owl:unionOf ( odrl:Rule odrl:Policy ), ( odrl:Rule odrl:Policy ) ; rdf:type owl:Class, rdfs:Resource ], [ owl:unionOf ( odrl:Rule odrl:Policy ), ( odrl:Rule odrl:Policy ) ; rdf:type owl:Class, rdfs:Resource ], [ owl:unionOf ( odrl:Rule odrl:Policy ), ( odrl:Rule odrl:Policy ) ; rdf:type owl:Class, rdfs:Resource ], odrl:Permission, odrl:Rule, rdfs:Resource ] ; odrl:relation <http://example.com/asset:9898.movie> ; odrl:target <http://example.com/asset:9898.movie> ; rdf:type [ owl:unionOf ( odrl:Rule odrl:Policy ), ( odrl:Rule odrl:Policy ) ; rdf:type owl:Class, rdfs:Resource ], [ owl:unionOf ( odrl:Rule odrl:Policy ), ( odrl:Rule odrl:Policy ) ; rdf:type owl:Class, rdfs:Resource ], [ owl:unionOf ( odrl:Rule odrl:Policy ), ( odrl:Rule odrl:Policy ) ; rdf:type owl:Class, rdfs:Resource ], odrl:Policy, odrl:Prohibition, odrl:Rule, rdfs:Resource ] must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | 1 of 1 | 2 |

## odrl-engine-test-suite/invalid_ODRL/prohibition_remedy_permission.ttl (invalid)

The remedy of the prohibition has a permission inside

Expected errors: "Rule inside another rule"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Policies must be identified by an IRI." + "The policy type must be an ODRL policy class, or a subclass of odrl:Policy defined in a loaded profile." + "Predicate is not allowed (closed shape)" + "A rule must be typed as odrl:Permission, odrl:Prohibition or odrl:Duty." | 1 of 1 | 2 |
| odrlapi | "Undefined conflict strategy while the policy does not use a profile." | 0 of 1 (missing: Rule inside another rule) | 1 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Rule inside another rule) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <http://example.com/policy:1010>->dc1:description" + "Less than 1 values on <http://example.com/policy:1010>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | 0 of 1 (missing: Rule inside another rule) | 7 |
| odrl-engine-shacl | "A consequence or remedy must not have an outgoing odrl:permission relation." + "Value is not of Node Kind sh:IRI" + "Node [ odrl:action odrl:use ; odrl:permission [ odrl:action odrl:use ; odrl:relation <http://example.com/asset:5555.movie> ; odrl:target <http://example.com/asset:5555.movie> ; rdf:type [ owl:unionOf ( odrl:Rule odrl:Policy ), ( odrl:Rule odrl:Policy ) ; rdf:type owl:Class, rdfs:Resource ], [ owl:unionOf ( odrl:Rule odrl:Policy ), ( odrl:Rule odrl:Policy ) ; rdf:type owl:Class, rdfs:Resource ], [ owl:unionOf ( odrl:Rule odrl:Policy ), ( odrl:Rule odrl:Policy ) ; rdf:type owl:Class, rdfs:Resource ], odrl:Permission, odrl:Rule, rdfs:Resource ] ; odrl:relation <http://example.com/asset:1234.movie> ; odrl:target <http://example.com/asset:1234.movie> ; rdf:type [ owl:unionOf ( odrl:Rule odrl:Policy ), ( odrl:Rule odrl:Policy ) ; rdf:type owl:Class, rdfs:Resource ], [ owl:unionOf ( odrl:Rule odrl:Policy ), ( odrl:Rule odrl:Policy ) ; rdf:type owl:Class, rdfs:Resource ], [ owl:unionOf ( odrl:Rule odrl:Policy ), ( odrl:Rule odrl:Policy ) ; rdf:type owl:Class, rdfs:Resource ], odrl:Duty, odrl:Policy, odrl:Rule, rdfs:Resource ] must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | 1 of 1 | 2 |

## odrl-engine-test-suite/invalid_ODRL/refinement_instead_of_constraint.ttl (invalid)

The duty of the second permission has an odrl:refinement instead of an odrl:constraint. Also, the first permission of the Offer has no assigner

Expected errors: "Refinement in a policy or rule", "Offer rule without assigner"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "An Offer rule must have one assigner." + "Predicate is not allowed (closed shape)" + "A collection with refinement must have one source." | 2 of 2 | 1 |
| odrlapi | "Rule in offer without assigner" | 1 of 2 (missing: Refinement in a policy or rule) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Every Offer rule must identify an assigner" | 1 of 2 (missing: Refinement in a policy or rule) | 1 |
| agentodrl-shacl | – | 0 of 2 (missing: Refinement in a policy or rule, Offer rule without assigner) | 0 |
| odrl-engine-shacl | "A policy cannot have a refinement, it should use constraints." | 1 of 2 (missing: Offer rule without assigner) | 0 |

## odrl-engine-test-suite/invalid_ODRL/refinement_instead_of_constraint2.ttl (invalid)

The policy has an odrl:refinement instead of an odrl:constraint

Expected errors: "Refinement in a policy or rule"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Policies must be identified by an IRI." + "A collection with refinement must have one source." | 0 of 1 (missing: Refinement in a policy or rule) | 2 |
| odrlapi | – | 0 of 1 (missing: Refinement in a policy or rule) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Refinement in a policy or rule) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <http://example.com/policy:1010>->dc1:description" + "Less than 1 values on <http://example.com/policy:1010>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | 0 of 1 (missing: Refinement in a policy or rule) | 7 |
| odrl-engine-shacl | "A policy cannot have a refinement, it should use constraints." | 1 of 1 | 0 |

## odrl-engine-test-suite/valid_ODRL/obligation_consequence.ttl (valid)

An obligation with a consequence, which is allowed

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <http://example.com/policy:1010>->dc1:description" + "Less than 1 values on <http://example.com/policy:1010>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | – | 7 |
| odrl-engine-shacl | – | – | 0 |

## odrl-engine-test-suite/valid_ODRL/odrl1.ttl (valid)

IM example 1: a Set with one permission

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <http://example.com/policy:1010>->dc1:description" + "Less than 1 values on <http://example.com/policy:1010>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | – | 7 |
| odrl-engine-shacl | – | – | 0 |

## odrl-engine-test-suite/valid_ODRL/odrl10.ttl (valid)

IM example 10: action with a refinement. The unit is a string, not an IRI, which is only a warning

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | – | – | 0 |
| odrl-engine-shacl | – | – | 0 |

## odrl-engine-test-suite/valid_ODRL/odrl11.ttl (valid)

IM example 11: action refinement with an odrl:xone logical constraint

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "The Constraint's 'odrl:uid' property is missing or not an IRI." | – | 1 |
| odrl-engine-shacl | – | – | 0 |

## odrl-engine-test-suite/valid_ODRL/odrl12.ttl (invalid)

IM example 12. runningTime is not in the ODRL vocabulary; the profile is declared but not loaded, so the leftOperand cannot be checked

Expected errors: "Unknown leftOperand"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "The constraint leftOperand should be part of the ODRL vocabulary or typed as odrl:LeftOperand in a profile." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Unknown leftOperand) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Unknown leftOperand) | 1 |
| agentodrl-shacl | – | 0 of 1 (missing: Unknown leftOperand) | 0 |
| odrl-engine-shacl | – | 0 of 1 (missing: Unknown leftOperand) | 0 |

## odrl-engine-test-suite/valid_ODRL/odrl13.ttl (invalid)

IM example 13. ex:view (the prefix ex is not in the context) and foaf:age are not in the ODRL vocabulary; the profile is declared but not loaded

Expected errors: "Unknown action", "Unknown leftOperand"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Action is neither part of the ODRL Vocabulary nor typed as odrl:Action in a profile." + "The constraint leftOperand should be part of the ODRL vocabulary or typed as odrl:LeftOperand in a profile." | 2 of 2 | 0 |
| odrlapi | – | 0 of 2 (missing: Unknown action, Unknown leftOperand) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 2 (missing: Unknown action, Unknown leftOperand) | 1 |
| agentodrl-shacl | – | 0 of 2 (missing: Unknown action, Unknown leftOperand) | 0 |
| odrl-engine-shacl | – | 0 of 2 (missing: Unknown action, Unknown leftOperand) | 0 |

## odrl-engine-test-suite/valid_ODRL/odrl14.ttl (valid)

IM example 14: odrl:dateTime constraint with an xsd:date

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | – | – | 0 |
| odrl-engine-shacl | – | – | 0 |

## odrl-engine-test-suite/valid_ODRL/odrl15.ttl (valid)

IM example 15: conflict strategy odrl:perm; the permission and the prohibition have different actions

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | – | – | 0 |
| odrl-engine-shacl | – | – | 0 |

## odrl-engine-test-suite/valid_ODRL/odrl16.ttl (valid)

IM example 16: an obligation to compensate, with a refinement on the action

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | – | – | 0 |
| odrl-engine-shacl | – | – | 0 |

## odrl-engine-test-suite/valid_ODRL/odrl17.ttl (valid)

IM example 17: compact Agreement; the obligation has a consequence

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Every Agreement rule must identify assigner and assignee" | – | 2 |
| agentodrl-shacl | – | – | 0 |
| odrl-engine-shacl | – | – | 0 |

## odrl-engine-test-suite/valid_ODRL/odrl18.ttl (valid)

IM example 18: an Offer whose permission has a duty

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | – | – | 0 |
| odrl-engine-shacl | – | – | 0 |

## odrl-engine-test-suite/valid_ODRL/odrl19.ttl (valid)

IM example 19: the duty of the permission has a consequence

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | – | – | 0 |
| odrl-engine-shacl | – | – | 0 |

## odrl-engine-test-suite/valid_ODRL/odrl2.ttl (valid)

IM example 2: an Offer whose rule has an assigner

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | – | – | 0 |
| odrl-engine-shacl | – | – | 0 |

## odrl-engine-test-suite/valid_ODRL/odrl20.ttl (valid)

IM example 20: the prohibition has a remedy

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | – | – | 0 |
| odrl-engine-shacl | – | – | 0 |

## odrl-engine-test-suite/valid_ODRL/odrl21.ttl (valid)

IM example 21: a policy with one permission

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on <http://example.com/policy:7777>->dc1:description" + "Less than 1 values on <http://example.com/policy:7777>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | – | 6 |
| odrl-engine-shacl | – | – | 0 |

## odrl-engine-test-suite/valid_ODRL/odrl22.ttl (valid)

IM example 22: compound rule with two actions and two targets

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on <http://example.com/policy:8888>->dc1:description" + "Less than 1 values on <http://example.com/policy:8888>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | – | 6 |
| odrl-engine-shacl | – | – | 0 |

## odrl-engine-test-suite/valid_ODRL/odrl23.ttl (valid)

IM example 23: the atomic rules of IM example 22

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on <http://example.com/policy:8888>->dc1:description" + "Less than 1 values on <http://example.com/policy:8888>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | – | 6 |
| odrl-engine-shacl | – | – | 0 |

## odrl-engine-test-suite/valid_ODRL/odrl24_edit1.ttl (invalid)

IM example 24 with a duty and a consequence. The action acknowledge of the consequence is not in the ODRL vocabulary; the profile is declared but not loaded

Expected errors: "Unknown action"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Action is neither part of the ODRL Vocabulary nor typed as odrl:Action in a profile." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Unknown action) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Unknown action) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on <http://example.com/policy:8888>->dc1:description" + "Less than 1 values on <http://example.com/policy:8888>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | 0 of 1 (missing: Unknown action) | 6 |
| odrl-engine-shacl | – | 0 of 1 (missing: Unknown action) | 0 |

## odrl-engine-test-suite/valid_ODRL/odrl24.ttl (valid)

IM example 24: compact policy, the action, target and assigner are at policy level

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on <http://example.com/policy:8888>->dc1:description" + "Less than 1 values on <http://example.com/policy:8888>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | – | 6 |
| odrl-engine-shacl | – | – | 0 |

## odrl-engine-test-suite/valid_ODRL/odrl25.ttl (valid)

IM example 25: the atomic rules of IM example 24

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on <http://example.com/policy:8888>->dc1:description" + "Less than 1 values on <http://example.com/policy:8888>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | – | 6 |
| odrl-engine-shacl | – | – | 0 |

## odrl-engine-test-suite/valid_ODRL/odrl27.ttl (valid)

IM example 27: the parent policy of odrl29, with the assigner at policy level

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on <http://example.com/policy:default>->dc1:description" + "Less than 1 values on <http://example.com/policy:default>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | – | 6 |
| odrl-engine-shacl | – | – | 0 |

## odrl-engine-test-suite/valid_ODRL/odrl29.ttl (invalid)

IM example 29. inheritFrom refers to policy:default, which is not in the document (it is in odrl27.ttl)

Expected errors: "Parent policy not available"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "inheritFrom must reference an existing odrl:Policy." | 1 of 1 | 0 |
| odrlapi | "inheritsFrom must be used pointing to an existing policy" | 1 of 1 | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Parent policy not available) | 1 |
| agentodrl-shacl | – | 0 of 1 (missing: Parent policy not available) | 0 |
| odrl-engine-shacl | – | 0 of 1 (missing: Parent policy not available) | 0 |

## odrl-engine-test-suite/valid_ODRL/odrl3.ttl (valid)

IM example 3: an Agreement whose rule has an assigner and an assignee

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | – | – | 0 |
| odrl-engine-shacl | – | – | 0 |

## odrl-engine-test-suite/valid_ODRL/odrl30.ttl (valid)

IM example 30: conflict strategy odrl:perm

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on <http://example.com/policy:0001>->dc1:description" + "Less than 1 values on <http://example.com/policy:0001>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | – | 6 |
| odrl-engine-shacl | – | – | 0 |

## odrl-engine-test-suite/valid_ODRL/odrl31.ttl (valid)

IM example 31: conflict strategy odrl:perm; the permission and the prohibition have different actions

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on <http://example.com/policy:0002>->dc1:description" + "Less than 1 values on <http://example.com/policy:0002>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | – | 6 |
| odrl-engine-shacl | – | – | 0 |

## odrl-engine-test-suite/valid_ODRL/odrl4.ttl (valid)

IM example 4: an Offer whose rule has an assigner

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | – | – | 0 |
| odrl-engine-shacl | – | – | 0 |

## odrl-engine-test-suite/valid_ODRL/odrl5.ttl (valid)

IM example 5: the target is an AssetCollection

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on <http://example.com/policy:1011>->dc1:description" + "Less than 1 values on <http://example.com/policy:1011>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | – | 6 |
| odrl-engine-shacl | – | – | 0 |

## odrl-engine-test-suite/valid_ODRL/odrl6.ttl (valid)

IM example 6: an Agreement whose rule has an assigner and an assignee

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | – | – | 0 |
| odrl-engine-shacl | – | – | 0 |

## odrl-engine-test-suite/valid_ODRL/odrl7.ttl (valid)

IM example 7: the parties are typed as Party and PartyCollection and have vcard metadata

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "Less than 1 values on <http://example.com/org/sony-books>->odrl:uid" | – | 1 |
| odrl-engine-shacl | – | – | 0 |

## odrl-engine-test-suite/valid_ODRL/odrl8.ttl (valid)

IM example 8: an Offer whose rule has an assigner

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | – | – | 0 |
| odrl-engine-shacl | – | – | 0 |

## odrl-engine-test-suite/valid_ODRL/odrl9.ttl (valid)

IM example 9: odrl:dateTime constraint with an xsd:date

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | – | – | 0 |
| odrl-engine-shacl | – | – | 0 |

## odrl-engine-test-suite/valid_ODRL/only_one_assigner_assignee_needed.ttl (invalid)

The permission of the Agreement has no assigner. Every rule of an Agreement must have an assigner and an assignee (Wiki V5, V6); only the prohibition has both

Expected errors: "Agreement rule without assigner"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "An Agreement rule must have one assigner." | 1 of 1 | 0 |
| odrlapi | "Agreements must have an assigner and an assignee" + "Agreement must have an assigner and an assignee, either directly or on its rules" | 1 of 1 | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Every Agreement rule must identify assigner and assignee" | 1 of 1 | 1 |
| agentodrl-shacl | – | 0 of 1 (missing: Agreement rule without assigner) | 0 |
| odrl-engine-shacl | – | 0 of 1 (missing: Agreement rule without assigner) | 0 |

## odrl-engine-test-suite/valid_ODRL/only_one_assigner_needed.ttl (invalid)

The first permission of the Offer has no assigner. Every rule of an Offer must have an assigner (Wiki V4); only the second permission has one

Expected errors: "Offer rule without assigner"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "An Offer rule must have one assigner." | 1 of 1 | 0 |
| odrlapi | "Rule in offer without assigner" | 1 of 1 | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Every Offer rule must identify an assigner" | 1 of 1 | 1 |
| agentodrl-shacl | – | 0 of 1 (missing: Offer rule without assigner) | 0 |
| odrl-engine-shacl | – | 0 of 1 (missing: Offer rule without assigner) | 0 |

## odrl-engine-test-suite/valid_ODRL/permission_duty_consequence.ttl (valid)

The duties of the permission have consequences, which is allowed

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <http://example.com/policy:1010>->dc1:description" + "Less than 1 values on <http://example.com/policy:1010>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | – | 7 |
| odrl-engine-shacl | – | – | 0 |

## odrl-engine-test-suite/valid_ODRL/permission_duty.ttl (valid)

A permission with a duty

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <http://example.com/policy:1010>->dc1:description" + "Less than 1 values on <http://example.com/policy:1010>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | – | 7 |
| odrl-engine-shacl | – | – | 0 |

## odrl-engine-test-suite/valid_ODRL/prohibition_remedy.ttl (valid)

A prohibition with a remedy

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | "Undefined conflict strategy while the policy does not use a profile." | – | 1 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <http://example.com/policy:1010>->dc1:description" + "Less than 1 values on <http://example.com/policy:1010>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | – | 7 |
| odrl-engine-shacl | – | – | 0 |

## odrl-evaluator-test-suite/policy-1.ttl (invalid)

Empty permission without action and target

Expected errors: "Rule without action", "Permission without target"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "A Permission must have one odrl:target." + "A Rule must have one action." | 2 of 2 | 0 |
| odrlapi | "Permissions must have at least one target" | 1 of 2 (missing: Rule without action) | 0 |
| odrl-multi-agent-shacl | "Permission must have at least one IRI action" + "Permission must have at least one IRI target" | 2 of 2 | 0 |
| agentodrl-shacl | "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <urn:uuid:4cbd8f38-348b-4b09-8e1a-04b47c97ad78>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on <urn:uuid:72e248bf-5f4f-472f-af76-8beca297415c>->odrl:action" + "Less than 1 values on <urn:uuid:72e248bf-5f4f-472f-af76-8beca297415c>->odrl:assigner" + "Less than 1 values on <urn:uuid:72e248bf-5f4f-472f-af76-8beca297415c>->odrl:assignee" + "Less than 1 values on <urn:uuid:72e248bf-5f4f-472f-af76-8beca297415c>->odrl:target" + "Less than 1 values on <urn:uuid:72e248bf-5f4f-472f-af76-8beca297415c>->odrl:constraint" | 2 of 2 | 7 |
| odrl-engine-shacl | "Node <urn:uuid:4cbd8f38-348b-4b09-8e1a-04b47c97ad78> must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | 1 of 2 (missing: Permission without target) | 0 |

## odrl-evaluator-test-suite/policy-2.ttl (invalid)

Empty prohibition without action and target

Expected errors: "Rule without action", "Prohibition without target"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "A Prohibition must have one odrl:target." + "A Rule must have one action." | 2 of 2 | 0 |
| odrlapi | – | 0 of 2 (missing: Rule without action, Prohibition without target) | 0 |
| odrl-multi-agent-shacl | "Prohibition must have at least one IRI action" + "Prohibition must have at least one IRI target" | 2 of 2 | 0 |
| agentodrl-shacl | "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <urn:uuid:fe737228-8ead-4771-af2c-d6c9de1bdc05>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on <urn:uuid:f3bdc260-5194-4a8a-a99e-91f9b3b710ee>->odrl:action" + "Less than 1 values on <urn:uuid:f3bdc260-5194-4a8a-a99e-91f9b3b710ee>->odrl:assigner" + "Less than 1 values on <urn:uuid:f3bdc260-5194-4a8a-a99e-91f9b3b710ee>->odrl:assignee" + "Less than 1 values on <urn:uuid:f3bdc260-5194-4a8a-a99e-91f9b3b710ee>->odrl:target" + "Less than 1 values on <urn:uuid:f3bdc260-5194-4a8a-a99e-91f9b3b710ee>->odrl:constraint" | 2 of 2 | 7 |
| odrl-engine-shacl | "Node <urn:uuid:fe737228-8ead-4771-af2c-d6c9de1bdc05> must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | 1 of 2 (missing: Prohibition without target) | 0 |

## odrl-evaluator-test-suite/policy-3.ttl (invalid)

Permission without target

Expected errors: "Permission without target"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "A Permission must have one odrl:target." | 1 of 1 | 0 |
| odrlapi | "Permissions must have at least one target" | 1 of 1 | 0 |
| odrl-multi-agent-shacl | "Permission must have at least one IRI target" | 1 of 1 | 0 |
| agentodrl-shacl | "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <urn:uuid:a2ada399-48a3-4860-b44d-fa35516fdac2>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on <urn:uuid:a40b1d34-02ae-4af6-b31f-2296443a726b>->odrl:assigner" + "Less than 1 values on <urn:uuid:a40b1d34-02ae-4af6-b31f-2296443a726b>->odrl:assignee" + "Less than 1 values on <urn:uuid:a40b1d34-02ae-4af6-b31f-2296443a726b>->odrl:target" + "Less than 1 values on <urn:uuid:a40b1d34-02ae-4af6-b31f-2296443a726b>->odrl:constraint" | 1 of 1 | 7 |
| odrl-engine-shacl | "Node <urn:uuid:a2ada399-48a3-4860-b44d-fa35516fdac2> must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | 1 of 1 | 0 |

## odrl-evaluator-test-suite/policy-4.ttl (invalid)

Prohibition without target

Expected errors: "Prohibition without target"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "A Prohibition must have one odrl:target." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Prohibition without target) | 0 |
| odrl-multi-agent-shacl | "Prohibition must have at least one IRI target" | 1 of 1 | 0 |
| agentodrl-shacl | "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <urn:uuid:b0d32e25-f642-4afa-9098-0e23750f7ad6>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on <urn:uuid:bdc2727b-d28d-4d8b-a9df-bff9546242fe>->odrl:assigner" + "Less than 1 values on <urn:uuid:bdc2727b-d28d-4d8b-a9df-bff9546242fe>->odrl:assignee" + "Less than 1 values on <urn:uuid:bdc2727b-d28d-4d8b-a9df-bff9546242fe>->odrl:target" + "Less than 1 values on <urn:uuid:bdc2727b-d28d-4d8b-a9df-bff9546242fe>->odrl:constraint" | 1 of 1 | 7 |
| odrl-engine-shacl | "Node <urn:uuid:b0d32e25-f642-4afa-9098-0e23750f7ad6> must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | 1 of 1 | 0 |

## odrl-evaluator-test-suite/policy-5.ttl (invalid)

Permission without target

Expected errors: "Permission without target"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "A Permission must have one odrl:target." | 1 of 1 | 0 |
| odrlapi | "Permissions must have at least one target" | 1 of 1 | 0 |
| odrl-multi-agent-shacl | "Permission must have at least one IRI target" | 1 of 1 | 0 |
| agentodrl-shacl | "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <urn:uuid:715d33b9-5222-4a73-a2ad-9899066b4fd7>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on <urn:uuid:cb04c08b-e956-4f74-b89a-f87b6f658a90>->odrl:assigner" + "Less than 1 values on <urn:uuid:cb04c08b-e956-4f74-b89a-f87b6f658a90>->odrl:target" + "Less than 1 values on <urn:uuid:cb04c08b-e956-4f74-b89a-f87b6f658a90>->odrl:constraint" | 1 of 1 | 6 |
| odrl-engine-shacl | "Node <urn:uuid:715d33b9-5222-4a73-a2ad-9899066b4fd7> must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | 1 of 1 | 0 |

## odrl-evaluator-test-suite/policy-6.ttl (invalid)

Prohibition without target

Expected errors: "Prohibition without target"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "A Prohibition must have one odrl:target." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Prohibition without target) | 0 |
| odrl-multi-agent-shacl | "Prohibition must have at least one IRI target" | 1 of 1 | 0 |
| agentodrl-shacl | "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <urn:uuid:e4b538e6-2613-4de4-8930-48fee524aa40>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on <urn:uuid:9477c997-adc1-4d64-a12c-fa9e0f6b80f0>->odrl:assigner" + "Less than 1 values on <urn:uuid:9477c997-adc1-4d64-a12c-fa9e0f6b80f0>->odrl:target" + "Less than 1 values on <urn:uuid:9477c997-adc1-4d64-a12c-fa9e0f6b80f0>->odrl:constraint" | 1 of 1 | 6 |
| odrl-engine-shacl | "Node <urn:uuid:e4b538e6-2613-4de4-8930-48fee524aa40> must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | 1 of 1 | 0 |

## odrl-evaluator-test-suite/policy-7.ttl (invalid)

Permission without target

Expected errors: "Permission without target"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "A Permission must have one odrl:target." | 1 of 1 | 0 |
| odrlapi | "Permissions must have at least one target" | 1 of 1 | 0 |
| odrl-multi-agent-shacl | "Permission must have at least one IRI target" | 1 of 1 | 0 |
| agentodrl-shacl | "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <urn:uuid:d30381e3-2c24-4197-a5b4-1e9767575141>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on <urn:uuid:8d6927a2-6c5b-4df7-9aa8-4cba7387db61>->odrl:assigner" + "Less than 1 values on <urn:uuid:8d6927a2-6c5b-4df7-9aa8-4cba7387db61>->odrl:target" + "Less than 1 values on <urn:uuid:8d6927a2-6c5b-4df7-9aa8-4cba7387db61>->odrl:constraint" | 1 of 1 | 6 |
| odrl-engine-shacl | "Node <urn:uuid:d30381e3-2c24-4197-a5b4-1e9767575141> must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | 1 of 1 | 0 |

## odrl-evaluator-test-suite/policy-8.ttl (valid)

Valid permission with action and asset

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | – | – | 0 |
| agentodrl-shacl | "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <urn:uuid:f42a700b-3314-4cf0-8b8d-1581f203cfa1>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on <urn:uuid:69d57d36-74e5-443c-bae5-30159b0cbd3e>->odrl:assigner" + "Less than 1 values on <urn:uuid:69d57d36-74e5-443c-bae5-30159b0cbd3e>->odrl:constraint" | – | 6 |
| odrl-engine-shacl | – | – | 0 |

## odrl-evaluator-test-suite/policy-9.ttl (valid)

Valid constraint with correct datetime operator and right operand

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | – | – | 0 |
| agentodrl-shacl | "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <urn:uuid:aa146278-f812-4957-9e25-318a83998cc4>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on <urn:uuid:6ed7ed9d-b9be-4756-9b44-1d2372ae943c>->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." | – | 6 |
| odrl-engine-shacl | – | – | 0 |

## odrl-evaluator-test-suite/policy-10.ttl (valid)

Valid constraint with correct datetime operator and right operand

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | – | – | 0 |
| agentodrl-shacl | "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <urn:uuid:16aa64e3-1495-486d-a5ad-81211961e915>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on <urn:uuid:512ad75a-22da-4142-ba42-0a39a217ba29>->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." | – | 6 |
| odrl-engine-shacl | – | – | 0 |

## odrl-evaluator-test-suite/policy-11.ttl (valid)

Valid constraint with correct datetime operator and right operand

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | – | – | 0 |
| agentodrl-shacl | "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <urn:uuid:32127a3f-5296-4cc6-b9d6-ef6c647a721d>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on <urn:uuid:d6ab4a38-68fb-418e-8af5-e77649a2187a>->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." | – | 6 |
| odrl-engine-shacl | – | – | 0 |

## odrl-evaluator-test-suite/policy-12.ttl (valid)

Valid constraint with correct datetime operator and right operand

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | – | – | 0 |
| agentodrl-shacl | "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <urn:uuid:55214ab0-2e30-46c4-be13-c63997fa4272>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on <urn:uuid:b3222ad2-60b5-4aef-b928-fdef873717cd>->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." | – | 6 |
| odrl-engine-shacl | – | – | 0 |

## odrl-evaluator-test-suite/policy-13.ttl (valid)

Valid constraint with correct datetime operator and right operand

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | – | – | 0 |
| agentodrl-shacl | "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <urn:uuid:9fcff55b-33bd-4c8f-bcd7-9e206e4dbbbe>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on <urn:uuid:641a79e0-0633-46c5-afe8-616e36701404>->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." | – | 6 |
| odrl-engine-shacl | – | – | 0 |

## odrl-evaluator-test-suite/policy-14.ttl (valid)

Valid constraint with correct datetime operator and right operand

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | – | – | 0 |
| agentodrl-shacl | "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <urn:uuid:dfd89db7-7a03-4457-80ae-2f4b92c8e1ad>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on <urn:uuid:8e8bdcbd-3b76-485a-a279-fb3df060aa06>->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." | – | 6 |
| odrl-engine-shacl | – | – | 0 |

## odrl-evaluator-test-suite/policy-15.ttl (invalid)

The operands of the logical constraint are not an RDF list

Expected errors: "Logical constraint operands are not a list"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Each constraint must conform to ODRL constraint or ODRL logical constraint." + "A LogicalConstraint must contain one of odrl:and, odrl:or, odrl:xone, or odrl:andSequence." + "Value does not have shape <http://example.com/RdfListNodeShape>" | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Logical constraint operands are not a list) | 0 |
| odrl-multi-agent-shacl | "LogicalConstraint needs an and/or/xone/andSequence operand list" | 1 of 1 | 0 |
| agentodrl-shacl | "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <urn:uuid:3d48cff7-9266-4c6c-9069-418e8d8775da>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on <urn:uuid:0a12c9d5-8f0d-40bd-88f2-baa456117a22>->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "The Constraint must have at least one 'odrl:leftOperand' of type 'odrl:Operand'." + "The Constraint must have at least one 'odrl:operator' of type 'odrl:Operator'." + "The Constraint must have at least one 'odrl:rightOperand' of type 'rdfs:Literal'." | 0 of 1 (missing: Logical constraint operands are not a list) | 9 |
| odrl-engine-shacl | "Less than 1 values on <urn:uuid:c1a4d116-2777-4598-847d-8fbebf8eb535>->rdf:first" + "Less than 1 values on <urn:uuid:49e4be66-54ef-45e0-8fac-5d5eb58c23fd>->rdf:first" + "Less than 1 values on <urn:uuid:c1a4d116-2777-4598-847d-8fbebf8eb535>->rdf:rest" + "Less than 1 values on <urn:uuid:49e4be66-54ef-45e0-8fac-5d5eb58c23fd>->rdf:rest" | 1 of 1 | 0 |

## odrl-evaluator-test-suite/policy-16.ttl (valid)

The assignee is a PartyCollection with an IRI as source

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | – | – | 0 |
| agentodrl-shacl | "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <urn:uuid:7c0f8805-384b-4306-9736-382dfe89c0cd>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on <urn:uuid:b2b7acd4-496c-4f47-ae2d-50e2a5e3be08>->odrl:assigner" + "Less than 1 values on <urn:uuid:b2b7acd4-496c-4f47-ae2d-50e2a5e3be08>->odrl:constraint" | – | 6 |
| odrl-engine-shacl | – | – | 0 |

## odrl-evaluator-test-suite/policy-17.ttl (valid)

The target is an AssetCollection with an IRI as source

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | – | – | 0 |
| agentodrl-shacl | "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <urn:uuid:e30bcd34-0d5c-43d1-b229-bf68afcae5ae>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on <urn:uuid:f4cb5007-e834-4a9c-a62a-091891350c04>->odrl:assigner" + "Less than 1 values on <urn:uuid:f4cb5007-e834-4a9c-a62a-091891350c04>->odrl:constraint" | – | 6 |
| odrl-engine-shacl | – | – | 0 |

## odrl-evaluator-test-suite/policy-18.ttl (valid)

The assignee is a PartyCollection and the target is an AssetCollection, both with an IRI as source

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | – | – | 0 |
| agentodrl-shacl | "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <urn:uuid:2dd7d09e-aff1-49bf-bdc5-d50f2a3b5013>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on <urn:uuid:f5d8113b-dd1b-44bd-b95d-76198f346609>->odrl:assigner" + "Less than 1 values on <urn:uuid:f5d8113b-dd1b-44bd-b95d-76198f346609>->odrl:constraint" | – | 6 |
| odrl-engine-shacl | – | – | 0 |

## odrl-evaluator-test-suite/policy-19.ttl (valid)

Permission with a duty to compensate

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | – | – | 0 |
| agentodrl-shacl | "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <urn:uuid:5aa7f98c-65e0-4ff2-9846-40203203a58a>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on <urn:uuid:f21be2f2-5efd-46ca-ac4c-0b37d9b9a526>->odrl:assigner" + "Less than 1 values on <urn:uuid:f21be2f2-5efd-46ca-ac4c-0b37d9b9a526>->odrl:constraint" | – | 6 |
| odrl-engine-shacl | – | – | 0 |

## odrl-evaluator-test-suite/policy-20.ttl (invalid)

The operands of the nested odrl:or and odrl:and are not RDF lists

Expected errors: "Logical constraint operands are not a list"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Each constraint must conform to ODRL constraint or ODRL logical constraint." + "A LogicalConstraint must contain one of odrl:and, odrl:or, odrl:xone, or odrl:andSequence." + "Value does not have shape <http://example.com/RdfListNodeShape>" | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Logical constraint operands are not a list) | 0 |
| odrl-multi-agent-shacl | "LogicalConstraint needs an and/or/xone/andSequence operand list" | 1 of 1 | 0 |
| agentodrl-shacl | "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <urn:uuid:29b08c0a-97ea-41b1-b8e9-88400b1230cf>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on <urn:uuid:f5d5f6d7-ef4b-43bc-9838-b79aef793883>->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "The Constraint must have at least one 'odrl:leftOperand' of type 'odrl:Operand'." + "The Constraint must have at least one 'odrl:operator' of type 'odrl:Operator'." + "The Constraint must have at least one 'odrl:rightOperand' of type 'rdfs:Literal'." | 0 of 1 (missing: Logical constraint operands are not a list) | 9 |
| odrl-engine-shacl | "Less than 1 values on <urn:uuid:4640a2df-1852-40a1-a6ca-356cbc2c10b0>->rdf:first" + "Less than 1 values on <urn:uuid:94ac7531-23c3-42aa-a0d1-7fdb790b3e94>->rdf:first" + "Less than 1 values on <urn:uuid:4640a2df-1852-40a1-a6ca-356cbc2c10b0>->rdf:rest" + "Less than 1 values on <urn:uuid:94ac7531-23c3-42aa-a0d1-7fdb790b3e94>->rdf:rest" + "Less than 1 values on <urn:uuid:ffa7fc26-5ca1-4847-9714-d2c9648a9aad>->rdf:first" + "Less than 1 values on <urn:uuid:ca57a8d4-d07a-4132-b10a-9a6bd8e0d458>->rdf:first" + "Less than 1 values on <urn:uuid:ffa7fc26-5ca1-4847-9714-d2c9648a9aad>->rdf:rest" + "Less than 1 values on <urn:uuid:ca57a8d4-d07a-4132-b10a-9a6bd8e0d458>->rdf:rest" + "Less than 1 values on <urn:uuid:72b33877-3fdb-450c-911b-1c0d233d53d9>->rdf:first" + "Less than 1 values on <urn:uuid:b24af580-eed9-44e4-bd2b-a4577169d1a5>->rdf:first" + "Less than 1 values on <urn:uuid:72b33877-3fdb-450c-911b-1c0d233d53d9>->rdf:rest" + "Less than 1 values on <urn:uuid:b24af580-eed9-44e4-bd2b-a4577169d1a5>->rdf:rest" + "Less than 1 values on <urn:uuid:287a4904-fff5-4607-97fb-05c84cb6dd53>->rdf:first" + "Less than 1 values on <urn:uuid:e9842aa9-97da-4546-9c0f-211219f59b52>->rdf:first" + "Less than 1 values on <urn:uuid:287a4904-fff5-4607-97fb-05c84cb6dd53>->rdf:rest" + "Less than 1 values on <urn:uuid:e9842aa9-97da-4546-9c0f-211219f59b52>->rdf:rest" + "Less than 1 values on <urn:uuid:a6848bc3-9f96-4bee-871d-f2c3fc344e67>->rdf:first" + "Less than 1 values on <urn:uuid:9a24b81b-6f1c-4ae3-a91d-a854aad569cb>->rdf:first" + "Less than 1 values on <urn:uuid:a6848bc3-9f96-4bee-871d-f2c3fc344e67>->rdf:rest" + "Less than 1 values on <urn:uuid:9a24b81b-6f1c-4ae3-a91d-a854aad569cb>->rdf:rest" + "Less than 1 values on <urn:uuid:1a649046-7f69-4210-a64c-03a405ad3530>->rdf:first" + "Less than 1 values on <urn:uuid:a2ef1882-6281-46f7-bff2-ba9f813edce3>->rdf:first" + "Less than 1 values on <urn:uuid:1a649046-7f69-4210-a64c-03a405ad3530>->rdf:rest" + "Less than 1 values on <urn:uuid:a2ef1882-6281-46f7-bff2-ba9f813edce3>->rdf:rest" + "Less than 1 values on <urn:uuid:7ec5b3e0-53ec-4adc-a353-64752da31234>->rdf:first" + "Less than 1 values on <urn:uuid:f409a24f-863b-4fbe-8877-9b1baba517f8>->rdf:first" + "Less than 1 values on <urn:uuid:7ec5b3e0-53ec-4adc-a353-64752da31234>->rdf:rest" + "Less than 1 values on <urn:uuid:f409a24f-863b-4fbe-8877-9b1baba517f8>->rdf:rest" + "Less than 1 values on <urn:uuid:d3fbae36-fc42-4040-8d38-de522d5276ee>->rdf:first" + "Less than 1 values on <urn:uuid:8794f6f8-f1e0-49d4-aa88-18daf5c4aa22>->rdf:first" + "Less than 1 values on <urn:uuid:d3fbae36-fc42-4040-8d38-de522d5276ee>->rdf:rest" + "Less than 1 values on <urn:uuid:8794f6f8-f1e0-49d4-aa88-18daf5c4aa22>->rdf:rest" + "Less than 1 values on <urn:uuid:d57a6c6d-5c29-472b-803c-2bbebdb7ba71>->rdf:first" + "Less than 1 values on <urn:uuid:2e783af2-1f8a-4bd8-be7a-771c27436b55>->rdf:first" + "Less than 1 values on <urn:uuid:d57a6c6d-5c29-472b-803c-2bbebdb7ba71>->rdf:rest" + "Less than 1 values on <urn:uuid:2e783af2-1f8a-4bd8-be7a-771c27436b55>->rdf:rest" + "Less than 1 values on <urn:uuid:b08fe21a-d41d-4deb-a46e-3ab4add6ea12>->rdf:first" + "Less than 1 values on <urn:uuid:79e2e81c-d3dc-40b0-9e7d-86e1e4a8ab81>->rdf:first" + "Less than 1 values on <urn:uuid:b08fe21a-d41d-4deb-a46e-3ab4add6ea12>->rdf:rest" + "Less than 1 values on <urn:uuid:79e2e81c-d3dc-40b0-9e7d-86e1e4a8ab81>->rdf:rest" + "Less than 1 values on <urn:uuid:25ad60f5-db0c-4c1f-bf7a-cdd121e3413f>->rdf:first" + "Less than 1 values on <urn:uuid:d3fb977b-c2fb-4822-82f2-eec957086742>->rdf:first" + "Less than 1 values on <urn:uuid:25ad60f5-db0c-4c1f-bf7a-cdd121e3413f>->rdf:rest" + "Less than 1 values on <urn:uuid:d3fb977b-c2fb-4822-82f2-eec957086742>->rdf:rest" + "Less than 1 values on <urn:uuid:7288eb0a-3ad6-4b36-b1e1-7dec59d6625a>->rdf:first" + "Less than 1 values on <urn:uuid:244df4e1-cfd3-4c00-ac26-4d781bbd880e>->rdf:first" + "Less than 1 values on <urn:uuid:7288eb0a-3ad6-4b36-b1e1-7dec59d6625a>->rdf:rest" + "Less than 1 values on <urn:uuid:244df4e1-cfd3-4c00-ac26-4d781bbd880e>->rdf:rest" + "Less than 1 values on <urn:uuid:50ac39a9-4262-4e66-a8f3-1829b1ebbc7a>->rdf:first" + "Less than 1 values on <urn:uuid:5701655a-fcc2-4b55-8362-5713fa280857>->rdf:first" + "Less than 1 values on <urn:uuid:50ac39a9-4262-4e66-a8f3-1829b1ebbc7a>->rdf:rest" + "Less than 1 values on <urn:uuid:5701655a-fcc2-4b55-8362-5713fa280857>->rdf:rest" + "Less than 1 values on <urn:uuid:6b572701-1bf4-474e-b164-0dbd291fc2b4>->rdf:first" + "Less than 1 values on <urn:uuid:ebb3ba93-d189-44e3-ba89-02c69ba14f40>->rdf:first" + "Less than 1 values on <urn:uuid:6b572701-1bf4-474e-b164-0dbd291fc2b4>->rdf:rest" + "Less than 1 values on <urn:uuid:ebb3ba93-d189-44e3-ba89-02c69ba14f40>->rdf:rest" + "Less than 1 values on <urn:uuid:f8db2a21-e27e-4cda-aa44-6b9a0f0dda67>->rdf:first" + "Less than 1 values on <urn:uuid:abf18596-8372-4c44-96f5-e3652e85e3e6>->rdf:first" + "Less than 1 values on <urn:uuid:f8db2a21-e27e-4cda-aa44-6b9a0f0dda67>->rdf:rest" + "Less than 1 values on <urn:uuid:abf18596-8372-4c44-96f5-e3652e85e3e6>->rdf:rest" + "Less than 1 values on <urn:uuid:867ff6e8-54fe-4431-8d3f-3b4960fb082b>->rdf:first" + "Less than 1 values on <urn:uuid:7eae60dc-da60-4d88-8ea0-aa0556bc7295>->rdf:first" + "Less than 1 values on <urn:uuid:867ff6e8-54fe-4431-8d3f-3b4960fb082b>->rdf:rest" + "Less than 1 values on <urn:uuid:7eae60dc-da60-4d88-8ea0-aa0556bc7295>->rdf:rest" + "Less than 1 values on <urn:uuid:1d594078-60e7-403c-b000-2ea020fbbed0>->rdf:first" + "Less than 1 values on <urn:uuid:34ae08cd-7c1e-4860-a4d0-fbfa848b39af>->rdf:first" + "Less than 1 values on <urn:uuid:1d594078-60e7-403c-b000-2ea020fbbed0>->rdf:rest" + "Less than 1 values on <urn:uuid:34ae08cd-7c1e-4860-a4d0-fbfa848b39af>->rdf:rest" + "Less than 1 values on <urn:uuid:e3188a51-750a-4063-abcf-e2ccc80179f5>->rdf:first" + "Less than 1 values on <urn:uuid:f2827c25-a171-4ec6-ab2e-3388e6b76b69>->rdf:first" + "Less than 1 values on <urn:uuid:e3188a51-750a-4063-abcf-e2ccc80179f5>->rdf:rest" + "Less than 1 values on <urn:uuid:f2827c25-a171-4ec6-ab2e-3388e6b76b69>->rdf:rest" + "Less than 1 values on <urn:uuid:bb11ab45-377c-415f-8b4a-8fdc12f5a94e>->rdf:first" + "Less than 1 values on <urn:uuid:3e913bd3-caf8-486c-9e39-6159bfee839a>->rdf:first" + "Less than 1 values on <urn:uuid:bb11ab45-377c-415f-8b4a-8fdc12f5a94e>->rdf:rest" + "Less than 1 values on <urn:uuid:3e913bd3-caf8-486c-9e39-6159bfee839a>->rdf:rest" + "Less than 1 values on <urn:uuid:f4487552-4790-4bf3-99c7-3d2fdc0730f8>->rdf:first" + "Less than 1 values on <urn:uuid:d257d830-9171-46d6-9b8d-c10d6ebb815d>->rdf:first" + "Less than 1 values on <urn:uuid:f4487552-4790-4bf3-99c7-3d2fdc0730f8>->rdf:rest" + "Less than 1 values on <urn:uuid:d257d830-9171-46d6-9b8d-c10d6ebb815d>->rdf:rest" + "Less than 1 values on <urn:uuid:9ce0cefe-092d-4c9e-a88e-7ac80b8c7d9e>->rdf:first" + "Less than 1 values on <urn:uuid:39c23371-7f53-4706-a3da-efbd3efcbeb5>->rdf:first" + "Less than 1 values on <urn:uuid:9ce0cefe-092d-4c9e-a88e-7ac80b8c7d9e>->rdf:rest" + "Less than 1 values on <urn:uuid:39c23371-7f53-4706-a3da-efbd3efcbeb5>->rdf:rest" + "Less than 1 values on <urn:uuid:598a801b-62a9-40ec-bdf0-15e8bb78cd3f>->rdf:first" + "Less than 1 values on <urn:uuid:cca97230-a84c-4eb7-b09f-68acab42a773>->rdf:first" + "Less than 1 values on <urn:uuid:598a801b-62a9-40ec-bdf0-15e8bb78cd3f>->rdf:rest" + "Less than 1 values on <urn:uuid:cca97230-a84c-4eb7-b09f-68acab42a773>->rdf:rest" + "Less than 1 values on <urn:uuid:f41a681e-cbf6-47d4-a025-99be9a2443d6>->rdf:first" + "Less than 1 values on <urn:uuid:83fa9fb6-d029-4088-be7e-4d1cd4cd396e>->rdf:first" + "Less than 1 values on <urn:uuid:f41a681e-cbf6-47d4-a025-99be9a2443d6>->rdf:rest" + "Less than 1 values on <urn:uuid:83fa9fb6-d029-4088-be7e-4d1cd4cd396e>->rdf:rest" + "Less than 1 values on <urn:uuid:40072600-1bb3-4475-bdc0-bc77e7643546>->rdf:first" + "Less than 1 values on <urn:uuid:0e29518c-5000-4805-8919-f02486adaed7>->rdf:first" + "Less than 1 values on <urn:uuid:40072600-1bb3-4475-bdc0-bc77e7643546>->rdf:rest" + "Less than 1 values on <urn:uuid:0e29518c-5000-4805-8919-f02486adaed7>->rdf:rest" + "Less than 1 values on <urn:uuid:a7700171-4036-4fcf-a5f2-7cb3cc31de25>->rdf:first" + "Less than 1 values on <urn:uuid:caeaf79a-a8b1-4974-884c-d026510540ef>->rdf:first" + "Less than 1 values on <urn:uuid:a7700171-4036-4fcf-a5f2-7cb3cc31de25>->rdf:rest" + "Less than 1 values on <urn:uuid:caeaf79a-a8b1-4974-884c-d026510540ef>->rdf:rest" + "Less than 1 values on <urn:uuid:ac209935-9ca7-4257-bad9-e0e2e2be31b4>->rdf:first" + "Less than 1 values on <urn:uuid:1bcb5f68-157a-4393-bdb1-db0a0cbece74>->rdf:first" + "Less than 1 values on <urn:uuid:ac209935-9ca7-4257-bad9-e0e2e2be31b4>->rdf:rest" + "Less than 1 values on <urn:uuid:1bcb5f68-157a-4393-bdb1-db0a0cbece74>->rdf:rest" + "Less than 1 values on <urn:uuid:1184aee3-3c71-474e-8ef8-9f035af140a2>->rdf:first" + "Less than 1 values on <urn:uuid:3a2c22ef-c82f-4085-a9f5-ccfed8f446ad>->rdf:first" + "Less than 1 values on <urn:uuid:1184aee3-3c71-474e-8ef8-9f035af140a2>->rdf:rest" + "Less than 1 values on <urn:uuid:3a2c22ef-c82f-4085-a9f5-ccfed8f446ad>->rdf:rest" + "Less than 1 values on <urn:uuid:19aff331-aa2d-49e1-a3c1-b57cf720ff43>->rdf:first" + "Less than 1 values on <urn:uuid:bdd0f1a7-694f-4f17-b2bb-b2206b05303f>->rdf:first" + "Less than 1 values on <urn:uuid:19aff331-aa2d-49e1-a3c1-b57cf720ff43>->rdf:rest" + "Less than 1 values on <urn:uuid:bdd0f1a7-694f-4f17-b2bb-b2206b05303f>->rdf:rest" + "Less than 1 values on <urn:uuid:ecf2fc3d-d925-4156-8e14-63adbf18674c>->rdf:first" + "Less than 1 values on <urn:uuid:2fa84ecc-ab3a-4e6e-a397-2aa12d76ad6b>->rdf:first" + "Less than 1 values on <urn:uuid:ecf2fc3d-d925-4156-8e14-63adbf18674c>->rdf:rest" + "Less than 1 values on <urn:uuid:2fa84ecc-ab3a-4e6e-a397-2aa12d76ad6b>->rdf:rest" + "Less than 1 values on <urn:uuid:3de86d07-80ca-48fb-901f-095401660a69>->rdf:first" + "Less than 1 values on <urn:uuid:2502afa2-fb5a-427c-bdf7-506f0a203d02>->rdf:first" + "Less than 1 values on <urn:uuid:3de86d07-80ca-48fb-901f-095401660a69>->rdf:rest" + "Less than 1 values on <urn:uuid:2502afa2-fb5a-427c-bdf7-506f0a203d02>->rdf:rest" + "Less than 1 values on <urn:uuid:9f46330c-a19f-4d32-a821-d4d36b33e862>->rdf:first" + "Less than 1 values on <urn:uuid:c96176c5-f3d2-4fb7-9083-41460a033ad6>->rdf:first" + "Less than 1 values on <urn:uuid:9f46330c-a19f-4d32-a821-d4d36b33e862>->rdf:rest" + "Less than 1 values on <urn:uuid:c96176c5-f3d2-4fb7-9083-41460a033ad6>->rdf:rest" + "Less than 1 values on <urn:uuid:3c55fbf2-1323-45ab-a1d0-1580b9fa34e9>->rdf:first" + "Less than 1 values on <urn:uuid:0d1698a6-4aec-423b-84fb-44d600cb69ca>->rdf:first" + "Less than 1 values on <urn:uuid:3c55fbf2-1323-45ab-a1d0-1580b9fa34e9>->rdf:rest" + "Less than 1 values on <urn:uuid:0d1698a6-4aec-423b-84fb-44d600cb69ca>->rdf:rest" + "Less than 1 values on <urn:uuid:0edbe8b8-2f48-4a6d-b15a-16676e12362e>->rdf:first" + "Less than 1 values on <urn:uuid:b0dda4fa-ad32-433e-a183-1f5ed338af6a>->rdf:first" + "Less than 1 values on <urn:uuid:0edbe8b8-2f48-4a6d-b15a-16676e12362e>->rdf:rest" + "Less than 1 values on <urn:uuid:b0dda4fa-ad32-433e-a183-1f5ed338af6a>->rdf:rest" + "Less than 1 values on <urn:uuid:bdbb3f61-36a7-4f99-9b56-5c4104117421>->rdf:first" + "Less than 1 values on <urn:uuid:e05a11c3-2df6-4657-9696-4edb57656ca3>->rdf:first" + "Less than 1 values on <urn:uuid:bdbb3f61-36a7-4f99-9b56-5c4104117421>->rdf:rest" + "Less than 1 values on <urn:uuid:e05a11c3-2df6-4657-9696-4edb57656ca3>->rdf:rest" + "Less than 1 values on <urn:uuid:33230260-0328-4d17-a0f4-54fd5df1681e>->rdf:first" + "Less than 1 values on <urn:uuid:589aeee8-a2ce-4866-9541-82362b517815>->rdf:first" + "Less than 1 values on <urn:uuid:33230260-0328-4d17-a0f4-54fd5df1681e>->rdf:rest" + "Less than 1 values on <urn:uuid:589aeee8-a2ce-4866-9541-82362b517815>->rdf:rest" + "Less than 1 values on <urn:uuid:459a32f2-8873-46c8-b620-c320325d1608>->rdf:first" + "Less than 1 values on <urn:uuid:049fd2ff-08d9-47d7-9213-db28d798922e>->rdf:first" + "Less than 1 values on <urn:uuid:459a32f2-8873-46c8-b620-c320325d1608>->rdf:rest" + "Less than 1 values on <urn:uuid:049fd2ff-08d9-47d7-9213-db28d798922e>->rdf:rest" + "Less than 1 values on <urn:uuid:ea9e70c0-9aa0-4fc3-9edd-6beaab2cf602>->rdf:first" + "Less than 1 values on <urn:uuid:8c361160-41c3-4129-8596-08ba0363a89b>->rdf:first" + "Less than 1 values on <urn:uuid:ea9e70c0-9aa0-4fc3-9edd-6beaab2cf602>->rdf:rest" + "Less than 1 values on <urn:uuid:8c361160-41c3-4129-8596-08ba0363a89b>->rdf:rest" + "Less than 1 values on <urn:uuid:da2b4864-d261-4d32-974a-a18b7b0ad457>->rdf:first" + "Less than 1 values on <urn:uuid:9a131d45-a57c-433d-ae95-cb3b7d676458>->rdf:first" + "Less than 1 values on <urn:uuid:da2b4864-d261-4d32-974a-a18b7b0ad457>->rdf:rest" + "Less than 1 values on <urn:uuid:9a131d45-a57c-433d-ae95-cb3b7d676458>->rdf:rest" + "Less than 1 values on <urn:uuid:4a354999-d4af-4372-8cc7-bea0689a790f>->rdf:first" + "Less than 1 values on <urn:uuid:8023654a-1f38-46e2-a67b-7e53d378d401>->rdf:first" + "Less than 1 values on <urn:uuid:4a354999-d4af-4372-8cc7-bea0689a790f>->rdf:rest" + "Less than 1 values on <urn:uuid:8023654a-1f38-46e2-a67b-7e53d378d401>->rdf:rest" + "Less than 1 values on <urn:uuid:3d74d678-dc20-4dc9-aa21-dd669d32bfff>->rdf:first" + "Less than 1 values on <urn:uuid:c98be63a-643d-4030-bd32-f4cd1f8e0c99>->rdf:first" + "Less than 1 values on <urn:uuid:3d74d678-dc20-4dc9-aa21-dd669d32bfff>->rdf:rest" + "Less than 1 values on <urn:uuid:c98be63a-643d-4030-bd32-f4cd1f8e0c99>->rdf:rest" + "Less than 1 values on <urn:uuid:a228d0c0-1ae8-4bd3-9ad6-c833751f57c9>->rdf:first" + "Less than 1 values on <urn:uuid:83bed457-d0bc-43ba-ba3e-0223439d8023>->rdf:first" + "Less than 1 values on <urn:uuid:a228d0c0-1ae8-4bd3-9ad6-c833751f57c9>->rdf:rest" + "Less than 1 values on <urn:uuid:83bed457-d0bc-43ba-ba3e-0223439d8023>->rdf:rest" + "Less than 1 values on <urn:uuid:c3a7820c-7131-4b88-aef3-b81598dd598a>->rdf:first" + "Less than 1 values on <urn:uuid:b200d898-2d15-45b1-9577-aa029ef7bc02>->rdf:first" + "Less than 1 values on <urn:uuid:c3a7820c-7131-4b88-aef3-b81598dd598a>->rdf:rest" + "Less than 1 values on <urn:uuid:b200d898-2d15-45b1-9577-aa029ef7bc02>->rdf:rest" + "Less than 1 values on <urn:uuid:37520bb1-e228-4b2d-af87-70a124f9f509>->rdf:first" + "Less than 1 values on <urn:uuid:17af2da2-0d6e-4305-9f20-af582f28e69f>->rdf:first" + "Less than 1 values on <urn:uuid:37520bb1-e228-4b2d-af87-70a124f9f509>->rdf:rest" + "Less than 1 values on <urn:uuid:17af2da2-0d6e-4305-9f20-af582f28e69f>->rdf:rest" + "Less than 1 values on <urn:uuid:0f1dc7cb-c623-43c5-9275-41f34cdf1a46>->rdf:first" + "Less than 1 values on <urn:uuid:f2a3b2c8-9347-40df-86fa-ef9449b5fdfd>->rdf:first" + "Less than 1 values on <urn:uuid:0f1dc7cb-c623-43c5-9275-41f34cdf1a46>->rdf:rest" + "Less than 1 values on <urn:uuid:f2a3b2c8-9347-40df-86fa-ef9449b5fdfd>->rdf:rest" + "Less than 1 values on <urn:uuid:f8779597-3a2c-4f26-9a2f-2e5bffac343f>->rdf:first" + "Less than 1 values on <urn:uuid:7c223c6a-8190-4c5a-8877-87edeac8606d>->rdf:first" + "Less than 1 values on <urn:uuid:f8779597-3a2c-4f26-9a2f-2e5bffac343f>->rdf:rest" + "Less than 1 values on <urn:uuid:7c223c6a-8190-4c5a-8877-87edeac8606d>->rdf:rest" + "Less than 1 values on <urn:uuid:2510ad4a-bac1-4958-b6f8-9bd261738531>->rdf:first" + "Less than 1 values on <urn:uuid:ed54ec4b-a1d9-47a9-a225-41ffbdb02c9b>->rdf:first" + "Less than 1 values on <urn:uuid:2510ad4a-bac1-4958-b6f8-9bd261738531>->rdf:rest" + "Less than 1 values on <urn:uuid:ed54ec4b-a1d9-47a9-a225-41ffbdb02c9b>->rdf:rest" + "Less than 1 values on <urn:uuid:2a5640a1-46ba-4595-8b77-1a91007a2420>->rdf:first" + "Less than 1 values on <urn:uuid:aa57f57d-11d0-4248-ad8c-36b554498708>->rdf:first" + "Less than 1 values on <urn:uuid:2a5640a1-46ba-4595-8b77-1a91007a2420>->rdf:rest" + "Less than 1 values on <urn:uuid:aa57f57d-11d0-4248-ad8c-36b554498708>->rdf:rest" + "Less than 1 values on <urn:uuid:12bc0dcb-a27b-4d38-9942-35dd66a91a57>->rdf:first" + "Less than 1 values on <urn:uuid:e0a01914-78fa-4af1-936d-9969b3248333>->rdf:first" + "Less than 1 values on <urn:uuid:12bc0dcb-a27b-4d38-9942-35dd66a91a57>->rdf:rest" + "Less than 1 values on <urn:uuid:e0a01914-78fa-4af1-936d-9969b3248333>->rdf:rest" + "Less than 1 values on <urn:uuid:51db01c1-81f0-4b60-8391-30af29b7f815>->rdf:first" + "Less than 1 values on <urn:uuid:cbf798d8-4c19-412a-8507-8b40c9f8483f>->rdf:first" + "Less than 1 values on <urn:uuid:51db01c1-81f0-4b60-8391-30af29b7f815>->rdf:rest" + "Less than 1 values on <urn:uuid:cbf798d8-4c19-412a-8507-8b40c9f8483f>->rdf:rest" + "Less than 1 values on <urn:uuid:796dbb29-e79f-495c-8ba3-2c91884e0b22>->rdf:first" + "Less than 1 values on <urn:uuid:ce99b4c5-8f0d-435e-b6de-0e01f16263d9>->rdf:first" + "Less than 1 values on <urn:uuid:796dbb29-e79f-495c-8ba3-2c91884e0b22>->rdf:rest" + "Less than 1 values on <urn:uuid:ce99b4c5-8f0d-435e-b6de-0e01f16263d9>->rdf:rest" + "Less than 1 values on <urn:uuid:5adca922-de27-4ca9-a2a6-55f0ba9635c8>->rdf:first" + "Less than 1 values on <urn:uuid:787113f2-55df-462e-84fa-cb658c50d8fb>->rdf:first" + "Less than 1 values on <urn:uuid:5adca922-de27-4ca9-a2a6-55f0ba9635c8>->rdf:rest" + "Less than 1 values on <urn:uuid:787113f2-55df-462e-84fa-cb658c50d8fb>->rdf:rest" + "Less than 1 values on <urn:uuid:43831461-fe4f-4abf-a8e3-e74573f9949f>->rdf:first" + "Less than 1 values on <urn:uuid:3356fcd2-aa25-453d-8614-aeade91b1808>->rdf:first" + "Less than 1 values on <urn:uuid:43831461-fe4f-4abf-a8e3-e74573f9949f>->rdf:rest" + "Less than 1 values on <urn:uuid:3356fcd2-aa25-453d-8614-aeade91b1808>->rdf:rest" + "Less than 1 values on <urn:uuid:7791ed09-f751-4452-b10f-fad443cee896>->rdf:first" + "Less than 1 values on <urn:uuid:dc34a600-547c-4000-a19d-88bb4eb1d860>->rdf:first" + "Less than 1 values on <urn:uuid:7791ed09-f751-4452-b10f-fad443cee896>->rdf:rest" + "Less than 1 values on <urn:uuid:dc34a600-547c-4000-a19d-88bb4eb1d860>->rdf:rest" + "Less than 1 values on <urn:uuid:cf647d6f-bea3-4d45-823c-fae5b63dd008>->rdf:first" + "Less than 1 values on <urn:uuid:b6de3f00-5094-4979-b409-aa474e26e055>->rdf:first" + "Less than 1 values on <urn:uuid:cf647d6f-bea3-4d45-823c-fae5b63dd008>->rdf:rest" + "Less than 1 values on <urn:uuid:b6de3f00-5094-4979-b409-aa474e26e055>->rdf:rest" + "Less than 1 values on <urn:uuid:5eef2704-2230-4e7d-a463-eba0383ad4d3>->rdf:first" + "Less than 1 values on <urn:uuid:33cfa5e3-b633-481a-92ba-f113cd957a57>->rdf:first" + "Less than 1 values on <urn:uuid:5eef2704-2230-4e7d-a463-eba0383ad4d3>->rdf:rest" + "Less than 1 values on <urn:uuid:33cfa5e3-b633-481a-92ba-f113cd957a57>->rdf:rest" + "Less than 1 values on <urn:uuid:220e4eac-99e4-45b0-a96c-e5b0583d36be>->rdf:first" + "Less than 1 values on <urn:uuid:a841f80e-e4e3-4e70-b631-fb8188250058>->rdf:first" + "Less than 1 values on <urn:uuid:220e4eac-99e4-45b0-a96c-e5b0583d36be>->rdf:rest" + "Less than 1 values on <urn:uuid:a841f80e-e4e3-4e70-b631-fb8188250058>->rdf:rest" + "Less than 1 values on <urn:uuid:682412e3-ed3a-4939-a34f-32dd660424a6>->rdf:first" + "Less than 1 values on <urn:uuid:fdf6c6bd-e646-4c17-b9e7-062d2dce954b>->rdf:first" + "Less than 1 values on <urn:uuid:682412e3-ed3a-4939-a34f-32dd660424a6>->rdf:rest" + "Less than 1 values on <urn:uuid:fdf6c6bd-e646-4c17-b9e7-062d2dce954b>->rdf:rest" + "Less than 1 values on <urn:uuid:58569b9a-3db1-4bf9-884a-136db633ab9e>->rdf:first" + "Less than 1 values on <urn:uuid:a8dbdf25-82ce-4169-a191-f206d3a3f6d2>->rdf:first" + "Less than 1 values on <urn:uuid:58569b9a-3db1-4bf9-884a-136db633ab9e>->rdf:rest" + "Less than 1 values on <urn:uuid:a8dbdf25-82ce-4169-a191-f206d3a3f6d2>->rdf:rest" + "Less than 1 values on <urn:uuid:d2622e26-c235-4154-802f-1cc43cce0e9c>->rdf:first" + "Less than 1 values on <urn:uuid:afdd3398-8867-49c8-adb9-8c58591d38da>->rdf:first" + "Less than 1 values on <urn:uuid:d2622e26-c235-4154-802f-1cc43cce0e9c>->rdf:rest" + "Less than 1 values on <urn:uuid:afdd3398-8867-49c8-adb9-8c58591d38da>->rdf:rest" + "Less than 1 values on <urn:uuid:847f28b3-0529-4cf7-8c4e-ec4128c1d01d>->rdf:first" + "Less than 1 values on <urn:uuid:487e135e-b283-4173-9c03-c734da041b90>->rdf:first" + "Less than 1 values on <urn:uuid:847f28b3-0529-4cf7-8c4e-ec4128c1d01d>->rdf:rest" + "Less than 1 values on <urn:uuid:487e135e-b283-4173-9c03-c734da041b90>->rdf:rest" + "Less than 1 values on <urn:uuid:6c55ca78-ef0b-40c2-b045-4359531a9aeb>->rdf:first" + "Less than 1 values on <urn:uuid:f557b6de-e0df-496e-837f-0edeae557100>->rdf:first" + "Less than 1 values on <urn:uuid:6c55ca78-ef0b-40c2-b045-4359531a9aeb>->rdf:rest" + "Less than 1 values on <urn:uuid:f557b6de-e0df-496e-837f-0edeae557100>->rdf:rest" + "Less than 1 values on <urn:uuid:2be5be5e-f823-4637-b957-8a9ed49392f6>->rdf:first" + "Less than 1 values on <urn:uuid:6a26e7eb-02a9-4ab5-a42a-3bb0798d7840>->rdf:first" + "Less than 1 values on <urn:uuid:2be5be5e-f823-4637-b957-8a9ed49392f6>->rdf:rest" + "Less than 1 values on <urn:uuid:6a26e7eb-02a9-4ab5-a42a-3bb0798d7840>->rdf:rest" + "Less than 1 values on <urn:uuid:00637563-7e3b-405b-a3b7-b6be21c48433>->rdf:first" + "Less than 1 values on <urn:uuid:22e36e1b-f376-4454-a21f-69b1320a468b>->rdf:first" + "Less than 1 values on <urn:uuid:00637563-7e3b-405b-a3b7-b6be21c48433>->rdf:rest" + "Less than 1 values on <urn:uuid:22e36e1b-f376-4454-a21f-69b1320a468b>->rdf:rest" + "Less than 1 values on <urn:uuid:0a8a0e76-128b-4856-8606-3750573717cc>->rdf:first" + "Less than 1 values on <urn:uuid:29faea6e-0504-42b0-9751-2a2d87667ced>->rdf:first" + "Less than 1 values on <urn:uuid:0a8a0e76-128b-4856-8606-3750573717cc>->rdf:rest" + "Less than 1 values on <urn:uuid:29faea6e-0504-42b0-9751-2a2d87667ced>->rdf:rest" + "Less than 1 values on <urn:uuid:b30da122-a3c2-427a-98d1-54c7a6d3e7e3>->rdf:first" + "Less than 1 values on <urn:uuid:735aa44d-88b1-4bff-9e76-ef0d12ad3bb2>->rdf:first" + "Less than 1 values on <urn:uuid:b30da122-a3c2-427a-98d1-54c7a6d3e7e3>->rdf:rest" + "Less than 1 values on <urn:uuid:735aa44d-88b1-4bff-9e76-ef0d12ad3bb2>->rdf:rest" + "Less than 1 values on <urn:uuid:aa62a8c6-b42e-4776-abb9-eaf7b9b32630>->rdf:first" + "Less than 1 values on <urn:uuid:851265bd-c336-49b1-80de-07ddd58cbf0e>->rdf:first" + "Less than 1 values on <urn:uuid:aa62a8c6-b42e-4776-abb9-eaf7b9b32630>->rdf:rest" + "Less than 1 values on <urn:uuid:851265bd-c336-49b1-80de-07ddd58cbf0e>->rdf:rest" + "Less than 1 values on <urn:uuid:26497974-3474-443b-bf50-0ef678821bbf>->rdf:first" + "Less than 1 values on <urn:uuid:850c4b5d-3aa2-47b7-9432-206dae6ba724>->rdf:first" + "Less than 1 values on <urn:uuid:26497974-3474-443b-bf50-0ef678821bbf>->rdf:rest" + "Less than 1 values on <urn:uuid:850c4b5d-3aa2-47b7-9432-206dae6ba724>->rdf:rest" + "Less than 1 values on <urn:uuid:77f83627-128e-4a96-84f7-ff2d0073161c>->rdf:first" + "Less than 1 values on <urn:uuid:c3d68483-7988-44af-82c9-82771a7401fb>->rdf:first" + "Less than 1 values on <urn:uuid:77f83627-128e-4a96-84f7-ff2d0073161c>->rdf:rest" + "Less than 1 values on <urn:uuid:c3d68483-7988-44af-82c9-82771a7401fb>->rdf:rest" + "Less than 1 values on <urn:uuid:e33ccd56-6f79-425d-acd7-cf76007dbca7>->rdf:first" + "Less than 1 values on <urn:uuid:fee20948-6492-411c-9539-2d55581b7e56>->rdf:first" + "Less than 1 values on <urn:uuid:e33ccd56-6f79-425d-acd7-cf76007dbca7>->rdf:rest" + "Less than 1 values on <urn:uuid:fee20948-6492-411c-9539-2d55581b7e56>->rdf:rest" + "Less than 1 values on <urn:uuid:c2fc04e3-52fe-43ac-b0ed-5a40818ab3e6>->rdf:first" + "Less than 1 values on <urn:uuid:8aae4288-f074-4382-ada4-c113b96476f9>->rdf:first" + "Less than 1 values on <urn:uuid:c2fc04e3-52fe-43ac-b0ed-5a40818ab3e6>->rdf:rest" + "Less than 1 values on <urn:uuid:8aae4288-f074-4382-ada4-c113b96476f9>->rdf:rest" + "Less than 1 values on <urn:uuid:3c0807b9-65fb-43df-a211-2b2d2d6f4e37>->rdf:first" + "Less than 1 values on <urn:uuid:7403d382-c5b2-427c-b812-929ecae8debc>->rdf:first" + "Less than 1 values on <urn:uuid:3c0807b9-65fb-43df-a211-2b2d2d6f4e37>->rdf:rest" + "Less than 1 values on <urn:uuid:7403d382-c5b2-427c-b812-929ecae8debc>->rdf:rest" + "Less than 1 values on <urn:uuid:b4032ba4-2cdb-41e7-bdd2-bfcb10f35578>->rdf:first" + "Less than 1 values on <urn:uuid:d5d9525f-2594-4d84-ae2f-60e8b1c79dd7>->rdf:first" + "Less than 1 values on <urn:uuid:b4032ba4-2cdb-41e7-bdd2-bfcb10f35578>->rdf:rest" + "Less than 1 values on <urn:uuid:d5d9525f-2594-4d84-ae2f-60e8b1c79dd7>->rdf:rest" + "Less than 1 values on <urn:uuid:a68891ad-9127-4c7d-b2b6-9bda152a4d79>->rdf:first" + "Less than 1 values on <urn:uuid:a74e77a9-0621-44df-bbb1-216ea0608b5f>->rdf:first" + "Less than 1 values on <urn:uuid:a68891ad-9127-4c7d-b2b6-9bda152a4d79>->rdf:rest" + "Less than 1 values on <urn:uuid:a74e77a9-0621-44df-bbb1-216ea0608b5f>->rdf:rest" + "Less than 1 values on <urn:uuid:86aa8499-9037-417f-8715-75222b9ebe30>->rdf:first" + "Less than 1 values on <urn:uuid:b2758ead-13a0-41c4-add8-252524e9f8a0>->rdf:first" + "Less than 1 values on <urn:uuid:86aa8499-9037-417f-8715-75222b9ebe30>->rdf:rest" + "Less than 1 values on <urn:uuid:b2758ead-13a0-41c4-add8-252524e9f8a0>->rdf:rest" + "Less than 1 values on <urn:uuid:fde8c379-f0c5-4bb7-97ef-1d700c7bb7ba>->rdf:first" + "Less than 1 values on <urn:uuid:9183147a-f8dc-4dea-b67a-82e74267c474>->rdf:first" + "Less than 1 values on <urn:uuid:fde8c379-f0c5-4bb7-97ef-1d700c7bb7ba>->rdf:rest" + "Less than 1 values on <urn:uuid:9183147a-f8dc-4dea-b67a-82e74267c474>->rdf:rest" + "Less than 1 values on <urn:uuid:776c51ed-bcea-48ac-858c-da60e55aa4e0>->rdf:first" + "Less than 1 values on <urn:uuid:fa5f1424-9d9a-43d4-8d0c-0be2be49d3c6>->rdf:first" + "Less than 1 values on <urn:uuid:776c51ed-bcea-48ac-858c-da60e55aa4e0>->rdf:rest" + "Less than 1 values on <urn:uuid:fa5f1424-9d9a-43d4-8d0c-0be2be49d3c6>->rdf:rest" + "Less than 1 values on <urn:uuid:ac584ec9-5fcd-492a-9678-b994b3b98bfe>->rdf:first" + "Less than 1 values on <urn:uuid:8e18aea4-4892-4e4c-a460-9db6fe062888>->rdf:first" + "Less than 1 values on <urn:uuid:ac584ec9-5fcd-492a-9678-b994b3b98bfe>->rdf:rest" + "Less than 1 values on <urn:uuid:8e18aea4-4892-4e4c-a460-9db6fe062888>->rdf:rest" + "Less than 1 values on <urn:uuid:53b4acb6-b122-4344-9c93-631c71e7a27e>->rdf:first" + "Less than 1 values on <urn:uuid:806a4725-31ab-461e-b17d-692abf48bcce>->rdf:first" + "Less than 1 values on <urn:uuid:53b4acb6-b122-4344-9c93-631c71e7a27e>->rdf:rest" + "Less than 1 values on <urn:uuid:806a4725-31ab-461e-b17d-692abf48bcce>->rdf:rest" + "Less than 1 values on <urn:uuid:434018fe-bf8d-4452-b84f-2462d08a6226>->rdf:first" + "Less than 1 values on <urn:uuid:eb64dfcf-dda3-4367-a50d-3ca9280cbb7c>->rdf:first" + "Less than 1 values on <urn:uuid:434018fe-bf8d-4452-b84f-2462d08a6226>->rdf:rest" + "Less than 1 values on <urn:uuid:eb64dfcf-dda3-4367-a50d-3ca9280cbb7c>->rdf:rest" + "Less than 1 values on <urn:uuid:6dc086d4-fcdc-4f5f-895f-82a69223d526>->rdf:first" + "Less than 1 values on <urn:uuid:c7ea6260-d8c6-4219-ab0e-5a5c988b7e08>->rdf:first" + "Less than 1 values on <urn:uuid:6dc086d4-fcdc-4f5f-895f-82a69223d526>->rdf:rest" + "Less than 1 values on <urn:uuid:c7ea6260-d8c6-4219-ab0e-5a5c988b7e08>->rdf:rest" + "Less than 1 values on <urn:uuid:4121c33b-3a09-4cdc-81cb-b54487f3cc50>->rdf:first" + "Less than 1 values on <urn:uuid:5bd2c802-97d3-4cb7-8e4e-85c713b64330>->rdf:first" + "Less than 1 values on <urn:uuid:4121c33b-3a09-4cdc-81cb-b54487f3cc50>->rdf:rest" + "Less than 1 values on <urn:uuid:5bd2c802-97d3-4cb7-8e4e-85c713b64330>->rdf:rest" + "Less than 1 values on <urn:uuid:9a22c068-6c47-475e-910f-3e4a03d71663>->rdf:first" + "Less than 1 values on <urn:uuid:bfe93937-9467-4148-b6a7-04660b15e151>->rdf:first" + "Less than 1 values on <urn:uuid:9a22c068-6c47-475e-910f-3e4a03d71663>->rdf:rest" + "Less than 1 values on <urn:uuid:bfe93937-9467-4148-b6a7-04660b15e151>->rdf:rest" + "Less than 1 values on <urn:uuid:e1b7390f-b3ee-4a62-9b84-958cd7205503>->rdf:first" + "Less than 1 values on <urn:uuid:a0c4e370-8eb7-4533-960c-18edc1347606>->rdf:first" + "Less than 1 values on <urn:uuid:e1b7390f-b3ee-4a62-9b84-958cd7205503>->rdf:rest" + "Less than 1 values on <urn:uuid:a0c4e370-8eb7-4533-960c-18edc1347606>->rdf:rest" + "Less than 1 values on <urn:uuid:46dac938-22a8-4948-8e5f-32f9b3bb6794>->rdf:first" + "Less than 1 values on <urn:uuid:27f1e504-7d9e-44a6-b11a-ebf5b5fe1e2d>->rdf:first" + "Less than 1 values on <urn:uuid:46dac938-22a8-4948-8e5f-32f9b3bb6794>->rdf:rest" + "Less than 1 values on <urn:uuid:27f1e504-7d9e-44a6-b11a-ebf5b5fe1e2d>->rdf:rest" + "Less than 1 values on <urn:uuid:b074c5d1-ec4b-49b6-8404-3454c20c5fee>->rdf:first" + "Less than 1 values on <urn:uuid:b4ba21e3-c660-4d48-b2ad-8a84b2e49eb7>->rdf:first" + "Less than 1 values on <urn:uuid:93760dc7-3009-45c0-ac6a-093b6ed9ae31>->rdf:first" + "Less than 1 values on <urn:uuid:bb565bc1-5b00-4df3-8ca6-9ce8e9884fb7>->rdf:first" + "Less than 1 values on <urn:uuid:b70d3865-fc6e-49e7-9b2c-6850843d5a90>->rdf:first" + "Less than 1 values on <urn:uuid:91eb91b7-3979-4cd9-b5aa-724ebf454baf>->rdf:first" + "Less than 1 values on <urn:uuid:3baee5f7-6433-4381-9106-4af816a512fd>->rdf:first" + "Less than 1 values on <urn:uuid:f66f7a5c-58fd-4fb9-ac2a-847f7dc48a55>->rdf:first" + "Less than 1 values on <urn:uuid:3ff4714c-8c80-4f72-8ab5-72013400fda4>->rdf:first" + "Less than 1 values on <urn:uuid:44ae9166-531c-4415-a62f-655a6cea9d01>->rdf:first" + "Less than 1 values on <urn:uuid:20a309ef-154e-4a93-82df-a7d1c633b8e7>->rdf:first" + "Less than 1 values on <urn:uuid:e9e4a6cc-4c5c-4a23-8181-009a02c7aa7d>->rdf:first" + "Less than 1 values on <urn:uuid:5b437f68-c233-4340-9d68-bd8f90938c28>->rdf:first" + "Less than 1 values on <urn:uuid:de591672-9b17-4917-862f-03e7bcbb43a4>->rdf:first" + "Less than 1 values on <urn:uuid:5dbda234-1c7b-46fd-bdcd-9f56591a98ab>->rdf:first" + "Less than 1 values on <urn:uuid:2df3010b-c218-4522-aa01-95b27101dfbb>->rdf:first" + "Less than 1 values on <urn:uuid:37993806-e7c3-48ab-b31b-db56c93982b8>->rdf:first" + "Less than 1 values on <urn:uuid:d611d6ce-52a0-4ea0-89b9-96bef60b5cd8>->rdf:first" + "Less than 1 values on <urn:uuid:f8ecc917-b0a1-49de-b763-b2fa1084454c>->rdf:first" + "Less than 1 values on <urn:uuid:b45f9ed9-383e-4580-aa46-33bbdcb49eaf>->rdf:first" + "Less than 1 values on <urn:uuid:fb999066-2b8c-4be0-8e08-7080709b1ef9>->rdf:first" + "Less than 1 values on <urn:uuid:f40cc880-e1ff-4401-8d48-087cf5bb1ba6>->rdf:first" + "Less than 1 values on <urn:uuid:f0f5ad97-b87d-4279-a867-866578fe19f0>->rdf:first" + "Less than 1 values on <urn:uuid:b1320422-f589-44e6-9a7f-d4e740cf680f>->rdf:first" + "Less than 1 values on <urn:uuid:70055daa-2732-4649-b94d-dd6099404c1b>->rdf:first" + "Less than 1 values on <urn:uuid:9357eff0-74ad-4ef2-b7cd-b711773f361b>->rdf:first" + "Less than 1 values on <urn:uuid:14031796-fb1d-4dbe-b0ef-1a8f43c9783c>->rdf:first" + "Less than 1 values on <urn:uuid:7edae164-7a1d-4e39-a6ff-5496ebd833cd>->rdf:first" + "Less than 1 values on <urn:uuid:c7b3cea6-c00e-461a-b5f9-c09a9ab28b32>->rdf:first" + "Less than 1 values on <urn:uuid:9d1c2e80-4ff1-456c-a176-efd8a2ab94e5>->rdf:first" + "Less than 1 values on <urn:uuid:605cff08-6f85-47c4-a3fc-e4ccfdf4272b>->rdf:first" + "Less than 1 values on <urn:uuid:40fa925a-712e-4f2a-a737-ab9fbcf3319a>->rdf:first" + "Less than 1 values on <urn:uuid:b8c7fbfe-4b16-4dea-b08c-1268cc7e1eb1>->rdf:first" + "Less than 1 values on <urn:uuid:e24d42a3-23dc-4f6d-930c-b2f95fec0ad9>->rdf:first" + "Less than 1 values on <urn:uuid:652fdfd1-0c51-4bd5-a795-37770d4d9ac1>->rdf:first" + "Less than 1 values on <urn:uuid:87f8a293-6222-4d6f-9c35-bb996684d814>->rdf:first" + "Less than 1 values on <urn:uuid:fdd857e3-4be4-44fb-8fd1-8b7ac89209e3>->rdf:first" + "Less than 1 values on <urn:uuid:f3228127-06d6-4a78-bd6d-a6aefd50045d>->rdf:first" + "Less than 1 values on <urn:uuid:df2456bb-3a47-4c13-9a42-443c163a861b>->rdf:first" + "Less than 1 values on <urn:uuid:5609f832-97cf-4932-9120-7a5d698e8b61>->rdf:first" + "Less than 1 values on <urn:uuid:a7622a4e-402c-4c9b-90a7-f48c07287ea0>->rdf:first" + "Less than 1 values on <urn:uuid:eb39968c-ad7f-4cc1-8587-5b586fb9f1da>->rdf:first" + "Less than 1 values on <urn:uuid:b50718c6-2b45-4e05-9f0e-35352168177e>->rdf:first" + "Less than 1 values on <urn:uuid:e595520b-dd39-4c39-983f-bc428c8ab6ab>->rdf:first" + "Less than 1 values on <urn:uuid:29120bf0-065f-4622-b514-2b911a431c20>->rdf:first" + "Less than 1 values on <urn:uuid:20a8ed90-e5f2-47a9-8420-bc3365ef15e3>->rdf:first" + "Less than 1 values on <urn:uuid:69cc4707-3662-4ee7-a597-37ce601435e2>->rdf:first" + "Less than 1 values on <urn:uuid:8b4fa82c-c1ef-4115-b314-a1e40eaed545>->rdf:first" + "Less than 1 values on <urn:uuid:0c421a36-31a8-4cc6-9387-655cbece11d9>->rdf:first" + "Less than 1 values on <urn:uuid:e4735358-f475-492c-b080-9b9b369fbd38>->rdf:first" + "Less than 1 values on <urn:uuid:f1e9e740-386d-41df-b308-f55f64cba6dc>->rdf:first" + "Less than 1 values on <urn:uuid:c7593329-2fd1-4321-944a-c22938751a32>->rdf:first" + "Less than 1 values on <urn:uuid:025579ca-9595-47c6-ae79-9d31d26f72ad>->rdf:first" + "Less than 1 values on <urn:uuid:e0b803b3-e897-4aad-843d-ef986e32dc64>->rdf:first" + "Less than 1 values on <urn:uuid:7fa67880-ab1d-437f-9cf0-5983985cde80>->rdf:first" + "Less than 1 values on <urn:uuid:636fd4c9-f929-4d9f-8cb9-9aa7c4dd0c23>->rdf:first" + "Less than 1 values on <urn:uuid:6dc5739c-5b2f-4d80-8336-3af8987cf193>->rdf:first" + "Less than 1 values on <urn:uuid:2581ca84-38bf-4716-a954-6ad2f779a1c6>->rdf:first" + "Less than 1 values on <urn:uuid:7e2c2746-5afb-444f-a09f-73af2b79e702>->rdf:first" + "Less than 1 values on <urn:uuid:e4bbfc36-01eb-438d-82d5-764eaf6f4b38>->rdf:first" + "Less than 1 values on <urn:uuid:1eba4859-707e-44c6-84ab-615d120c7418>->rdf:first" + "Less than 1 values on <urn:uuid:d0c698e7-911f-4f4b-bc87-286686632871>->rdf:first" + "Less than 1 values on <urn:uuid:df0a77f7-1d54-484a-afaf-4826ad4fcba1>->rdf:first" + "Less than 1 values on <urn:uuid:925027e7-3d8f-4b79-9558-e7ec0087c87f>->rdf:first" + "Less than 1 values on <urn:uuid:75f2c124-8774-4109-a764-98a1cc489c0d>->rdf:first" + "Less than 1 values on <urn:uuid:fe175296-5b32-4174-ad5b-9227a44c3615>->rdf:first" + "Less than 1 values on <urn:uuid:219f1191-9d15-4061-9007-68e0be24b6b1>->rdf:first" + "Less than 1 values on <urn:uuid:99489667-c4e5-405e-a108-ecdd3413e89b>->rdf:first" + "Less than 1 values on <urn:uuid:7be61257-458a-4fb6-b0f2-b52d3f577c83>->rdf:first" + "Less than 1 values on <urn:uuid:64e4b11b-2c26-46a9-88db-347b386c1999>->rdf:first" + "Less than 1 values on <urn:uuid:1f33abb2-fdb2-4529-8eec-3f697c2f61db>->rdf:first" + "Less than 1 values on <urn:uuid:b2f555d9-9210-44c1-81fe-edc8991ffd56>->rdf:first" + "Less than 1 values on <urn:uuid:0eb27dd6-ebfd-41e1-bee1-ccf4f9567a61>->rdf:first" + "Less than 1 values on <urn:uuid:835d8bc5-afbc-4329-9c8e-8b6dafd593b5>->rdf:first" + "Less than 1 values on <urn:uuid:9ef3e970-701b-4f7e-a7cb-c6aa5a2efaef>->rdf:first" + "Less than 1 values on <urn:uuid:f2c2a215-4758-4b95-8a72-d780c955340a>->rdf:first" + "Less than 1 values on <urn:uuid:e7dfca32-6777-4766-99be-5bd5a84f96f1>->rdf:first" + "Less than 1 values on <urn:uuid:068de183-3d3b-4f38-9769-1007f978524e>->rdf:first" + "Less than 1 values on <urn:uuid:a48b06b7-de3b-4fa9-93c6-2bdc856b1391>->rdf:first" + "Less than 1 values on <urn:uuid:59b07fb2-5acc-4f4b-83a7-36569246fde9>->rdf:first" + "Less than 1 values on <urn:uuid:793cd305-1103-40ea-9e31-a10ab143d8c1>->rdf:first" + "Less than 1 values on <urn:uuid:cd32f3a4-24ee-4820-a5e4-da3731568953>->rdf:first" + "Less than 1 values on <urn:uuid:8c84d6f9-c83c-49d9-b988-e571c6493e21>->rdf:first" + "Less than 1 values on <urn:uuid:3d63f1c2-83c0-4baa-affe-cb056970291b>->rdf:first" + "Less than 1 values on <urn:uuid:d9453fa8-8c91-492d-ae9b-2d008d6670a2>->rdf:first" + "Less than 1 values on <urn:uuid:88c0a344-a509-4140-a039-691fe86311d1>->rdf:first" + "Less than 1 values on <urn:uuid:42e65efc-e205-490a-ba22-f7e5daa11eb2>->rdf:first" + "Less than 1 values on <urn:uuid:86330f57-8d3b-4305-8b28-7757bf0913a7>->rdf:first" + "Less than 1 values on <urn:uuid:20497829-b46a-4328-a651-b38428b12192>->rdf:first" + "Less than 1 values on <urn:uuid:f2284c0e-d8cc-470b-8d66-cc186b19533f>->rdf:first" + "Less than 1 values on <urn:uuid:fcb349da-54b9-4d93-b2f7-b8f9d0ec2d10>->rdf:first" + "Less than 1 values on <urn:uuid:f9e0ce4a-7246-47ae-b251-b620a276b3ad>->rdf:first" + "Less than 1 values on <urn:uuid:d9ee2558-651c-478e-8b36-b554c988bee6>->rdf:first" + "Less than 1 values on <urn:uuid:d56b1ab6-1061-4698-a7b1-6d1fb928b712>->rdf:first" + "Less than 1 values on <urn:uuid:f3d10c6b-c3c9-4b32-b3ed-1eb40ae2004e>->rdf:first" + "Less than 1 values on <urn:uuid:662d1f4f-bf9d-4a80-ae6b-c3eb2584c344>->rdf:first" + "Less than 1 values on <urn:uuid:212e9f84-4485-4fbd-a63a-f22ae5d65c45>->rdf:first" + "Less than 1 values on <urn:uuid:29df4b6d-1b30-4619-9736-9910241d9c0c>->rdf:first" + "Less than 1 values on <urn:uuid:701a1f06-f867-4edb-a3b9-d471b0b8265c>->rdf:first" + "Less than 1 values on <urn:uuid:5cdf20be-8fad-4c68-9240-ad7c30283180>->rdf:first" + "Less than 1 values on <urn:uuid:d5f55ddb-27ae-479e-a376-b8fe2e38e1ed>->rdf:first" + "Less than 1 values on <urn:uuid:f6493d80-8cc2-4d9f-a692-f5bf273411ee>->rdf:first" + "Less than 1 values on <urn:uuid:a79cbb6a-c51d-46c3-9abd-0f58b7d96220>->rdf:first" + "Less than 1 values on <urn:uuid:99f1ec97-f070-4860-bff3-f23fa5f55946>->rdf:first" + "Less than 1 values on <urn:uuid:ef4fdae7-207b-45ec-a4db-b6fbf69e809f>->rdf:first" + "Less than 1 values on <urn:uuid:fc60793d-9d4c-4a96-b432-2467049085aa>->rdf:first" + "Less than 1 values on <urn:uuid:e7d20235-7437-44b0-a4c8-0ff4215064c0>->rdf:first" + "Less than 1 values on <urn:uuid:b8bf92b6-748c-4178-b192-5b2b3c6db4a0>->rdf:first" + "Less than 1 values on <urn:uuid:38413bf0-11f3-4877-914a-96ccf6c59aab>->rdf:first" + "Less than 1 values on <urn:uuid:3012fdaf-534e-49af-9708-9a7a48c66e26>->rdf:first" + "Less than 1 values on <urn:uuid:efd32427-0878-4da6-840b-2cd88b36c229>->rdf:first" + "Less than 1 values on <urn:uuid:c8b4a8bf-e9a5-43fe-863c-99a45736a741>->rdf:first" + "Less than 1 values on <urn:uuid:e0091d42-42f2-4a35-b90c-0ac144abd292>->rdf:first" + "Less than 1 values on <urn:uuid:330b8ea5-f382-457b-bfbf-47e5784ac046>->rdf:first" + "Less than 1 values on <urn:uuid:dfc9b867-fc0d-41d4-898d-a68077cfd165>->rdf:first" + "Less than 1 values on <urn:uuid:fd5037f5-3660-4382-b5c5-c29af7d01e58>->rdf:first" + "Less than 1 values on <urn:uuid:2c4e3415-4958-46a7-b439-6a89d8d20f25>->rdf:first" + "Less than 1 values on <urn:uuid:6154c58e-869f-454b-876b-d400bfa0770e>->rdf:first" + "Less than 1 values on <urn:uuid:4d8d327a-4d3c-4b09-856b-39b67261bec6>->rdf:first" + "Less than 1 values on <urn:uuid:bc44fecb-3934-4fff-8ae3-6b04fb45f7f5>->rdf:first" + "Less than 1 values on <urn:uuid:659710f4-8ddb-47ed-a9c9-38cfbf5010f4>->rdf:first" + "Less than 1 values on <urn:uuid:653449a3-b32e-43ce-bad2-4ca7b8b43674>->rdf:first" + "Less than 1 values on <urn:uuid:bcb639ac-7236-4770-b4a3-6209d0e8bf55>->rdf:first" + "Less than 1 values on <urn:uuid:cc4e7745-6e96-4d7a-b1af-38499fdd6cad>->rdf:first" + "Less than 1 values on <urn:uuid:a2b733a3-89e8-4f81-a954-fefc0e29072e>->rdf:first" + "Less than 1 values on <urn:uuid:38f11df6-dbfc-415a-a7df-fc05d82c3061>->rdf:first" + "Less than 1 values on <urn:uuid:9a3c57e4-cfb8-4c6e-a476-d764a2600bb7>->rdf:first" + "Less than 1 values on <urn:uuid:a7eb3b30-484d-4089-84b5-2d32e9b304de>->rdf:first" + "Less than 1 values on <urn:uuid:63936891-0ef5-48eb-9d64-9bf5b2778502>->rdf:first" + "Less than 1 values on <urn:uuid:5f91aee4-9ac7-41ed-abdd-c11df12d361b>->rdf:first" + "Less than 1 values on <urn:uuid:da363350-32e5-4e5d-8295-56f8fcdd8ffd>->rdf:first" + "Less than 1 values on <urn:uuid:091b7cd1-3c5d-4872-ac1f-ea4013ecfe3a>->rdf:first" + "Less than 1 values on <urn:uuid:9d3d4dbb-46eb-4d0a-8ae6-a44c703e04fc>->rdf:first" + "Less than 1 values on <urn:uuid:93fe924e-d433-4680-993c-1dd6aadd8406>->rdf:first" + "Less than 1 values on <urn:uuid:8df48bc7-37a6-463e-8600-944f84ccb6be>->rdf:first" + "Less than 1 values on <urn:uuid:e27de4ad-8809-470a-864e-6956eab9067f>->rdf:first" + "Less than 1 values on <urn:uuid:4f2a4f2e-67a9-4b56-9e5d-3a7ec58ad9a5>->rdf:first" + "Less than 1 values on <urn:uuid:038e3c19-fd3f-4c7d-baaf-66cbf1395a80>->rdf:first" + "Less than 1 values on <urn:uuid:eb10643c-9448-493e-a898-5c30b281d81a>->rdf:first" + "Less than 1 values on <urn:uuid:b9f96351-34a1-425b-8b10-62bed2ea5f4e>->rdf:first" + "Less than 1 values on <urn:uuid:50d61890-18a5-492a-8b37-1eddf79c7f6f>->rdf:first" + "Less than 1 values on <urn:uuid:9ecc0a82-8017-4b1f-87e2-10f326f7fe03>->rdf:first" + "Less than 1 values on <urn:uuid:502793e8-9aa3-4c1b-8566-f3310fcf84cd>->rdf:first" + "Less than 1 values on <urn:uuid:74b7368c-77f1-48ef-9849-2d2cbf5fa012>->rdf:first" + "Less than 1 values on <urn:uuid:cc5dd610-24a4-42c5-94aa-010dffc0a302>->rdf:first" + "Less than 1 values on <urn:uuid:f9117877-e0a1-4ce2-87b9-b9ef6e33baa9>->rdf:first" + "Less than 1 values on <urn:uuid:d0c5b490-d975-479f-9eb8-65c24df82b7d>->rdf:first" + "Less than 1 values on <urn:uuid:3cb893f3-c716-4ac1-9ee0-78c63cffcd58>->rdf:first" + "Less than 1 values on <urn:uuid:c2e4c4d2-faa2-4cd8-b6d1-1e5e49fb36fb>->rdf:first" + "Less than 1 values on <urn:uuid:6ffe395c-28bb-4a5b-8b46-423970f03867>->rdf:first" + "Less than 1 values on <urn:uuid:a684702d-9579-4edd-9766-0b7ce904b8f0>->rdf:first" + "Less than 1 values on <urn:uuid:ec84c86e-89c5-4a84-9b3c-5f6ea87859c6>->rdf:first" + "Less than 1 values on <urn:uuid:9e95cad6-95bf-4497-a3bc-9a4d54576226>->rdf:first" + "Less than 1 values on <urn:uuid:524fb88e-3c3e-4296-8b14-9254caa38d43>->rdf:first" + "Less than 1 values on <urn:uuid:1f10b2d8-0fc8-4dd9-b0cf-c07e1080a7df>->rdf:first" + "Less than 1 values on <urn:uuid:cf644502-f44c-4306-9495-fca5c6310563>->rdf:first" + "Less than 1 values on <urn:uuid:ec78c7d3-66b7-4d54-9aac-2b198c1f02dc>->rdf:first" + "Less than 1 values on <urn:uuid:a8cca86c-e932-47a7-85fa-e7befcb3c6e0>->rdf:first" + "Less than 1 values on <urn:uuid:027b62aa-1ecc-475b-a5d0-fe358d8bd175>->rdf:first" + "Less than 1 values on <urn:uuid:5f6bab6e-bf48-44c3-84fe-ccbc610d7d5e>->rdf:first" + "Less than 1 values on <urn:uuid:8e7ca55b-5a1f-4444-9337-ee4f2f9025c7>->rdf:first" + "Less than 1 values on <urn:uuid:4040ebf0-21ae-4d2f-b0d0-c94bd10500b4>->rdf:first" + "Less than 1 values on <urn:uuid:8238c0e7-4e25-4f42-b293-66221cf2cadd>->rdf:first" + "Less than 1 values on <urn:uuid:36a81698-68dc-4276-930b-5faea86191a2>->rdf:first" + "Less than 1 values on <urn:uuid:9f77c162-b09e-4b3d-9c70-52e4f7fae8f4>->rdf:first" + "Less than 1 values on <urn:uuid:cc3ee7b5-34b1-4630-81e2-ac37b8274e9e>->rdf:first" + "Less than 1 values on <urn:uuid:26e133fc-cc58-44cd-8ff1-ee1ffbe5db36>->rdf:first" + "Less than 1 values on <urn:uuid:6bf766d8-9bc9-4d02-8e4f-7d27c52ae51c>->rdf:first" + "Less than 1 values on <urn:uuid:c4dd2395-c34e-4035-a94b-dc153fa88c47>->rdf:first" + "Less than 1 values on <urn:uuid:74dc97f4-1225-4650-bd8a-3f7068433378>->rdf:first" + "Less than 1 values on <urn:uuid:778cf6cb-3945-41d1-9d65-8476c2efce85>->rdf:first" + "Less than 1 values on <urn:uuid:957bfa67-4996-4fc9-95a9-636a4f2b743f>->rdf:first" + "Less than 1 values on <urn:uuid:ce990d0d-2cf8-4481-94e1-db9b2d863b11>->rdf:first" + "Less than 1 values on <urn:uuid:93780389-290c-4574-8814-7da01c1de167>->rdf:first" + "Less than 1 values on <urn:uuid:0ffa4d37-e577-45f8-b2f8-a52a1310e39f>->rdf:first" + "Less than 1 values on <urn:uuid:6cd96404-8106-43fb-a03c-c9afe481afef>->rdf:first" + "Less than 1 values on <urn:uuid:eaa436c6-0904-452a-b0e1-41bc185a0a71>->rdf:first" + "Less than 1 values on <urn:uuid:fc689a79-666b-4dfd-9c32-1f0eca9fd2db>->rdf:first" + "Less than 1 values on <urn:uuid:8174c09d-2d7d-42df-99ce-d3a1fccd60a4>->rdf:first" + "Less than 1 values on <urn:uuid:c562d65c-598f-4802-afec-1d4b9da76053>->rdf:first" + "Less than 1 values on <urn:uuid:f2f109b4-d9ac-4e41-9500-1303e5a942bb>->rdf:first" + "Less than 1 values on <urn:uuid:cdc19240-6380-423e-a367-5dc1fa7d8358>->rdf:first" + "Less than 1 values on <urn:uuid:78d86c6f-307d-4c5d-be68-5739bd746223>->rdf:first" + "Less than 1 values on <urn:uuid:a5438dee-3584-40f2-b589-5f59bd64253e>->rdf:first" + "Less than 1 values on <urn:uuid:3a0b7e60-201d-4fc8-b1f7-4f5dd6df5acd>->rdf:first" + "Less than 1 values on <urn:uuid:134563e3-0314-44ce-bd44-7c9796d8dcc2>->rdf:first" + "Less than 1 values on <urn:uuid:053e3c7c-6888-43c9-a9f0-4cb24ca6d09d>->rdf:first" + "Less than 1 values on <urn:uuid:4a59f4f2-aff3-4517-a411-d2e510bf8c96>->rdf:first" + "Less than 1 values on <urn:uuid:2aa878e6-76d0-4bb8-96ea-3be7d735a3ac>->rdf:first" + "Less than 1 values on <urn:uuid:c60e0ec8-902f-4e6e-a412-fa7d05c834ad>->rdf:first" + "Less than 1 values on <urn:uuid:93741838-d8f3-488a-8eaa-2593e98d4b85>->rdf:first" + "Less than 1 values on <urn:uuid:8578de8e-366e-4fd4-abe5-204db416e541>->rdf:first" + "Less than 1 values on <urn:uuid:2a2bc816-ce9e-4b41-959d-5a2bcf3f6b01>->rdf:first" + "Less than 1 values on <urn:uuid:ecbe9aa1-a9d8-419f-9675-2c158a5919a7>->rdf:first" + "Less than 1 values on <urn:uuid:d6d4f8b2-82e7-4e4f-8949-94f5b5175654>->rdf:first" + "Less than 1 values on <urn:uuid:63a26522-ab0d-4f6f-b08b-0120b8a361a9>->rdf:first" + "Less than 1 values on <urn:uuid:759a8766-a480-4c20-9a62-3092af654182>->rdf:first" + "Less than 1 values on <urn:uuid:69be343c-30f3-441e-92da-4414c7263ebb>->rdf:first" + "Less than 1 values on <urn:uuid:2c95e2cf-979a-4f36-8070-44ab64ef4a52>->rdf:first" + "Less than 1 values on <urn:uuid:a39e7e6e-fa9a-4e39-80cb-c8ffed1352e9>->rdf:first" + "Less than 1 values on <urn:uuid:ae5d7d97-5e92-461a-a3ca-5653a7e87292>->rdf:first" + "Less than 1 values on <urn:uuid:e01c1d4f-b798-4898-bd37-ae8984e0895e>->rdf:first" + "Less than 1 values on <urn:uuid:7e6108e3-fcc2-4d3b-b6e1-ad0fcbe738e1>->rdf:first" + "Less than 1 values on <urn:uuid:97e7e460-8655-4b64-b3f1-1d89f6e0c4a0>->rdf:first" + "Less than 1 values on <urn:uuid:7655c3fd-75e1-4da1-9cfd-2e9cd230ae8f>->rdf:first" + "Less than 1 values on <urn:uuid:1150ffd0-17c2-4ae5-bfd5-cd36a0363a1b>->rdf:first" + "Less than 1 values on <urn:uuid:6c3f0a06-99cf-42a8-9ae1-2e22a1fec935>->rdf:first" + "Less than 1 values on <urn:uuid:2abc17af-ec27-4334-81ec-eddba73cba51>->rdf:first" + "Less than 1 values on <urn:uuid:1f2dcfd1-95a0-4d72-9be7-731bca82dd65>->rdf:first" + "Less than 1 values on <urn:uuid:351f0fe6-a2c8-4a67-9220-979055330e25>->rdf:first" + "Less than 1 values on <urn:uuid:024614b2-366f-43cf-918e-84c60bfacbcf>->rdf:first" + "Less than 1 values on <urn:uuid:7eeee0e5-4ffb-4514-b7c5-085a9cbb3e4f>->rdf:first" + "Less than 1 values on <urn:uuid:b41c49b3-26f3-4560-934c-0e80d21632ec>->rdf:first" + "Less than 1 values on <urn:uuid:45a8feaf-d112-4336-a432-b8cf99a6ad09>->rdf:first" + "Less than 1 values on <urn:uuid:f9ea2e45-0726-4b79-856f-0c283a02d999>->rdf:first" + "Less than 1 values on <urn:uuid:08c7c40a-15a1-4348-a285-c14e1936f7cc>->rdf:first" + "Less than 1 values on <urn:uuid:4654b01f-328d-4a6f-bed7-6aa0b549661b>->rdf:first" + "Less than 1 values on <urn:uuid:02aa8f94-1b0a-4fa2-b55a-5901c1cbfc67>->rdf:first" + "Less than 1 values on <urn:uuid:3c4108b3-5cfc-45ee-af03-f01c2cb86c9f>->rdf:first" + "Less than 1 values on <urn:uuid:22e92d31-09da-4648-bc8f-f7445536cc4c>->rdf:first" + "Less than 1 values on <urn:uuid:55f0f646-9797-4aa9-858f-51ca41f67aba>->rdf:first" + "Less than 1 values on <urn:uuid:b2335484-2193-43d5-952d-0eaa78b4d228>->rdf:first" + "Less than 1 values on <urn:uuid:3e55a9e0-a368-495c-b378-ef1fc7d28423>->rdf:first" + "Less than 1 values on <urn:uuid:8d6e9a21-8ce8-47f3-826f-6c1ed990251b>->rdf:first" + "Less than 1 values on <urn:uuid:50ef2f36-3080-4473-81d5-ebaf466720fd>->rdf:first" + "Less than 1 values on <urn:uuid:46fc7cfa-126f-4d3e-99ba-4d8d0f42e6d7>->rdf:first" + "Less than 1 values on <urn:uuid:e26c2df3-ff61-4c45-aea6-39c13f074c5d>->rdf:first" + "Less than 1 values on <urn:uuid:3ec09e77-b91a-4217-b789-00f1c6051816>->rdf:first" + "Less than 1 values on <urn:uuid:61325691-ebaf-4599-a045-c6fff992505f>->rdf:first" + "Less than 1 values on <urn:uuid:4549fbe1-ea71-4b56-983d-52ce9f494d9d>->rdf:first" + "Less than 1 values on <urn:uuid:7a3b0622-c6ce-4428-a617-2ddee777f29e>->rdf:first" + "Less than 1 values on <urn:uuid:629997aa-cd95-433c-8b3c-b9aad2c6aa3e>->rdf:first" + "Less than 1 values on <urn:uuid:188b83b5-ab83-4421-8238-3c04815b5f14>->rdf:first" + "Less than 1 values on <urn:uuid:5c11aec8-6640-4ec2-89bb-69660f9f3d4d>->rdf:first" + "Less than 1 values on <urn:uuid:aa961acb-59e1-404b-abf8-db7b2da9ffd9>->rdf:first" + "Less than 1 values on <urn:uuid:e7a41771-8364-43e1-8647-401f37f8e886>->rdf:first" + "Less than 1 values on <urn:uuid:bf3f94cc-70da-4f6b-bd39-8f16892198f0>->rdf:first" + "Less than 1 values on <urn:uuid:0ea2f621-6e96-4f3b-94b9-e08e6d535154>->rdf:first" + "Less than 1 values on <urn:uuid:3fc45405-5ebb-41b1-a8d6-ab0bbb0d7857>->rdf:first" + "Less than 1 values on <urn:uuid:e0ac9c09-e2d0-492e-8ce6-2bf419cbd71e>->rdf:first" + "Less than 1 values on <urn:uuid:668c4199-db43-4336-9edf-82eb3a87f336>->rdf:first" + "Less than 1 values on <urn:uuid:0cbbaa09-776e-4273-8e5d-8d7cfa08b215>->rdf:first" + "Less than 1 values on <urn:uuid:4d46f200-3390-4b59-bc09-ed4b50729e50>->rdf:first" + "Less than 1 values on <urn:uuid:26bca22d-c7f7-45cf-965a-cb25b18f5e12>->rdf:first" + "Less than 1 values on <urn:uuid:08a6a691-f695-40f9-8ef0-cd929a71cd80>->rdf:first" + "Less than 1 values on <urn:uuid:e60f11c7-561f-4459-9e9e-4e5f037006c0>->rdf:first" + "Less than 1 values on <urn:uuid:4eea153f-9a27-44da-8432-40aea5bdfc5d>->rdf:first" + "Less than 1 values on <urn:uuid:fc2a256c-19b3-47e3-9ecc-b0a6ac3e1aae>->rdf:first" + "Less than 1 values on <urn:uuid:f0d083f6-499c-4ec6-b50f-cf494abfb2f3>->rdf:first" + "Less than 1 values on <urn:uuid:99b59b86-e907-4eb3-b6e2-2eb826d8f887>->rdf:first" + "Less than 1 values on <urn:uuid:8d19eb5d-ccc8-4b19-87c3-94f838e96639>->rdf:first" + "Less than 1 values on <urn:uuid:7a225779-fcf2-4897-9286-bd999e707822>->rdf:first" + "Less than 1 values on <urn:uuid:8ea0d34a-c216-4aca-a3c9-0142b96bae5e>->rdf:first" + "Less than 1 values on <urn:uuid:246ce49c-f71e-4801-b69a-d964d0bd115d>->rdf:first" + "Less than 1 values on <urn:uuid:7d67465e-ed4f-4caa-8b85-ddc35d754d0b>->rdf:first" + "Less than 1 values on <urn:uuid:66138113-683f-420e-ad70-d3d17d234773>->rdf:first" + "Less than 1 values on <urn:uuid:9c6ec92b-4df8-4996-b92f-e1bd63a7f5b1>->rdf:first" + "Less than 1 values on <urn:uuid:74a74712-2516-45e2-a784-80773c55d465>->rdf:first" + "Less than 1 values on <urn:uuid:9429299d-a355-491e-a34a-ba490a9f1bea>->rdf:first" + "Less than 1 values on <urn:uuid:34f70158-fe31-4ca1-85d0-c4957382a876>->rdf:first" + "Less than 1 values on <urn:uuid:2206cd56-4786-445c-aa3a-08e840d6e640>->rdf:first" + "Less than 1 values on <urn:uuid:44a11646-feed-4e00-ad9f-ff087a9753bf>->rdf:first" + "Less than 1 values on <urn:uuid:b074c5d1-ec4b-49b6-8404-3454c20c5fee>->rdf:rest" + "Less than 1 values on <urn:uuid:b4ba21e3-c660-4d48-b2ad-8a84b2e49eb7>->rdf:rest" + "Less than 1 values on <urn:uuid:93760dc7-3009-45c0-ac6a-093b6ed9ae31>->rdf:rest" + "Less than 1 values on <urn:uuid:bb565bc1-5b00-4df3-8ca6-9ce8e9884fb7>->rdf:rest" + "Less than 1 values on <urn:uuid:b70d3865-fc6e-49e7-9b2c-6850843d5a90>->rdf:rest" + "Less than 1 values on <urn:uuid:91eb91b7-3979-4cd9-b5aa-724ebf454baf>->rdf:rest" + "Less than 1 values on <urn:uuid:3baee5f7-6433-4381-9106-4af816a512fd>->rdf:rest" + "Less than 1 values on <urn:uuid:f66f7a5c-58fd-4fb9-ac2a-847f7dc48a55>->rdf:rest" + "Less than 1 values on <urn:uuid:3ff4714c-8c80-4f72-8ab5-72013400fda4>->rdf:rest" + "Less than 1 values on <urn:uuid:44ae9166-531c-4415-a62f-655a6cea9d01>->rdf:rest" + "Less than 1 values on <urn:uuid:20a309ef-154e-4a93-82df-a7d1c633b8e7>->rdf:rest" + "Less than 1 values on <urn:uuid:e9e4a6cc-4c5c-4a23-8181-009a02c7aa7d>->rdf:rest" + "Less than 1 values on <urn:uuid:5b437f68-c233-4340-9d68-bd8f90938c28>->rdf:rest" + "Less than 1 values on <urn:uuid:de591672-9b17-4917-862f-03e7bcbb43a4>->rdf:rest" + "Less than 1 values on <urn:uuid:5dbda234-1c7b-46fd-bdcd-9f56591a98ab>->rdf:rest" + "Less than 1 values on <urn:uuid:2df3010b-c218-4522-aa01-95b27101dfbb>->rdf:rest" + "Less than 1 values on <urn:uuid:37993806-e7c3-48ab-b31b-db56c93982b8>->rdf:rest" + "Less than 1 values on <urn:uuid:d611d6ce-52a0-4ea0-89b9-96bef60b5cd8>->rdf:rest" + "Less than 1 values on <urn:uuid:f8ecc917-b0a1-49de-b763-b2fa1084454c>->rdf:rest" + "Less than 1 values on <urn:uuid:b45f9ed9-383e-4580-aa46-33bbdcb49eaf>->rdf:rest" + "Less than 1 values on <urn:uuid:fb999066-2b8c-4be0-8e08-7080709b1ef9>->rdf:rest" + "Less than 1 values on <urn:uuid:f40cc880-e1ff-4401-8d48-087cf5bb1ba6>->rdf:rest" + "Less than 1 values on <urn:uuid:f0f5ad97-b87d-4279-a867-866578fe19f0>->rdf:rest" + "Less than 1 values on <urn:uuid:b1320422-f589-44e6-9a7f-d4e740cf680f>->rdf:rest" + "Less than 1 values on <urn:uuid:70055daa-2732-4649-b94d-dd6099404c1b>->rdf:rest" + "Less than 1 values on <urn:uuid:9357eff0-74ad-4ef2-b7cd-b711773f361b>->rdf:rest" + "Less than 1 values on <urn:uuid:14031796-fb1d-4dbe-b0ef-1a8f43c9783c>->rdf:rest" + "Less than 1 values on <urn:uuid:7edae164-7a1d-4e39-a6ff-5496ebd833cd>->rdf:rest" + "Less than 1 values on <urn:uuid:c7b3cea6-c00e-461a-b5f9-c09a9ab28b32>->rdf:rest" + "Less than 1 values on <urn:uuid:9d1c2e80-4ff1-456c-a176-efd8a2ab94e5>->rdf:rest" + "Less than 1 values on <urn:uuid:605cff08-6f85-47c4-a3fc-e4ccfdf4272b>->rdf:rest" + "Less than 1 values on <urn:uuid:40fa925a-712e-4f2a-a737-ab9fbcf3319a>->rdf:rest" + "Less than 1 values on <urn:uuid:b8c7fbfe-4b16-4dea-b08c-1268cc7e1eb1>->rdf:rest" + "Less than 1 values on <urn:uuid:e24d42a3-23dc-4f6d-930c-b2f95fec0ad9>->rdf:rest" + "Less than 1 values on <urn:uuid:652fdfd1-0c51-4bd5-a795-37770d4d9ac1>->rdf:rest" + "Less than 1 values on <urn:uuid:87f8a293-6222-4d6f-9c35-bb996684d814>->rdf:rest" + "Less than 1 values on <urn:uuid:fdd857e3-4be4-44fb-8fd1-8b7ac89209e3>->rdf:rest" + "Less than 1 values on <urn:uuid:f3228127-06d6-4a78-bd6d-a6aefd50045d>->rdf:rest" + "Less than 1 values on <urn:uuid:df2456bb-3a47-4c13-9a42-443c163a861b>->rdf:rest" + "Less than 1 values on <urn:uuid:5609f832-97cf-4932-9120-7a5d698e8b61>->rdf:rest" + "Less than 1 values on <urn:uuid:a7622a4e-402c-4c9b-90a7-f48c07287ea0>->rdf:rest" + "Less than 1 values on <urn:uuid:eb39968c-ad7f-4cc1-8587-5b586fb9f1da>->rdf:rest" + "Less than 1 values on <urn:uuid:b50718c6-2b45-4e05-9f0e-35352168177e>->rdf:rest" + "Less than 1 values on <urn:uuid:e595520b-dd39-4c39-983f-bc428c8ab6ab>->rdf:rest" + "Less than 1 values on <urn:uuid:29120bf0-065f-4622-b514-2b911a431c20>->rdf:rest" + "Less than 1 values on <urn:uuid:20a8ed90-e5f2-47a9-8420-bc3365ef15e3>->rdf:rest" + "Less than 1 values on <urn:uuid:69cc4707-3662-4ee7-a597-37ce601435e2>->rdf:rest" + "Less than 1 values on <urn:uuid:8b4fa82c-c1ef-4115-b314-a1e40eaed545>->rdf:rest" + "Less than 1 values on <urn:uuid:0c421a36-31a8-4cc6-9387-655cbece11d9>->rdf:rest" + "Less than 1 values on <urn:uuid:e4735358-f475-492c-b080-9b9b369fbd38>->rdf:rest" + "Less than 1 values on <urn:uuid:f1e9e740-386d-41df-b308-f55f64cba6dc>->rdf:rest" + "Less than 1 values on <urn:uuid:c7593329-2fd1-4321-944a-c22938751a32>->rdf:rest" + "Less than 1 values on <urn:uuid:025579ca-9595-47c6-ae79-9d31d26f72ad>->rdf:rest" + "Less than 1 values on <urn:uuid:e0b803b3-e897-4aad-843d-ef986e32dc64>->rdf:rest" + "Less than 1 values on <urn:uuid:7fa67880-ab1d-437f-9cf0-5983985cde80>->rdf:rest" + "Less than 1 values on <urn:uuid:636fd4c9-f929-4d9f-8cb9-9aa7c4dd0c23>->rdf:rest" + "Less than 1 values on <urn:uuid:6dc5739c-5b2f-4d80-8336-3af8987cf193>->rdf:rest" + "Less than 1 values on <urn:uuid:2581ca84-38bf-4716-a954-6ad2f779a1c6>->rdf:rest" + "Less than 1 values on <urn:uuid:7e2c2746-5afb-444f-a09f-73af2b79e702>->rdf:rest" + "Less than 1 values on <urn:uuid:e4bbfc36-01eb-438d-82d5-764eaf6f4b38>->rdf:rest" + "Less than 1 values on <urn:uuid:1eba4859-707e-44c6-84ab-615d120c7418>->rdf:rest" + "Less than 1 values on <urn:uuid:d0c698e7-911f-4f4b-bc87-286686632871>->rdf:rest" + "Less than 1 values on <urn:uuid:df0a77f7-1d54-484a-afaf-4826ad4fcba1>->rdf:rest" + "Less than 1 values on <urn:uuid:925027e7-3d8f-4b79-9558-e7ec0087c87f>->rdf:rest" + "Less than 1 values on <urn:uuid:75f2c124-8774-4109-a764-98a1cc489c0d>->rdf:rest" + "Less than 1 values on <urn:uuid:fe175296-5b32-4174-ad5b-9227a44c3615>->rdf:rest" + "Less than 1 values on <urn:uuid:219f1191-9d15-4061-9007-68e0be24b6b1>->rdf:rest" + "Less than 1 values on <urn:uuid:99489667-c4e5-405e-a108-ecdd3413e89b>->rdf:rest" + "Less than 1 values on <urn:uuid:7be61257-458a-4fb6-b0f2-b52d3f577c83>->rdf:rest" + "Less than 1 values on <urn:uuid:64e4b11b-2c26-46a9-88db-347b386c1999>->rdf:rest" + "Less than 1 values on <urn:uuid:1f33abb2-fdb2-4529-8eec-3f697c2f61db>->rdf:rest" + "Less than 1 values on <urn:uuid:b2f555d9-9210-44c1-81fe-edc8991ffd56>->rdf:rest" + "Less than 1 values on <urn:uuid:0eb27dd6-ebfd-41e1-bee1-ccf4f9567a61>->rdf:rest" + "Less than 1 values on <urn:uuid:835d8bc5-afbc-4329-9c8e-8b6dafd593b5>->rdf:rest" + "Less than 1 values on <urn:uuid:9ef3e970-701b-4f7e-a7cb-c6aa5a2efaef>->rdf:rest" + "Less than 1 values on <urn:uuid:f2c2a215-4758-4b95-8a72-d780c955340a>->rdf:rest" + "Less than 1 values on <urn:uuid:e7dfca32-6777-4766-99be-5bd5a84f96f1>->rdf:rest" + "Less than 1 values on <urn:uuid:068de183-3d3b-4f38-9769-1007f978524e>->rdf:rest" + "Less than 1 values on <urn:uuid:a48b06b7-de3b-4fa9-93c6-2bdc856b1391>->rdf:rest" + "Less than 1 values on <urn:uuid:59b07fb2-5acc-4f4b-83a7-36569246fde9>->rdf:rest" + "Less than 1 values on <urn:uuid:793cd305-1103-40ea-9e31-a10ab143d8c1>->rdf:rest" + "Less than 1 values on <urn:uuid:cd32f3a4-24ee-4820-a5e4-da3731568953>->rdf:rest" + "Less than 1 values on <urn:uuid:8c84d6f9-c83c-49d9-b988-e571c6493e21>->rdf:rest" + "Less than 1 values on <urn:uuid:3d63f1c2-83c0-4baa-affe-cb056970291b>->rdf:rest" + "Less than 1 values on <urn:uuid:d9453fa8-8c91-492d-ae9b-2d008d6670a2>->rdf:rest" + "Less than 1 values on <urn:uuid:88c0a344-a509-4140-a039-691fe86311d1>->rdf:rest" + "Less than 1 values on <urn:uuid:42e65efc-e205-490a-ba22-f7e5daa11eb2>->rdf:rest" + "Less than 1 values on <urn:uuid:86330f57-8d3b-4305-8b28-7757bf0913a7>->rdf:rest" + "Less than 1 values on <urn:uuid:20497829-b46a-4328-a651-b38428b12192>->rdf:rest" + "Less than 1 values on <urn:uuid:f2284c0e-d8cc-470b-8d66-cc186b19533f>->rdf:rest" + "Less than 1 values on <urn:uuid:fcb349da-54b9-4d93-b2f7-b8f9d0ec2d10>->rdf:rest" + "Less than 1 values on <urn:uuid:f9e0ce4a-7246-47ae-b251-b620a276b3ad>->rdf:rest" + "Less than 1 values on <urn:uuid:d9ee2558-651c-478e-8b36-b554c988bee6>->rdf:rest" + "Less than 1 values on <urn:uuid:d56b1ab6-1061-4698-a7b1-6d1fb928b712>->rdf:rest" + "Less than 1 values on <urn:uuid:f3d10c6b-c3c9-4b32-b3ed-1eb40ae2004e>->rdf:rest" + "Less than 1 values on <urn:uuid:662d1f4f-bf9d-4a80-ae6b-c3eb2584c344>->rdf:rest" + "Less than 1 values on <urn:uuid:212e9f84-4485-4fbd-a63a-f22ae5d65c45>->rdf:rest" + "Less than 1 values on <urn:uuid:29df4b6d-1b30-4619-9736-9910241d9c0c>->rdf:rest" + "Less than 1 values on <urn:uuid:701a1f06-f867-4edb-a3b9-d471b0b8265c>->rdf:rest" + "Less than 1 values on <urn:uuid:5cdf20be-8fad-4c68-9240-ad7c30283180>->rdf:rest" + "Less than 1 values on <urn:uuid:d5f55ddb-27ae-479e-a376-b8fe2e38e1ed>->rdf:rest" + "Less than 1 values on <urn:uuid:f6493d80-8cc2-4d9f-a692-f5bf273411ee>->rdf:rest" + "Less than 1 values on <urn:uuid:a79cbb6a-c51d-46c3-9abd-0f58b7d96220>->rdf:rest" + "Less than 1 values on <urn:uuid:99f1ec97-f070-4860-bff3-f23fa5f55946>->rdf:rest" + "Less than 1 values on <urn:uuid:ef4fdae7-207b-45ec-a4db-b6fbf69e809f>->rdf:rest" + "Less than 1 values on <urn:uuid:fc60793d-9d4c-4a96-b432-2467049085aa>->rdf:rest" + "Less than 1 values on <urn:uuid:e7d20235-7437-44b0-a4c8-0ff4215064c0>->rdf:rest" + "Less than 1 values on <urn:uuid:b8bf92b6-748c-4178-b192-5b2b3c6db4a0>->rdf:rest" + "Less than 1 values on <urn:uuid:38413bf0-11f3-4877-914a-96ccf6c59aab>->rdf:rest" + "Less than 1 values on <urn:uuid:3012fdaf-534e-49af-9708-9a7a48c66e26>->rdf:rest" + "Less than 1 values on <urn:uuid:efd32427-0878-4da6-840b-2cd88b36c229>->rdf:rest" + "Less than 1 values on <urn:uuid:c8b4a8bf-e9a5-43fe-863c-99a45736a741>->rdf:rest" + "Less than 1 values on <urn:uuid:e0091d42-42f2-4a35-b90c-0ac144abd292>->rdf:rest" + "Less than 1 values on <urn:uuid:330b8ea5-f382-457b-bfbf-47e5784ac046>->rdf:rest" + "Less than 1 values on <urn:uuid:dfc9b867-fc0d-41d4-898d-a68077cfd165>->rdf:rest" + "Less than 1 values on <urn:uuid:fd5037f5-3660-4382-b5c5-c29af7d01e58>->rdf:rest" + "Less than 1 values on <urn:uuid:2c4e3415-4958-46a7-b439-6a89d8d20f25>->rdf:rest" + "Less than 1 values on <urn:uuid:6154c58e-869f-454b-876b-d400bfa0770e>->rdf:rest" + "Less than 1 values on <urn:uuid:4d8d327a-4d3c-4b09-856b-39b67261bec6>->rdf:rest" + "Less than 1 values on <urn:uuid:bc44fecb-3934-4fff-8ae3-6b04fb45f7f5>->rdf:rest" + "Less than 1 values on <urn:uuid:659710f4-8ddb-47ed-a9c9-38cfbf5010f4>->rdf:rest" + "Less than 1 values on <urn:uuid:653449a3-b32e-43ce-bad2-4ca7b8b43674>->rdf:rest" + "Less than 1 values on <urn:uuid:bcb639ac-7236-4770-b4a3-6209d0e8bf55>->rdf:rest" + "Less than 1 values on <urn:uuid:cc4e7745-6e96-4d7a-b1af-38499fdd6cad>->rdf:rest" + "Less than 1 values on <urn:uuid:a2b733a3-89e8-4f81-a954-fefc0e29072e>->rdf:rest" + "Less than 1 values on <urn:uuid:38f11df6-dbfc-415a-a7df-fc05d82c3061>->rdf:rest" + "Less than 1 values on <urn:uuid:9a3c57e4-cfb8-4c6e-a476-d764a2600bb7>->rdf:rest" + "Less than 1 values on <urn:uuid:a7eb3b30-484d-4089-84b5-2d32e9b304de>->rdf:rest" + "Less than 1 values on <urn:uuid:63936891-0ef5-48eb-9d64-9bf5b2778502>->rdf:rest" + "Less than 1 values on <urn:uuid:5f91aee4-9ac7-41ed-abdd-c11df12d361b>->rdf:rest" + "Less than 1 values on <urn:uuid:da363350-32e5-4e5d-8295-56f8fcdd8ffd>->rdf:rest" + "Less than 1 values on <urn:uuid:091b7cd1-3c5d-4872-ac1f-ea4013ecfe3a>->rdf:rest" + "Less than 1 values on <urn:uuid:9d3d4dbb-46eb-4d0a-8ae6-a44c703e04fc>->rdf:rest" + "Less than 1 values on <urn:uuid:93fe924e-d433-4680-993c-1dd6aadd8406>->rdf:rest" + "Less than 1 values on <urn:uuid:8df48bc7-37a6-463e-8600-944f84ccb6be>->rdf:rest" + "Less than 1 values on <urn:uuid:e27de4ad-8809-470a-864e-6956eab9067f>->rdf:rest" + "Less than 1 values on <urn:uuid:4f2a4f2e-67a9-4b56-9e5d-3a7ec58ad9a5>->rdf:rest" + "Less than 1 values on <urn:uuid:038e3c19-fd3f-4c7d-baaf-66cbf1395a80>->rdf:rest" + "Less than 1 values on <urn:uuid:eb10643c-9448-493e-a898-5c30b281d81a>->rdf:rest" + "Less than 1 values on <urn:uuid:b9f96351-34a1-425b-8b10-62bed2ea5f4e>->rdf:rest" + "Less than 1 values on <urn:uuid:50d61890-18a5-492a-8b37-1eddf79c7f6f>->rdf:rest" + "Less than 1 values on <urn:uuid:9ecc0a82-8017-4b1f-87e2-10f326f7fe03>->rdf:rest" + "Less than 1 values on <urn:uuid:502793e8-9aa3-4c1b-8566-f3310fcf84cd>->rdf:rest" + "Less than 1 values on <urn:uuid:74b7368c-77f1-48ef-9849-2d2cbf5fa012>->rdf:rest" + "Less than 1 values on <urn:uuid:cc5dd610-24a4-42c5-94aa-010dffc0a302>->rdf:rest" + "Less than 1 values on <urn:uuid:f9117877-e0a1-4ce2-87b9-b9ef6e33baa9>->rdf:rest" + "Less than 1 values on <urn:uuid:d0c5b490-d975-479f-9eb8-65c24df82b7d>->rdf:rest" + "Less than 1 values on <urn:uuid:3cb893f3-c716-4ac1-9ee0-78c63cffcd58>->rdf:rest" + "Less than 1 values on <urn:uuid:c2e4c4d2-faa2-4cd8-b6d1-1e5e49fb36fb>->rdf:rest" + "Less than 1 values on <urn:uuid:6ffe395c-28bb-4a5b-8b46-423970f03867>->rdf:rest" + "Less than 1 values on <urn:uuid:a684702d-9579-4edd-9766-0b7ce904b8f0>->rdf:rest" + "Less than 1 values on <urn:uuid:ec84c86e-89c5-4a84-9b3c-5f6ea87859c6>->rdf:rest" + "Less than 1 values on <urn:uuid:9e95cad6-95bf-4497-a3bc-9a4d54576226>->rdf:rest" + "Less than 1 values on <urn:uuid:524fb88e-3c3e-4296-8b14-9254caa38d43>->rdf:rest" + "Less than 1 values on <urn:uuid:1f10b2d8-0fc8-4dd9-b0cf-c07e1080a7df>->rdf:rest" + "Less than 1 values on <urn:uuid:cf644502-f44c-4306-9495-fca5c6310563>->rdf:rest" + "Less than 1 values on <urn:uuid:ec78c7d3-66b7-4d54-9aac-2b198c1f02dc>->rdf:rest" + "Less than 1 values on <urn:uuid:a8cca86c-e932-47a7-85fa-e7befcb3c6e0>->rdf:rest" + "Less than 1 values on <urn:uuid:027b62aa-1ecc-475b-a5d0-fe358d8bd175>->rdf:rest" + "Less than 1 values on <urn:uuid:5f6bab6e-bf48-44c3-84fe-ccbc610d7d5e>->rdf:rest" + "Less than 1 values on <urn:uuid:8e7ca55b-5a1f-4444-9337-ee4f2f9025c7>->rdf:rest" + "Less than 1 values on <urn:uuid:4040ebf0-21ae-4d2f-b0d0-c94bd10500b4>->rdf:rest" + "Less than 1 values on <urn:uuid:8238c0e7-4e25-4f42-b293-66221cf2cadd>->rdf:rest" + "Less than 1 values on <urn:uuid:36a81698-68dc-4276-930b-5faea86191a2>->rdf:rest" + "Less than 1 values on <urn:uuid:9f77c162-b09e-4b3d-9c70-52e4f7fae8f4>->rdf:rest" + "Less than 1 values on <urn:uuid:cc3ee7b5-34b1-4630-81e2-ac37b8274e9e>->rdf:rest" + "Less than 1 values on <urn:uuid:26e133fc-cc58-44cd-8ff1-ee1ffbe5db36>->rdf:rest" + "Less than 1 values on <urn:uuid:6bf766d8-9bc9-4d02-8e4f-7d27c52ae51c>->rdf:rest" + "Less than 1 values on <urn:uuid:c4dd2395-c34e-4035-a94b-dc153fa88c47>->rdf:rest" + "Less than 1 values on <urn:uuid:74dc97f4-1225-4650-bd8a-3f7068433378>->rdf:rest" + "Less than 1 values on <urn:uuid:778cf6cb-3945-41d1-9d65-8476c2efce85>->rdf:rest" + "Less than 1 values on <urn:uuid:957bfa67-4996-4fc9-95a9-636a4f2b743f>->rdf:rest" + "Less than 1 values on <urn:uuid:ce990d0d-2cf8-4481-94e1-db9b2d863b11>->rdf:rest" + "Less than 1 values on <urn:uuid:93780389-290c-4574-8814-7da01c1de167>->rdf:rest" + "Less than 1 values on <urn:uuid:0ffa4d37-e577-45f8-b2f8-a52a1310e39f>->rdf:rest" + "Less than 1 values on <urn:uuid:6cd96404-8106-43fb-a03c-c9afe481afef>->rdf:rest" + "Less than 1 values on <urn:uuid:eaa436c6-0904-452a-b0e1-41bc185a0a71>->rdf:rest" + "Less than 1 values on <urn:uuid:fc689a79-666b-4dfd-9c32-1f0eca9fd2db>->rdf:rest" + "Less than 1 values on <urn:uuid:8174c09d-2d7d-42df-99ce-d3a1fccd60a4>->rdf:rest" + "Less than 1 values on <urn:uuid:c562d65c-598f-4802-afec-1d4b9da76053>->rdf:rest" + "Less than 1 values on <urn:uuid:f2f109b4-d9ac-4e41-9500-1303e5a942bb>->rdf:rest" + "Less than 1 values on <urn:uuid:cdc19240-6380-423e-a367-5dc1fa7d8358>->rdf:rest" + "Less than 1 values on <urn:uuid:78d86c6f-307d-4c5d-be68-5739bd746223>->rdf:rest" + "Less than 1 values on <urn:uuid:a5438dee-3584-40f2-b589-5f59bd64253e>->rdf:rest" + "Less than 1 values on <urn:uuid:3a0b7e60-201d-4fc8-b1f7-4f5dd6df5acd>->rdf:rest" + "Less than 1 values on <urn:uuid:134563e3-0314-44ce-bd44-7c9796d8dcc2>->rdf:rest" + "Less than 1 values on <urn:uuid:053e3c7c-6888-43c9-a9f0-4cb24ca6d09d>->rdf:rest" + "Less than 1 values on <urn:uuid:4a59f4f2-aff3-4517-a411-d2e510bf8c96>->rdf:rest" + "Less than 1 values on <urn:uuid:2aa878e6-76d0-4bb8-96ea-3be7d735a3ac>->rdf:rest" + "Less than 1 values on <urn:uuid:c60e0ec8-902f-4e6e-a412-fa7d05c834ad>->rdf:rest" + "Less than 1 values on <urn:uuid:93741838-d8f3-488a-8eaa-2593e98d4b85>->rdf:rest" + "Less than 1 values on <urn:uuid:8578de8e-366e-4fd4-abe5-204db416e541>->rdf:rest" + "Less than 1 values on <urn:uuid:2a2bc816-ce9e-4b41-959d-5a2bcf3f6b01>->rdf:rest" + "Less than 1 values on <urn:uuid:ecbe9aa1-a9d8-419f-9675-2c158a5919a7>->rdf:rest" + "Less than 1 values on <urn:uuid:d6d4f8b2-82e7-4e4f-8949-94f5b5175654>->rdf:rest" + "Less than 1 values on <urn:uuid:63a26522-ab0d-4f6f-b08b-0120b8a361a9>->rdf:rest" + "Less than 1 values on <urn:uuid:759a8766-a480-4c20-9a62-3092af654182>->rdf:rest" + "Less than 1 values on <urn:uuid:69be343c-30f3-441e-92da-4414c7263ebb>->rdf:rest" + "Less than 1 values on <urn:uuid:2c95e2cf-979a-4f36-8070-44ab64ef4a52>->rdf:rest" + "Less than 1 values on <urn:uuid:a39e7e6e-fa9a-4e39-80cb-c8ffed1352e9>->rdf:rest" + "Less than 1 values on <urn:uuid:ae5d7d97-5e92-461a-a3ca-5653a7e87292>->rdf:rest" + "Less than 1 values on <urn:uuid:e01c1d4f-b798-4898-bd37-ae8984e0895e>->rdf:rest" + "Less than 1 values on <urn:uuid:7e6108e3-fcc2-4d3b-b6e1-ad0fcbe738e1>->rdf:rest" + "Less than 1 values on <urn:uuid:97e7e460-8655-4b64-b3f1-1d89f6e0c4a0>->rdf:rest" + "Less than 1 values on <urn:uuid:7655c3fd-75e1-4da1-9cfd-2e9cd230ae8f>->rdf:rest" + "Less than 1 values on <urn:uuid:1150ffd0-17c2-4ae5-bfd5-cd36a0363a1b>->rdf:rest" + "Less than 1 values on <urn:uuid:6c3f0a06-99cf-42a8-9ae1-2e22a1fec935>->rdf:rest" + "Less than 1 values on <urn:uuid:2abc17af-ec27-4334-81ec-eddba73cba51>->rdf:rest" + "Less than 1 values on <urn:uuid:1f2dcfd1-95a0-4d72-9be7-731bca82dd65>->rdf:rest" + "Less than 1 values on <urn:uuid:351f0fe6-a2c8-4a67-9220-979055330e25>->rdf:rest" + "Less than 1 values on <urn:uuid:024614b2-366f-43cf-918e-84c60bfacbcf>->rdf:rest" + "Less than 1 values on <urn:uuid:7eeee0e5-4ffb-4514-b7c5-085a9cbb3e4f>->rdf:rest" + "Less than 1 values on <urn:uuid:b41c49b3-26f3-4560-934c-0e80d21632ec>->rdf:rest" + "Less than 1 values on <urn:uuid:45a8feaf-d112-4336-a432-b8cf99a6ad09>->rdf:rest" + "Less than 1 values on <urn:uuid:f9ea2e45-0726-4b79-856f-0c283a02d999>->rdf:rest" + "Less than 1 values on <urn:uuid:08c7c40a-15a1-4348-a285-c14e1936f7cc>->rdf:rest" + "Less than 1 values on <urn:uuid:4654b01f-328d-4a6f-bed7-6aa0b549661b>->rdf:rest" + "Less than 1 values on <urn:uuid:02aa8f94-1b0a-4fa2-b55a-5901c1cbfc67>->rdf:rest" + "Less than 1 values on <urn:uuid:3c4108b3-5cfc-45ee-af03-f01c2cb86c9f>->rdf:rest" + "Less than 1 values on <urn:uuid:22e92d31-09da-4648-bc8f-f7445536cc4c>->rdf:rest" + "Less than 1 values on <urn:uuid:55f0f646-9797-4aa9-858f-51ca41f67aba>->rdf:rest" + "Less than 1 values on <urn:uuid:b2335484-2193-43d5-952d-0eaa78b4d228>->rdf:rest" + "Less than 1 values on <urn:uuid:3e55a9e0-a368-495c-b378-ef1fc7d28423>->rdf:rest" + "Less than 1 values on <urn:uuid:8d6e9a21-8ce8-47f3-826f-6c1ed990251b>->rdf:rest" + "Less than 1 values on <urn:uuid:50ef2f36-3080-4473-81d5-ebaf466720fd>->rdf:rest" + "Less than 1 values on <urn:uuid:46fc7cfa-126f-4d3e-99ba-4d8d0f42e6d7>->rdf:rest" + "Less than 1 values on <urn:uuid:e26c2df3-ff61-4c45-aea6-39c13f074c5d>->rdf:rest" + "Less than 1 values on <urn:uuid:3ec09e77-b91a-4217-b789-00f1c6051816>->rdf:rest" + "Less than 1 values on <urn:uuid:61325691-ebaf-4599-a045-c6fff992505f>->rdf:rest" + "Less than 1 values on <urn:uuid:4549fbe1-ea71-4b56-983d-52ce9f494d9d>->rdf:rest" + "Less than 1 values on <urn:uuid:7a3b0622-c6ce-4428-a617-2ddee777f29e>->rdf:rest" + "Less than 1 values on <urn:uuid:629997aa-cd95-433c-8b3c-b9aad2c6aa3e>->rdf:rest" + "Less than 1 values on <urn:uuid:188b83b5-ab83-4421-8238-3c04815b5f14>->rdf:rest" + "Less than 1 values on <urn:uuid:5c11aec8-6640-4ec2-89bb-69660f9f3d4d>->rdf:rest" + "Less than 1 values on <urn:uuid:aa961acb-59e1-404b-abf8-db7b2da9ffd9>->rdf:rest" + "Less than 1 values on <urn:uuid:e7a41771-8364-43e1-8647-401f37f8e886>->rdf:rest" + "Less than 1 values on <urn:uuid:bf3f94cc-70da-4f6b-bd39-8f16892198f0>->rdf:rest" + "Less than 1 values on <urn:uuid:0ea2f621-6e96-4f3b-94b9-e08e6d535154>->rdf:rest" + "Less than 1 values on <urn:uuid:3fc45405-5ebb-41b1-a8d6-ab0bbb0d7857>->rdf:rest" + "Less than 1 values on <urn:uuid:e0ac9c09-e2d0-492e-8ce6-2bf419cbd71e>->rdf:rest" + "Less than 1 values on <urn:uuid:668c4199-db43-4336-9edf-82eb3a87f336>->rdf:rest" + "Less than 1 values on <urn:uuid:0cbbaa09-776e-4273-8e5d-8d7cfa08b215>->rdf:rest" + "Less than 1 values on <urn:uuid:4d46f200-3390-4b59-bc09-ed4b50729e50>->rdf:rest" + "Less than 1 values on <urn:uuid:26bca22d-c7f7-45cf-965a-cb25b18f5e12>->rdf:rest" + "Less than 1 values on <urn:uuid:08a6a691-f695-40f9-8ef0-cd929a71cd80>->rdf:rest" + "Less than 1 values on <urn:uuid:e60f11c7-561f-4459-9e9e-4e5f037006c0>->rdf:rest" + "Less than 1 values on <urn:uuid:4eea153f-9a27-44da-8432-40aea5bdfc5d>->rdf:rest" + "Less than 1 values on <urn:uuid:fc2a256c-19b3-47e3-9ecc-b0a6ac3e1aae>->rdf:rest" + "Less than 1 values on <urn:uuid:f0d083f6-499c-4ec6-b50f-cf494abfb2f3>->rdf:rest" + "Less than 1 values on <urn:uuid:99b59b86-e907-4eb3-b6e2-2eb826d8f887>->rdf:rest" + "Less than 1 values on <urn:uuid:8d19eb5d-ccc8-4b19-87c3-94f838e96639>->rdf:rest" + "Less than 1 values on <urn:uuid:7a225779-fcf2-4897-9286-bd999e707822>->rdf:rest" + "Less than 1 values on <urn:uuid:8ea0d34a-c216-4aca-a3c9-0142b96bae5e>->rdf:rest" + "Less than 1 values on <urn:uuid:246ce49c-f71e-4801-b69a-d964d0bd115d>->rdf:rest" + "Less than 1 values on <urn:uuid:7d67465e-ed4f-4caa-8b85-ddc35d754d0b>->rdf:rest" + "Less than 1 values on <urn:uuid:66138113-683f-420e-ad70-d3d17d234773>->rdf:rest" + "Less than 1 values on <urn:uuid:9c6ec92b-4df8-4996-b92f-e1bd63a7f5b1>->rdf:rest" + "Less than 1 values on <urn:uuid:74a74712-2516-45e2-a784-80773c55d465>->rdf:rest" + "Less than 1 values on <urn:uuid:9429299d-a355-491e-a34a-ba490a9f1bea>->rdf:rest" + "Less than 1 values on <urn:uuid:34f70158-fe31-4ca1-85d0-c4957382a876>->rdf:rest" + "Less than 1 values on <urn:uuid:2206cd56-4786-445c-aa3a-08e840d6e640>->rdf:rest" + "Less than 1 values on <urn:uuid:44a11646-feed-4e00-ad9f-ff087a9753bf>->rdf:rest" + "Less than 1 values on <urn:uuid:d72d5d7f-072c-49d9-94a4-43e0a722a721>->rdf:first" + "Less than 1 values on <urn:uuid:be96abcd-fdba-4a4e-83c3-684b23143c88>->rdf:first" + "Less than 1 values on <urn:uuid:d72d5d7f-072c-49d9-94a4-43e0a722a721>->rdf:rest" + "Less than 1 values on <urn:uuid:be96abcd-fdba-4a4e-83c3-684b23143c88>->rdf:rest" + "Less than 1 values on <urn:uuid:37263a47-af3d-4d27-aa83-43fb8e059197>->rdf:first" + "Less than 1 values on <urn:uuid:724350fb-cfa8-4a0c-9ea4-bc1563d50a76>->rdf:first" + "Less than 1 values on <urn:uuid:37263a47-af3d-4d27-aa83-43fb8e059197>->rdf:rest" + "Less than 1 values on <urn:uuid:724350fb-cfa8-4a0c-9ea4-bc1563d50a76>->rdf:rest" + "Less than 1 values on <urn:uuid:78191c34-5bcf-48ac-8ae2-93c726051f91>->rdf:first" + "Less than 1 values on <urn:uuid:80aa9457-257e-47f7-918b-c7bc5d1ab3f7>->rdf:first" + "Less than 1 values on <urn:uuid:78191c34-5bcf-48ac-8ae2-93c726051f91>->rdf:rest" + "Less than 1 values on <urn:uuid:80aa9457-257e-47f7-918b-c7bc5d1ab3f7>->rdf:rest" + "Less than 1 values on <urn:uuid:eb8c09ec-ed48-4014-88cc-d29a2f148bbf>->rdf:first" + "Less than 1 values on <urn:uuid:a1fa3b90-08b4-4c48-8217-ba1b8f3bd261>->rdf:first" + "Less than 1 values on <urn:uuid:eb8c09ec-ed48-4014-88cc-d29a2f148bbf>->rdf:rest" + "Less than 1 values on <urn:uuid:a1fa3b90-08b4-4c48-8217-ba1b8f3bd261>->rdf:rest" + "Less than 1 values on <urn:uuid:eff46f32-949d-4f3d-9a56-01a7bf6a53a8>->rdf:first" + "Less than 1 values on <urn:uuid:e6a48e62-befb-4738-ab0e-b3a22d1dde61>->rdf:first" + "Less than 1 values on <urn:uuid:eff46f32-949d-4f3d-9a56-01a7bf6a53a8>->rdf:rest" + "Less than 1 values on <urn:uuid:e6a48e62-befb-4738-ab0e-b3a22d1dde61>->rdf:rest" + "Less than 1 values on <urn:uuid:37036221-dbfa-436b-b6e8-22e9a4912042>->rdf:first" + "Less than 1 values on <urn:uuid:d4d15c9c-c99a-4bf8-a518-275c9f98f3d0>->rdf:first" + "Less than 1 values on <urn:uuid:37036221-dbfa-436b-b6e8-22e9a4912042>->rdf:rest" + "Less than 1 values on <urn:uuid:d4d15c9c-c99a-4bf8-a518-275c9f98f3d0>->rdf:rest" + "Less than 1 values on <urn:uuid:30261223-0ee7-469b-a383-0c1975a5176d>->rdf:first" + "Less than 1 values on <urn:uuid:d2d8d14d-d84d-4d0a-9833-d8bbe88c1e78>->rdf:first" + "Less than 1 values on <urn:uuid:30261223-0ee7-469b-a383-0c1975a5176d>->rdf:rest" + "Less than 1 values on <urn:uuid:d2d8d14d-d84d-4d0a-9833-d8bbe88c1e78>->rdf:rest" + "Less than 1 values on <urn:uuid:3a792116-6d64-4a5d-b24e-e52281d6e1dd>->rdf:first" + "Less than 1 values on <urn:uuid:7bfc1bd8-df75-48fa-a696-c33621f90de2>->rdf:first" + "Less than 1 values on <urn:uuid:3a792116-6d64-4a5d-b24e-e52281d6e1dd>->rdf:rest" + "Less than 1 values on <urn:uuid:7bfc1bd8-df75-48fa-a696-c33621f90de2>->rdf:rest" + "Less than 1 values on <urn:uuid:52376ec6-1dcf-41a6-814a-625e38c4abd6>->rdf:first" + "Less than 1 values on <urn:uuid:e5acc7a3-c847-4191-a67f-4deeddeee9e2>->rdf:first" + "Less than 1 values on <urn:uuid:52376ec6-1dcf-41a6-814a-625e38c4abd6>->rdf:rest" + "Less than 1 values on <urn:uuid:e5acc7a3-c847-4191-a67f-4deeddeee9e2>->rdf:rest" + "Less than 1 values on <urn:uuid:ad7a1e60-a6b7-4903-a1f1-863b7bc4399e>->rdf:first" + "Less than 1 values on <urn:uuid:a3667f7c-30a5-4535-8d8f-2e390aa2d612>->rdf:first" + "Less than 1 values on <urn:uuid:ad7a1e60-a6b7-4903-a1f1-863b7bc4399e>->rdf:rest" + "Less than 1 values on <urn:uuid:a3667f7c-30a5-4535-8d8f-2e390aa2d612>->rdf:rest" + "Less than 1 values on <urn:uuid:f58b9a7c-2c12-4ef4-8187-a94b148e3371>->rdf:first" + "Less than 1 values on <urn:uuid:e9a8ea8d-8735-4d6c-ad7d-c03db4c4a063>->rdf:first" + "Less than 1 values on <urn:uuid:f58b9a7c-2c12-4ef4-8187-a94b148e3371>->rdf:rest" + "Less than 1 values on <urn:uuid:e9a8ea8d-8735-4d6c-ad7d-c03db4c4a063>->rdf:rest" + "Less than 1 values on <urn:uuid:99dc7e13-0335-436d-a879-150d0525cbdf>->rdf:first" + "Less than 1 values on <urn:uuid:1eb99780-6dd7-4e0e-84d7-cf3055bff7d0>->rdf:first" + "Less than 1 values on <urn:uuid:99dc7e13-0335-436d-a879-150d0525cbdf>->rdf:rest" + "Less than 1 values on <urn:uuid:1eb99780-6dd7-4e0e-84d7-cf3055bff7d0>->rdf:rest" + "Less than 1 values on <urn:uuid:d6fc72f1-2399-4c19-b283-f3a5c92c6a8b>->rdf:first" + "Less than 1 values on <urn:uuid:d47551d1-f940-4885-8afa-25848f54b401>->rdf:first" + "Less than 1 values on <urn:uuid:d6fc72f1-2399-4c19-b283-f3a5c92c6a8b>->rdf:rest" + "Less than 1 values on <urn:uuid:d47551d1-f940-4885-8afa-25848f54b401>->rdf:rest" + "Less than 1 values on <urn:uuid:cf9bbdcc-8d0f-4c57-9f1d-95c74a559c00>->rdf:first" + "Less than 1 values on <urn:uuid:8dcd9741-0979-46ce-80b1-43c0a1dc1fad>->rdf:first" + "Less than 1 values on <urn:uuid:cf9bbdcc-8d0f-4c57-9f1d-95c74a559c00>->rdf:rest" + "Less than 1 values on <urn:uuid:8dcd9741-0979-46ce-80b1-43c0a1dc1fad>->rdf:rest" + "Less than 1 values on <urn:uuid:e8a02c26-e562-42f8-89cc-0d2459507ad6>->rdf:first" + "Less than 1 values on <urn:uuid:9d79f5f4-bb7d-4218-a96c-6d52347ae95f>->rdf:first" + "Less than 1 values on <urn:uuid:e8a02c26-e562-42f8-89cc-0d2459507ad6>->rdf:rest" + "Less than 1 values on <urn:uuid:9d79f5f4-bb7d-4218-a96c-6d52347ae95f>->rdf:rest" + "Less than 1 values on <urn:uuid:1012dbfe-60a2-4866-9778-f368a85a5726>->rdf:first" + "Less than 1 values on <urn:uuid:afb27e52-84d0-445a-a6f6-714f67df7a6f>->rdf:first" + "Less than 1 values on <urn:uuid:1012dbfe-60a2-4866-9778-f368a85a5726>->rdf:rest" + "Less than 1 values on <urn:uuid:afb27e52-84d0-445a-a6f6-714f67df7a6f>->rdf:rest" + "Less than 1 values on <urn:uuid:d5d40525-4638-4c8a-804d-16e0e175feb8>->rdf:first" + "Less than 1 values on <urn:uuid:80d8392e-509f-447d-815a-a7f469b14e8a>->rdf:first" + "Less than 1 values on <urn:uuid:d5d40525-4638-4c8a-804d-16e0e175feb8>->rdf:rest" + "Less than 1 values on <urn:uuid:80d8392e-509f-447d-815a-a7f469b14e8a>->rdf:rest" + "Less than 1 values on <urn:uuid:3d4efecd-6caa-4df0-b748-f49eeb4b42c0>->rdf:first" + "Less than 1 values on <urn:uuid:0f055da1-61cc-47b8-8c41-fa26a37d690e>->rdf:first" + "Less than 1 values on <urn:uuid:3d4efecd-6caa-4df0-b748-f49eeb4b42c0>->rdf:rest" + "Less than 1 values on <urn:uuid:0f055da1-61cc-47b8-8c41-fa26a37d690e>->rdf:rest" + "Less than 1 values on <urn:uuid:4554f885-28eb-461d-8475-084cfbe3c43c>->rdf:first" + "Less than 1 values on <urn:uuid:d8d3dabd-51f8-481a-a55e-b08723ccc328>->rdf:first" + "Less than 1 values on <urn:uuid:4554f885-28eb-461d-8475-084cfbe3c43c>->rdf:rest" + "Less than 1 values on <urn:uuid:d8d3dabd-51f8-481a-a55e-b08723ccc328>->rdf:rest" + "Less than 1 values on <urn:uuid:db535878-c0b4-41d4-9a0f-80eaabee31bd>->rdf:first" + "Less than 1 values on <urn:uuid:e81cf59b-106e-452b-96ea-7a062ebdd712>->rdf:first" + "Less than 1 values on <urn:uuid:db535878-c0b4-41d4-9a0f-80eaabee31bd>->rdf:rest" + "Less than 1 values on <urn:uuid:e81cf59b-106e-452b-96ea-7a062ebdd712>->rdf:rest" + "Less than 1 values on <urn:uuid:c6dcb1fa-4f55-4992-a450-7f1f1b2db837>->rdf:first" + "Less than 1 values on <urn:uuid:002a2fa7-bc84-4072-9c49-a765d7edfcc2>->rdf:first" + "Less than 1 values on <urn:uuid:c6dcb1fa-4f55-4992-a450-7f1f1b2db837>->rdf:rest" + "Less than 1 values on <urn:uuid:002a2fa7-bc84-4072-9c49-a765d7edfcc2>->rdf:rest" + "Less than 1 values on <urn:uuid:eae63486-6ad8-414e-a547-04ea466d4b93>->rdf:first" + "Less than 1 values on <urn:uuid:c3b23283-e054-4cb4-95bb-947d001d5ff4>->rdf:first" + "Less than 1 values on <urn:uuid:eae63486-6ad8-414e-a547-04ea466d4b93>->rdf:rest" + "Less than 1 values on <urn:uuid:c3b23283-e054-4cb4-95bb-947d001d5ff4>->rdf:rest" + "Less than 1 values on <urn:uuid:2ef117f2-58c5-4a16-ba19-f929db02c97b>->rdf:first" + "Less than 1 values on <urn:uuid:0d212516-df92-4b4f-bed6-7d89ef1845d7>->rdf:first" + "Less than 1 values on <urn:uuid:2ef117f2-58c5-4a16-ba19-f929db02c97b>->rdf:rest" + "Less than 1 values on <urn:uuid:0d212516-df92-4b4f-bed6-7d89ef1845d7>->rdf:rest" + "Less than 1 values on <urn:uuid:141f8880-ca7f-4b1f-8ddc-8dc4b077cc9f>->rdf:first" + "Less than 1 values on <urn:uuid:07cf50ff-5ac8-43d2-b045-402b50f817e5>->rdf:first" + "Less than 1 values on <urn:uuid:141f8880-ca7f-4b1f-8ddc-8dc4b077cc9f>->rdf:rest" + "Less than 1 values on <urn:uuid:07cf50ff-5ac8-43d2-b045-402b50f817e5>->rdf:rest" + "Less than 1 values on <urn:uuid:8b9f5dee-c5a3-43d3-b8b4-444f428b0205>->rdf:first" + "Less than 1 values on <urn:uuid:5c4833a5-b394-4add-888a-82e52b30d6d3>->rdf:first" + "Less than 1 values on <urn:uuid:8b9f5dee-c5a3-43d3-b8b4-444f428b0205>->rdf:rest" + "Less than 1 values on <urn:uuid:5c4833a5-b394-4add-888a-82e52b30d6d3>->rdf:rest" + "Less than 1 values on <urn:uuid:739ac050-ddff-4333-8af4-4f4a29b45a6e>->rdf:first" + "Less than 1 values on <urn:uuid:96d4825b-18b5-4e12-b0f2-23f9483b8c17>->rdf:first" + "Less than 1 values on <urn:uuid:739ac050-ddff-4333-8af4-4f4a29b45a6e>->rdf:rest" + "Less than 1 values on <urn:uuid:96d4825b-18b5-4e12-b0f2-23f9483b8c17>->rdf:rest" + "Less than 1 values on <urn:uuid:5ff79eae-7d0a-4ab0-b0c1-74c523d460a8>->rdf:first" + "Less than 1 values on <urn:uuid:cd637661-71d1-4925-b4fd-bb81f35b1834>->rdf:first" + "Less than 1 values on <urn:uuid:5ff79eae-7d0a-4ab0-b0c1-74c523d460a8>->rdf:rest" + "Less than 1 values on <urn:uuid:cd637661-71d1-4925-b4fd-bb81f35b1834>->rdf:rest" + "Less than 1 values on <urn:uuid:66442849-fbf7-4146-a750-e6b00eab015b>->rdf:first" + "Less than 1 values on <urn:uuid:84657d13-9735-483c-b726-cb4e5e7b46e4>->rdf:first" + "Less than 1 values on <urn:uuid:66442849-fbf7-4146-a750-e6b00eab015b>->rdf:rest" + "Less than 1 values on <urn:uuid:84657d13-9735-483c-b726-cb4e5e7b46e4>->rdf:rest" + "Less than 1 values on <urn:uuid:6ee232fe-e534-409a-9499-15cae055f596>->rdf:first" + "Less than 1 values on <urn:uuid:1f7f4586-afe8-4bb8-8719-930fac9f4755>->rdf:first" + "Less than 1 values on <urn:uuid:6ee232fe-e534-409a-9499-15cae055f596>->rdf:rest" + "Less than 1 values on <urn:uuid:1f7f4586-afe8-4bb8-8719-930fac9f4755>->rdf:rest" + "Less than 1 values on <urn:uuid:8974a686-95f3-448b-9eb0-8e028ff263fb>->rdf:first" + "Less than 1 values on <urn:uuid:d541d869-b628-4e9a-a490-d123c5d60e8f>->rdf:first" + "Less than 1 values on <urn:uuid:8974a686-95f3-448b-9eb0-8e028ff263fb>->rdf:rest" + "Less than 1 values on <urn:uuid:d541d869-b628-4e9a-a490-d123c5d60e8f>->rdf:rest" + "Less than 1 values on <urn:uuid:501ead2b-7704-41ba-accb-1a33a6d8df15>->rdf:first" + "Less than 1 values on <urn:uuid:af238321-6de8-4636-8843-e349752f2935>->rdf:first" + "Less than 1 values on <urn:uuid:501ead2b-7704-41ba-accb-1a33a6d8df15>->rdf:rest" + "Less than 1 values on <urn:uuid:af238321-6de8-4636-8843-e349752f2935>->rdf:rest" + "Less than 1 values on <urn:uuid:ed665aa5-cd4e-46c7-9dbe-1e3cf1ec9452>->rdf:first" + "Less than 1 values on <urn:uuid:74a4eb82-43a2-4c77-bc68-78e9814f060b>->rdf:first" + "Less than 1 values on <urn:uuid:ed665aa5-cd4e-46c7-9dbe-1e3cf1ec9452>->rdf:rest" + "Less than 1 values on <urn:uuid:74a4eb82-43a2-4c77-bc68-78e9814f060b>->rdf:rest" + "Less than 1 values on <urn:uuid:7bfcd441-9935-4842-a675-92b3dcfc04ab>->rdf:first" + "Less than 1 values on <urn:uuid:c889c26c-bae6-4b5d-8c14-c419179bbd88>->rdf:first" + "Less than 1 values on <urn:uuid:7bfcd441-9935-4842-a675-92b3dcfc04ab>->rdf:rest" + "Less than 1 values on <urn:uuid:c889c26c-bae6-4b5d-8c14-c419179bbd88>->rdf:rest" + "Less than 1 values on <urn:uuid:e28f2764-4717-48d1-af4d-a025a262c75b>->rdf:first" + "Less than 1 values on <urn:uuid:ad6a73a4-9a3a-4154-b445-447f097d8d51>->rdf:first" + "Less than 1 values on <urn:uuid:e28f2764-4717-48d1-af4d-a025a262c75b>->rdf:rest" + "Less than 1 values on <urn:uuid:ad6a73a4-9a3a-4154-b445-447f097d8d51>->rdf:rest" + "Less than 1 values on <urn:uuid:a0268f4b-c1f1-4db8-a5ef-85ac40c3592a>->rdf:first" + "Less than 1 values on <urn:uuid:908dc400-efdd-44f2-a4b0-428abf72a88f>->rdf:first" + "Less than 1 values on <urn:uuid:a0268f4b-c1f1-4db8-a5ef-85ac40c3592a>->rdf:rest" + "Less than 1 values on <urn:uuid:908dc400-efdd-44f2-a4b0-428abf72a88f>->rdf:rest" + "Less than 1 values on <urn:uuid:501cd48e-77ae-4f09-8746-3bde8af045f9>->rdf:first" + "Less than 1 values on <urn:uuid:adf4e46b-8f23-4dda-b85b-146b4a059e01>->rdf:first" + "Less than 1 values on <urn:uuid:501cd48e-77ae-4f09-8746-3bde8af045f9>->rdf:rest" + "Less than 1 values on <urn:uuid:adf4e46b-8f23-4dda-b85b-146b4a059e01>->rdf:rest" + "Less than 1 values on <urn:uuid:957f7e2d-9de8-4e28-b36c-7b78823fb2e5>->rdf:first" + "Less than 1 values on <urn:uuid:8198d802-de7a-4cfc-9dea-0bf135a8421e>->rdf:first" + "Less than 1 values on <urn:uuid:957f7e2d-9de8-4e28-b36c-7b78823fb2e5>->rdf:rest" + "Less than 1 values on <urn:uuid:8198d802-de7a-4cfc-9dea-0bf135a8421e>->rdf:rest" + "Less than 1 values on <urn:uuid:5a7b0cee-18f9-4d96-b7fc-aa0680aab6a4>->rdf:first" + "Less than 1 values on <urn:uuid:566da207-be3e-45f1-8e60-18a51f0c7e02>->rdf:first" + "Less than 1 values on <urn:uuid:5a7b0cee-18f9-4d96-b7fc-aa0680aab6a4>->rdf:rest" + "Less than 1 values on <urn:uuid:566da207-be3e-45f1-8e60-18a51f0c7e02>->rdf:rest" + "Less than 1 values on <urn:uuid:7786bdc0-6540-445d-b1fe-297fcc8676b5>->rdf:first" + "Less than 1 values on <urn:uuid:cfd7711d-73f6-4c49-a893-f0de95ed805d>->rdf:first" + "Less than 1 values on <urn:uuid:7786bdc0-6540-445d-b1fe-297fcc8676b5>->rdf:rest" + "Less than 1 values on <urn:uuid:cfd7711d-73f6-4c49-a893-f0de95ed805d>->rdf:rest" + "Less than 1 values on <urn:uuid:4938531d-6a55-481b-9925-d0870c9386df>->rdf:first" + "Less than 1 values on <urn:uuid:56584822-db86-4a89-8d1e-4f7f58c5e163>->rdf:first" + "Less than 1 values on <urn:uuid:4938531d-6a55-481b-9925-d0870c9386df>->rdf:rest" + "Less than 1 values on <urn:uuid:56584822-db86-4a89-8d1e-4f7f58c5e163>->rdf:rest" + "Less than 1 values on <urn:uuid:c9fe1107-48ef-4bb1-ae69-c16a66736208>->rdf:first" + "Less than 1 values on <urn:uuid:7119129c-ea4c-4c95-9aed-df0527bb1dcf>->rdf:first" + "Less than 1 values on <urn:uuid:c9fe1107-48ef-4bb1-ae69-c16a66736208>->rdf:rest" + "Less than 1 values on <urn:uuid:7119129c-ea4c-4c95-9aed-df0527bb1dcf>->rdf:rest" + "Less than 1 values on <urn:uuid:fc158863-3bb8-45b4-8257-a0e1d854806e>->rdf:first" + "Less than 1 values on <urn:uuid:1f7287e9-71a6-4ff7-9768-346a331e80fd>->rdf:first" + "Less than 1 values on <urn:uuid:fc158863-3bb8-45b4-8257-a0e1d854806e>->rdf:rest" + "Less than 1 values on <urn:uuid:1f7287e9-71a6-4ff7-9768-346a331e80fd>->rdf:rest" + "Less than 1 values on <urn:uuid:0a178d9b-e27e-432f-8483-cd9834947d97>->rdf:first" + "Less than 1 values on <urn:uuid:fc6a79f4-3b41-4be8-897f-9b6b950dfeb9>->rdf:first" + "Less than 1 values on <urn:uuid:0a178d9b-e27e-432f-8483-cd9834947d97>->rdf:rest" + "Less than 1 values on <urn:uuid:fc6a79f4-3b41-4be8-897f-9b6b950dfeb9>->rdf:rest" + "Less than 1 values on <urn:uuid:0a13dcd6-4018-4787-adfd-c8259823c058>->rdf:first" + "Less than 1 values on <urn:uuid:905e628f-fa47-4b72-9f76-9cbe171a4da9>->rdf:first" + "Less than 1 values on <urn:uuid:0a13dcd6-4018-4787-adfd-c8259823c058>->rdf:rest" + "Less than 1 values on <urn:uuid:905e628f-fa47-4b72-9f76-9cbe171a4da9>->rdf:rest" + "Less than 1 values on <urn:uuid:b07ea640-d092-4051-83d6-4c60f49360d9>->rdf:first" + "Less than 1 values on <urn:uuid:9c9a514a-5247-44d8-b5d4-98b4b44a2e19>->rdf:first" + "Less than 1 values on <urn:uuid:b07ea640-d092-4051-83d6-4c60f49360d9>->rdf:rest" + "Less than 1 values on <urn:uuid:9c9a514a-5247-44d8-b5d4-98b4b44a2e19>->rdf:rest" + "Less than 1 values on <urn:uuid:036d0c94-4a07-4286-94ac-1116eef0cc52>->rdf:first" + "Less than 1 values on <urn:uuid:10bfe567-4ead-4ce3-89e2-42df9f22aea9>->rdf:first" + "Less than 1 values on <urn:uuid:036d0c94-4a07-4286-94ac-1116eef0cc52>->rdf:rest" + "Less than 1 values on <urn:uuid:10bfe567-4ead-4ce3-89e2-42df9f22aea9>->rdf:rest" + "Less than 1 values on <urn:uuid:63866b29-a379-4841-95df-72d9148359be>->rdf:first" + "Less than 1 values on <urn:uuid:89b7d92a-99c6-4b7a-8533-4448713e7d3a>->rdf:first" + "Less than 1 values on <urn:uuid:63866b29-a379-4841-95df-72d9148359be>->rdf:rest" + "Less than 1 values on <urn:uuid:89b7d92a-99c6-4b7a-8533-4448713e7d3a>->rdf:rest" + "Less than 1 values on <urn:uuid:7cc22b5b-9903-40b9-a70e-a30db7bc9a49>->rdf:first" + "Less than 1 values on <urn:uuid:3e80b2c2-f0d6-40b8-a27d-f54e77746750>->rdf:first" + "Less than 1 values on <urn:uuid:7cc22b5b-9903-40b9-a70e-a30db7bc9a49>->rdf:rest" + "Less than 1 values on <urn:uuid:3e80b2c2-f0d6-40b8-a27d-f54e77746750>->rdf:rest" + "Less than 1 values on <urn:uuid:73a013e2-a88d-44d0-be21-d69bc67230a3>->rdf:first" + "Less than 1 values on <urn:uuid:4cbc0742-fbda-4d1a-802b-ffe96a2c2d41>->rdf:first" + "Less than 1 values on <urn:uuid:73a013e2-a88d-44d0-be21-d69bc67230a3>->rdf:rest" + "Less than 1 values on <urn:uuid:4cbc0742-fbda-4d1a-802b-ffe96a2c2d41>->rdf:rest" + "Less than 1 values on <urn:uuid:f4a97fed-5e4b-4bff-834e-3fa82050e931>->rdf:first" + "Less than 1 values on <urn:uuid:01d631bd-2109-4379-80e1-e12ac64f2dff>->rdf:first" + "Less than 1 values on <urn:uuid:f4a97fed-5e4b-4bff-834e-3fa82050e931>->rdf:rest" + "Less than 1 values on <urn:uuid:01d631bd-2109-4379-80e1-e12ac64f2dff>->rdf:rest" + "Less than 1 values on <urn:uuid:b65c9404-0fdb-42a8-b3ef-081f253341a6>->rdf:first" + "Less than 1 values on <urn:uuid:74dbf591-ec41-42fd-9b4e-0b0b12c6aa1a>->rdf:first" + "Less than 1 values on <urn:uuid:b65c9404-0fdb-42a8-b3ef-081f253341a6>->rdf:rest" + "Less than 1 values on <urn:uuid:74dbf591-ec41-42fd-9b4e-0b0b12c6aa1a>->rdf:rest" + "Less than 1 values on <urn:uuid:2f762c7e-52ac-4434-ab9c-9c36978d5b19>->rdf:first" + "Less than 1 values on <urn:uuid:616fdc6b-8e56-4130-b347-a99e046c6309>->rdf:first" + "Less than 1 values on <urn:uuid:2f762c7e-52ac-4434-ab9c-9c36978d5b19>->rdf:rest" + "Less than 1 values on <urn:uuid:616fdc6b-8e56-4130-b347-a99e046c6309>->rdf:rest" + "Less than 1 values on <urn:uuid:c78b788a-0eb7-4a4a-9e63-3127ec49505c>->rdf:first" + "Less than 1 values on <urn:uuid:12ff5e1a-5369-4a48-8a68-d2e1b5d7dc13>->rdf:first" + "Less than 1 values on <urn:uuid:c78b788a-0eb7-4a4a-9e63-3127ec49505c>->rdf:rest" + "Less than 1 values on <urn:uuid:12ff5e1a-5369-4a48-8a68-d2e1b5d7dc13>->rdf:rest" + "Less than 1 values on <urn:uuid:dfcc026a-e0e2-4f01-b5e9-f5bc64097841>->rdf:first" + "Less than 1 values on <urn:uuid:0f3605d0-954f-4130-897b-b7f1bd20cb6c>->rdf:first" + "Less than 1 values on <urn:uuid:dfcc026a-e0e2-4f01-b5e9-f5bc64097841>->rdf:rest" + "Less than 1 values on <urn:uuid:0f3605d0-954f-4130-897b-b7f1bd20cb6c>->rdf:rest" + "Less than 1 values on <urn:uuid:eec64efb-fce2-4fa3-9e33-f886bd33a5dc>->rdf:first" + "Less than 1 values on <urn:uuid:5dfffd4f-1ae0-4ff1-adf8-aec9529b612d>->rdf:first" + "Less than 1 values on <urn:uuid:eec64efb-fce2-4fa3-9e33-f886bd33a5dc>->rdf:rest" + "Less than 1 values on <urn:uuid:5dfffd4f-1ae0-4ff1-adf8-aec9529b612d>->rdf:rest" + "Less than 1 values on <urn:uuid:97dd979b-42b5-4576-8e7e-664137495723>->rdf:first" + "Less than 1 values on <urn:uuid:fe99da5f-f784-415c-b45d-ad6c98ba023f>->rdf:first" + "Less than 1 values on <urn:uuid:97dd979b-42b5-4576-8e7e-664137495723>->rdf:rest" + "Less than 1 values on <urn:uuid:fe99da5f-f784-415c-b45d-ad6c98ba023f>->rdf:rest" + "Less than 1 values on <urn:uuid:cbed4529-9c7e-4bd7-af19-1274fad6968f>->rdf:first" + "Less than 1 values on <urn:uuid:8ae88552-d4ac-4cde-8f82-3dd1718b398a>->rdf:first" + "Less than 1 values on <urn:uuid:cbed4529-9c7e-4bd7-af19-1274fad6968f>->rdf:rest" + "Less than 1 values on <urn:uuid:8ae88552-d4ac-4cde-8f82-3dd1718b398a>->rdf:rest" + "Less than 1 values on <urn:uuid:49175f1f-72e5-4cb3-9188-2d3d60125ca7>->rdf:first" + "Less than 1 values on <urn:uuid:1378ab3c-6c26-450c-b79a-2acb4379a6e3>->rdf:first" + "Less than 1 values on <urn:uuid:49175f1f-72e5-4cb3-9188-2d3d60125ca7>->rdf:rest" + "Less than 1 values on <urn:uuid:1378ab3c-6c26-450c-b79a-2acb4379a6e3>->rdf:rest" + "Less than 1 values on <urn:uuid:79360e32-f92b-4ab7-9655-1cb750852c9a>->rdf:first" + "Less than 1 values on <urn:uuid:2c77d2fb-37ec-4338-94ec-cc1dc84ab103>->rdf:first" + "Less than 1 values on <urn:uuid:79360e32-f92b-4ab7-9655-1cb750852c9a>->rdf:rest" + "Less than 1 values on <urn:uuid:2c77d2fb-37ec-4338-94ec-cc1dc84ab103>->rdf:rest" + "Less than 1 values on <urn:uuid:a1cb611c-b9ed-4154-b5e6-8bc789809230>->rdf:first" + "Less than 1 values on <urn:uuid:d59f2c20-4538-45ef-a943-c55019d0ded1>->rdf:first" + "Less than 1 values on <urn:uuid:a1cb611c-b9ed-4154-b5e6-8bc789809230>->rdf:rest" + "Less than 1 values on <urn:uuid:d59f2c20-4538-45ef-a943-c55019d0ded1>->rdf:rest" + "Less than 1 values on <urn:uuid:bc48b9ac-22cf-4606-a607-37f108cfae63>->rdf:first" + "Less than 1 values on <urn:uuid:a02c629c-9053-434c-80e7-686aff9fcc4c>->rdf:first" + "Less than 1 values on <urn:uuid:bc48b9ac-22cf-4606-a607-37f108cfae63>->rdf:rest" + "Less than 1 values on <urn:uuid:a02c629c-9053-434c-80e7-686aff9fcc4c>->rdf:rest" + "Less than 1 values on <urn:uuid:419290e2-7984-42d6-8f29-d2ec68063815>->rdf:first" + "Less than 1 values on <urn:uuid:9d24e455-7082-4d39-8a19-d7aef1e9222c>->rdf:first" + "Less than 1 values on <urn:uuid:419290e2-7984-42d6-8f29-d2ec68063815>->rdf:rest" + "Less than 1 values on <urn:uuid:9d24e455-7082-4d39-8a19-d7aef1e9222c>->rdf:rest" + "Less than 1 values on <urn:uuid:34c89188-bda0-4fe6-a77e-28190079cb2f>->rdf:first" + "Less than 1 values on <urn:uuid:110c798d-8331-4424-a348-09e84408835d>->rdf:first" + "Less than 1 values on <urn:uuid:34c89188-bda0-4fe6-a77e-28190079cb2f>->rdf:rest" + "Less than 1 values on <urn:uuid:110c798d-8331-4424-a348-09e84408835d>->rdf:rest" + "Less than 1 values on <urn:uuid:96441b96-045c-45b7-920a-e34d93392352>->rdf:first" + "Less than 1 values on <urn:uuid:697b25e5-1444-4002-9222-23145113b2a0>->rdf:first" + "Less than 1 values on <urn:uuid:96441b96-045c-45b7-920a-e34d93392352>->rdf:rest" + "Less than 1 values on <urn:uuid:697b25e5-1444-4002-9222-23145113b2a0>->rdf:rest" + "Less than 1 values on <urn:uuid:0039e402-294e-4ac0-88b0-5a5879749e05>->rdf:first" + "Less than 1 values on <urn:uuid:dce773b2-0cee-47aa-9132-bc05eef58975>->rdf:first" + "Less than 1 values on <urn:uuid:0039e402-294e-4ac0-88b0-5a5879749e05>->rdf:rest" + "Less than 1 values on <urn:uuid:dce773b2-0cee-47aa-9132-bc05eef58975>->rdf:rest" + "Less than 1 values on <urn:uuid:8402ebf0-1db1-4710-a8d8-ec248cb7b64c>->rdf:first" + "Less than 1 values on <urn:uuid:39d431e4-8742-4dd0-aa7e-f780d413b613>->rdf:first" + "Less than 1 values on <urn:uuid:8402ebf0-1db1-4710-a8d8-ec248cb7b64c>->rdf:rest" + "Less than 1 values on <urn:uuid:39d431e4-8742-4dd0-aa7e-f780d413b613>->rdf:rest" + "Less than 1 values on <urn:uuid:a3f7d124-0c43-4322-90ca-37501a015c05>->rdf:first" + "Less than 1 values on <urn:uuid:8f7fbde8-0d12-4532-b51a-abfeb05f09dc>->rdf:first" + "Less than 1 values on <urn:uuid:a3f7d124-0c43-4322-90ca-37501a015c05>->rdf:rest" + "Less than 1 values on <urn:uuid:8f7fbde8-0d12-4532-b51a-abfeb05f09dc>->rdf:rest" + "Less than 1 values on <urn:uuid:3fe3d04d-e964-4a7d-8949-9a1c7fee8d80>->rdf:first" + "Less than 1 values on <urn:uuid:c7b692c7-fc26-433e-a130-3997e1187bbd>->rdf:first" + "Less than 1 values on <urn:uuid:3fe3d04d-e964-4a7d-8949-9a1c7fee8d80>->rdf:rest" + "Less than 1 values on <urn:uuid:c7b692c7-fc26-433e-a130-3997e1187bbd>->rdf:rest" + "Less than 1 values on <urn:uuid:4165a9f3-8548-443e-b7ef-c3bdce7aa407>->rdf:first" + "Less than 1 values on <urn:uuid:6d2eb216-41d1-4a75-899a-3315959ce4c0>->rdf:first" + "Less than 1 values on <urn:uuid:4165a9f3-8548-443e-b7ef-c3bdce7aa407>->rdf:rest" + "Less than 1 values on <urn:uuid:6d2eb216-41d1-4a75-899a-3315959ce4c0>->rdf:rest" + "Less than 1 values on <urn:uuid:5c9b57e8-1a8a-44ca-8080-848cc6fed6d9>->rdf:first" + "Less than 1 values on <urn:uuid:d53d4ad1-ba1a-4bb1-93e4-6d0e69b8b0d0>->rdf:first" + "Less than 1 values on <urn:uuid:5c9b57e8-1a8a-44ca-8080-848cc6fed6d9>->rdf:rest" + "Less than 1 values on <urn:uuid:d53d4ad1-ba1a-4bb1-93e4-6d0e69b8b0d0>->rdf:rest" + "Less than 1 values on <urn:uuid:946b77ef-d4ba-43c3-a536-9fd168f7cb15>->rdf:first" + "Less than 1 values on <urn:uuid:5727cb4d-637e-424a-886a-a92e8a68792e>->rdf:first" + "Less than 1 values on <urn:uuid:946b77ef-d4ba-43c3-a536-9fd168f7cb15>->rdf:rest" + "Less than 1 values on <urn:uuid:5727cb4d-637e-424a-886a-a92e8a68792e>->rdf:rest" + "Less than 1 values on <urn:uuid:79305e6b-baeb-44e8-b485-829bc6090091>->rdf:first" + "Less than 1 values on <urn:uuid:211d29e0-436b-4c8a-a7fc-09960ff2bf6f>->rdf:first" + "Less than 1 values on <urn:uuid:79305e6b-baeb-44e8-b485-829bc6090091>->rdf:rest" + "Less than 1 values on <urn:uuid:211d29e0-436b-4c8a-a7fc-09960ff2bf6f>->rdf:rest" + "Less than 1 values on <urn:uuid:232613ed-19cd-4dd7-9c72-3e21620f4add>->rdf:first" + "Less than 1 values on <urn:uuid:a3669cbc-2aba-4bd6-91b4-9449ee57e85a>->rdf:first" + "Less than 1 values on <urn:uuid:232613ed-19cd-4dd7-9c72-3e21620f4add>->rdf:rest" + "Less than 1 values on <urn:uuid:a3669cbc-2aba-4bd6-91b4-9449ee57e85a>->rdf:rest" + "Less than 1 values on <urn:uuid:0d45f580-1eaa-4459-a991-d91ef0f36d5a>->rdf:first" + "Less than 1 values on <urn:uuid:0243300e-8615-40c3-905a-ec16f3268ca8>->rdf:first" + "Less than 1 values on <urn:uuid:0d45f580-1eaa-4459-a991-d91ef0f36d5a>->rdf:rest" + "Less than 1 values on <urn:uuid:0243300e-8615-40c3-905a-ec16f3268ca8>->rdf:rest" + "Less than 1 values on <urn:uuid:43fabba8-3c95-442e-83d9-f713a81f9400>->rdf:first" + "Less than 1 values on <urn:uuid:a763d179-99e0-416c-8533-b8e762ca5e49>->rdf:first" + "Less than 1 values on <urn:uuid:43fabba8-3c95-442e-83d9-f713a81f9400>->rdf:rest" + "Less than 1 values on <urn:uuid:a763d179-99e0-416c-8533-b8e762ca5e49>->rdf:rest" + "Less than 1 values on <urn:uuid:10e7d6bc-a15d-4f5b-ad72-43815be8a42f>->rdf:first" + "Less than 1 values on <urn:uuid:4cf20076-3dc5-4d99-ab65-209cb7daf4b8>->rdf:first" + "Less than 1 values on <urn:uuid:10e7d6bc-a15d-4f5b-ad72-43815be8a42f>->rdf:rest" + "Less than 1 values on <urn:uuid:4cf20076-3dc5-4d99-ab65-209cb7daf4b8>->rdf:rest" + "Less than 1 values on <urn:uuid:e51c2a9a-716e-4a6f-9e43-169dacd0169d>->rdf:first" + "Less than 1 values on <urn:uuid:1a1f352f-c2bb-4d81-8dca-0c213f6da148>->rdf:first" + "Less than 1 values on <urn:uuid:e51c2a9a-716e-4a6f-9e43-169dacd0169d>->rdf:rest" + "Less than 1 values on <urn:uuid:1a1f352f-c2bb-4d81-8dca-0c213f6da148>->rdf:rest" + "Less than 1 values on <urn:uuid:b3e06292-fe42-411e-81e5-ac4a27849341>->rdf:first" + "Less than 1 values on <urn:uuid:2ef91923-c928-4094-8952-de72b1624344>->rdf:first" + "Less than 1 values on <urn:uuid:b3e06292-fe42-411e-81e5-ac4a27849341>->rdf:rest" + "Less than 1 values on <urn:uuid:2ef91923-c928-4094-8952-de72b1624344>->rdf:rest" + "Less than 1 values on <urn:uuid:f900a6e2-1227-42cc-a735-6268ed2976a2>->rdf:first" + "Less than 1 values on <urn:uuid:b76c4668-5409-4b7b-b609-c251f04f9fc0>->rdf:first" + "Less than 1 values on <urn:uuid:f900a6e2-1227-42cc-a735-6268ed2976a2>->rdf:rest" + "Less than 1 values on <urn:uuid:b76c4668-5409-4b7b-b609-c251f04f9fc0>->rdf:rest" + "Less than 1 values on <urn:uuid:087a31cb-9634-42fa-9797-642cb5d19789>->rdf:first" + "Less than 1 values on <urn:uuid:2e04982c-f04b-4fce-9942-72a65f47cb55>->rdf:first" + "Less than 1 values on <urn:uuid:087a31cb-9634-42fa-9797-642cb5d19789>->rdf:rest" + "Less than 1 values on <urn:uuid:2e04982c-f04b-4fce-9942-72a65f47cb55>->rdf:rest" + "Less than 1 values on <urn:uuid:cc29cd17-c96e-4146-b845-e4b4b13f0310>->rdf:first" + "Less than 1 values on <urn:uuid:a5759a20-2138-4dd5-8bc8-3aa25cae17bc>->rdf:first" + "Less than 1 values on <urn:uuid:cc29cd17-c96e-4146-b845-e4b4b13f0310>->rdf:rest" + "Less than 1 values on <urn:uuid:a5759a20-2138-4dd5-8bc8-3aa25cae17bc>->rdf:rest" + "Less than 1 values on <urn:uuid:7105b292-edb9-43b8-90bd-a4e8eb8ac95a>->rdf:first" + "Less than 1 values on <urn:uuid:e3ed954b-9703-4492-a6f8-72fd2c25c48c>->rdf:first" + "Less than 1 values on <urn:uuid:7105b292-edb9-43b8-90bd-a4e8eb8ac95a>->rdf:rest" + "Less than 1 values on <urn:uuid:e3ed954b-9703-4492-a6f8-72fd2c25c48c>->rdf:rest" + "Less than 1 values on <urn:uuid:17461c3f-c284-4b6d-91af-08d8a5bb03f8>->rdf:first" + "Less than 1 values on <urn:uuid:fc83f764-d140-4e5a-93ca-bbe2bc522e34>->rdf:first" + "Less than 1 values on <urn:uuid:17461c3f-c284-4b6d-91af-08d8a5bb03f8>->rdf:rest" + "Less than 1 values on <urn:uuid:fc83f764-d140-4e5a-93ca-bbe2bc522e34>->rdf:rest" + "Less than 1 values on <urn:uuid:2869ac16-3e1a-49cd-aa7b-a72da02f3c79>->rdf:first" + "Less than 1 values on <urn:uuid:343f01a8-53a6-41b6-91d3-e2d717a52f7e>->rdf:first" + "Less than 1 values on <urn:uuid:2869ac16-3e1a-49cd-aa7b-a72da02f3c79>->rdf:rest" + "Less than 1 values on <urn:uuid:343f01a8-53a6-41b6-91d3-e2d717a52f7e>->rdf:rest" + "Less than 1 values on <urn:uuid:08b3d898-c618-41ca-b513-c2be9d02849c>->rdf:first" + "Less than 1 values on <urn:uuid:78e3c6b4-9733-426c-8757-6ea237ce105a>->rdf:first" + "Less than 1 values on <urn:uuid:08b3d898-c618-41ca-b513-c2be9d02849c>->rdf:rest" + "Less than 1 values on <urn:uuid:78e3c6b4-9733-426c-8757-6ea237ce105a>->rdf:rest" + "Less than 1 values on <urn:uuid:8497d0bc-0ed5-46fd-93cd-a141cee6041e>->rdf:first" + "Less than 1 values on <urn:uuid:dafadfdb-aae0-4daa-9195-f85fae232d92>->rdf:first" + "Less than 1 values on <urn:uuid:8497d0bc-0ed5-46fd-93cd-a141cee6041e>->rdf:rest" + "Less than 1 values on <urn:uuid:dafadfdb-aae0-4daa-9195-f85fae232d92>->rdf:rest" + "Less than 1 values on <urn:uuid:d6a96d8a-5d2f-4abd-aec2-ecc17b1d2b19>->rdf:first" + "Less than 1 values on <urn:uuid:f813167b-73e8-4a08-8642-40b87a8b1140>->rdf:first" + "Less than 1 values on <urn:uuid:d6a96d8a-5d2f-4abd-aec2-ecc17b1d2b19>->rdf:rest" + "Less than 1 values on <urn:uuid:f813167b-73e8-4a08-8642-40b87a8b1140>->rdf:rest" + "Less than 1 values on <urn:uuid:92eb8064-54de-498e-b32f-3509247e99b1>->rdf:first" + "Less than 1 values on <urn:uuid:ea28d837-3993-4166-ab3d-aceed0611354>->rdf:first" + "Less than 1 values on <urn:uuid:92eb8064-54de-498e-b32f-3509247e99b1>->rdf:rest" + "Less than 1 values on <urn:uuid:ea28d837-3993-4166-ab3d-aceed0611354>->rdf:rest" + "Less than 1 values on <urn:uuid:34648d20-a5b8-4ee7-9586-40efafb43f50>->rdf:first" + "Less than 1 values on <urn:uuid:a5007b67-532b-4b42-8be8-2004cd4e1217>->rdf:first" + "Less than 1 values on <urn:uuid:34648d20-a5b8-4ee7-9586-40efafb43f50>->rdf:rest" + "Less than 1 values on <urn:uuid:a5007b67-532b-4b42-8be8-2004cd4e1217>->rdf:rest" + "Less than 1 values on <urn:uuid:b4843a83-39df-4cf0-892f-f04a6da1f8e8>->rdf:first" + "Less than 1 values on <urn:uuid:dc1a7d14-3a99-4651-bcf0-5cf40b498b26>->rdf:first" + "Less than 1 values on <urn:uuid:b4843a83-39df-4cf0-892f-f04a6da1f8e8>->rdf:rest" + "Less than 1 values on <urn:uuid:dc1a7d14-3a99-4651-bcf0-5cf40b498b26>->rdf:rest" + "Less than 1 values on <urn:uuid:2d6e4afc-3705-41f6-81cf-d24666119347>->rdf:first" + "Less than 1 values on <urn:uuid:c9b80536-64b2-463a-811c-283225833fa9>->rdf:first" + "Less than 1 values on <urn:uuid:2d6e4afc-3705-41f6-81cf-d24666119347>->rdf:rest" + "Less than 1 values on <urn:uuid:c9b80536-64b2-463a-811c-283225833fa9>->rdf:rest" + "Less than 1 values on <urn:uuid:d1b4e1e8-3033-4894-b6af-3b2387489e43>->rdf:first" + "Less than 1 values on <urn:uuid:c7117e0f-74e6-4d62-a7b0-02c83ffedbe1>->rdf:first" + "Less than 1 values on <urn:uuid:d1b4e1e8-3033-4894-b6af-3b2387489e43>->rdf:rest" + "Less than 1 values on <urn:uuid:c7117e0f-74e6-4d62-a7b0-02c83ffedbe1>->rdf:rest" + "Less than 1 values on <urn:uuid:df78cb77-e3d3-4a4e-aa8f-effa9e158eb9>->rdf:first" + "Less than 1 values on <urn:uuid:53d930f3-a334-4e95-a3f9-b2adda37aa3e>->rdf:first" + "Less than 1 values on <urn:uuid:df78cb77-e3d3-4a4e-aa8f-effa9e158eb9>->rdf:rest" + "Less than 1 values on <urn:uuid:53d930f3-a334-4e95-a3f9-b2adda37aa3e>->rdf:rest" + "Less than 1 values on <urn:uuid:a054e9ce-12c0-4bfe-8228-918eb34ebdbc>->rdf:first" + "Less than 1 values on <urn:uuid:504b7ee6-b364-432a-8b6c-779ab4c5c4cb>->rdf:first" + "Less than 1 values on <urn:uuid:a054e9ce-12c0-4bfe-8228-918eb34ebdbc>->rdf:rest" + "Less than 1 values on <urn:uuid:504b7ee6-b364-432a-8b6c-779ab4c5c4cb>->rdf:rest" + "Less than 1 values on <urn:uuid:ad04bdc5-d6e0-4144-acb3-7722f60fbc45>->rdf:first" + "Less than 1 values on <urn:uuid:1cb9c410-3a0a-436f-809c-99e939ad8e6a>->rdf:first" + "Less than 1 values on <urn:uuid:ad04bdc5-d6e0-4144-acb3-7722f60fbc45>->rdf:rest" + "Less than 1 values on <urn:uuid:1cb9c410-3a0a-436f-809c-99e939ad8e6a>->rdf:rest" + "Less than 1 values on <urn:uuid:48ee8f69-ab79-4b21-8f90-975f42c08633>->rdf:first" + "Less than 1 values on <urn:uuid:9ad2d407-b289-4e79-94d8-d53ae7a36b47>->rdf:first" + "Less than 1 values on <urn:uuid:48ee8f69-ab79-4b21-8f90-975f42c08633>->rdf:rest" + "Less than 1 values on <urn:uuid:9ad2d407-b289-4e79-94d8-d53ae7a36b47>->rdf:rest" + "Less than 1 values on <urn:uuid:84d1432d-4215-4d48-85c1-eae07de564ae>->rdf:first" + "Less than 1 values on <urn:uuid:07166646-98d3-43c2-92e9-62efbb3c93ac>->rdf:first" + "Less than 1 values on <urn:uuid:84d1432d-4215-4d48-85c1-eae07de564ae>->rdf:rest" + "Less than 1 values on <urn:uuid:07166646-98d3-43c2-92e9-62efbb3c93ac>->rdf:rest" + "Less than 1 values on <urn:uuid:6095fd94-dc0a-4e11-af3b-7d40c6fcd8cd>->rdf:first" + "Less than 1 values on <urn:uuid:61078643-f180-4217-81a9-dff46ce9c398>->rdf:first" + "Less than 1 values on <urn:uuid:6095fd94-dc0a-4e11-af3b-7d40c6fcd8cd>->rdf:rest" + "Less than 1 values on <urn:uuid:61078643-f180-4217-81a9-dff46ce9c398>->rdf:rest" + "Less than 1 values on <urn:uuid:4951e768-690d-41af-bb2b-68df479b52e1>->rdf:first" + "Less than 1 values on <urn:uuid:916a531f-2d4c-471a-b8d7-64baa4fda3ca>->rdf:first" + "Less than 1 values on <urn:uuid:4951e768-690d-41af-bb2b-68df479b52e1>->rdf:rest" + "Less than 1 values on <urn:uuid:916a531f-2d4c-471a-b8d7-64baa4fda3ca>->rdf:rest" + "Less than 1 values on <urn:uuid:557d07f0-dbec-4e09-a7d5-53e3f6a5ac70>->rdf:first" + "Less than 1 values on <urn:uuid:8e39f6ff-6fcd-4d57-a1ff-9caae5bcfb96>->rdf:first" + "Less than 1 values on <urn:uuid:557d07f0-dbec-4e09-a7d5-53e3f6a5ac70>->rdf:rest" + "Less than 1 values on <urn:uuid:8e39f6ff-6fcd-4d57-a1ff-9caae5bcfb96>->rdf:rest" + "Less than 1 values on <urn:uuid:19203254-c14c-4072-ad00-a0f5b643967d>->rdf:first" + "Less than 1 values on <urn:uuid:89691371-6a64-460e-8459-627c7eb0a822>->rdf:first" + "Less than 1 values on <urn:uuid:19203254-c14c-4072-ad00-a0f5b643967d>->rdf:rest" + "Less than 1 values on <urn:uuid:89691371-6a64-460e-8459-627c7eb0a822>->rdf:rest" + "Less than 1 values on <urn:uuid:bb49138d-5033-475a-b53c-c009e0709a86>->rdf:first" + "Less than 1 values on <urn:uuid:c779cf86-014a-42b6-bd8f-9223e4041e4e>->rdf:first" + "Less than 1 values on <urn:uuid:bb49138d-5033-475a-b53c-c009e0709a86>->rdf:rest" + "Less than 1 values on <urn:uuid:c779cf86-014a-42b6-bd8f-9223e4041e4e>->rdf:rest" + "Less than 1 values on <urn:uuid:9ca4744b-a2a1-4cf5-969e-f70c9025e6a3>->rdf:first" + "Less than 1 values on <urn:uuid:2c8bb9d7-feb8-443a-9a1e-c8c9ced231aa>->rdf:first" + "Less than 1 values on <urn:uuid:9ca4744b-a2a1-4cf5-969e-f70c9025e6a3>->rdf:rest" + "Less than 1 values on <urn:uuid:2c8bb9d7-feb8-443a-9a1e-c8c9ced231aa>->rdf:rest" + "Less than 1 values on <urn:uuid:f663d7eb-0c52-4feb-9482-a504a47e1c6e>->rdf:first" + "Less than 1 values on <urn:uuid:62be9fc6-5ca1-403d-8a82-38ff3d0e74eb>->rdf:first" + "Less than 1 values on <urn:uuid:f663d7eb-0c52-4feb-9482-a504a47e1c6e>->rdf:rest" + "Less than 1 values on <urn:uuid:62be9fc6-5ca1-403d-8a82-38ff3d0e74eb>->rdf:rest" + "Less than 1 values on <urn:uuid:86d4a7d1-f293-4a39-b34e-eb3baf9a0056>->rdf:first" + "Less than 1 values on <urn:uuid:8a89dd13-3c04-408c-939c-b11ec3652ec8>->rdf:first" + "Less than 1 values on <urn:uuid:86d4a7d1-f293-4a39-b34e-eb3baf9a0056>->rdf:rest" + "Less than 1 values on <urn:uuid:8a89dd13-3c04-408c-939c-b11ec3652ec8>->rdf:rest" + "Less than 1 values on <urn:uuid:2e3d1a4d-43d5-4e35-81b0-20497b73a8f2>->rdf:first" + "Less than 1 values on <urn:uuid:c413ec7a-e39a-4739-b6c9-87ace5a05a16>->rdf:first" + "Less than 1 values on <urn:uuid:2e3d1a4d-43d5-4e35-81b0-20497b73a8f2>->rdf:rest" + "Less than 1 values on <urn:uuid:c413ec7a-e39a-4739-b6c9-87ace5a05a16>->rdf:rest" + "Less than 1 values on <urn:uuid:3877fc7d-7dcc-444e-bce5-5096271850b2>->rdf:first" + "Less than 1 values on <urn:uuid:f37334cb-788d-4365-9265-db7267819a01>->rdf:first" + "Less than 1 values on <urn:uuid:3877fc7d-7dcc-444e-bce5-5096271850b2>->rdf:rest" + "Less than 1 values on <urn:uuid:f37334cb-788d-4365-9265-db7267819a01>->rdf:rest" + "Less than 1 values on <urn:uuid:a24558d0-25af-4a12-9a93-1525bcd9a50d>->rdf:first" + "Less than 1 values on <urn:uuid:5b7c0c04-1ea2-4f43-9871-427ca50472fa>->rdf:first" + "Less than 1 values on <urn:uuid:a24558d0-25af-4a12-9a93-1525bcd9a50d>->rdf:rest" + "Less than 1 values on <urn:uuid:5b7c0c04-1ea2-4f43-9871-427ca50472fa>->rdf:rest" + "Less than 1 values on <urn:uuid:cf4d1090-0132-4f74-a6fa-25e5719ae276>->rdf:first" + "Less than 1 values on <urn:uuid:4d824ade-4af1-4f6d-9069-348c4075f2f5>->rdf:first" + "Less than 1 values on <urn:uuid:cf4d1090-0132-4f74-a6fa-25e5719ae276>->rdf:rest" + "Less than 1 values on <urn:uuid:4d824ade-4af1-4f6d-9069-348c4075f2f5>->rdf:rest" + "Less than 1 values on <urn:uuid:7251a15a-cc69-4977-a8d5-d85e8acde17f>->rdf:first" + "Less than 1 values on <urn:uuid:3682efaa-846f-46b6-a557-e3a13c7ba88c>->rdf:first" + "Less than 1 values on <urn:uuid:7251a15a-cc69-4977-a8d5-d85e8acde17f>->rdf:rest" + "Less than 1 values on <urn:uuid:3682efaa-846f-46b6-a557-e3a13c7ba88c>->rdf:rest" + "Less than 1 values on <urn:uuid:0cc1512d-9fa0-498a-8391-b0fe27700ae4>->rdf:first" + "Less than 1 values on <urn:uuid:5026529f-5715-413e-a117-e4cdcabd0bde>->rdf:first" + "Less than 1 values on <urn:uuid:0cc1512d-9fa0-498a-8391-b0fe27700ae4>->rdf:rest" + "Less than 1 values on <urn:uuid:5026529f-5715-413e-a117-e4cdcabd0bde>->rdf:rest" + "Less than 1 values on <urn:uuid:4455d6d4-5a0b-4e72-891b-a755c1d60988>->rdf:first" + "Less than 1 values on <urn:uuid:c1925145-1357-4fc3-85e4-1967ecee94a0>->rdf:first" + "Less than 1 values on <urn:uuid:4455d6d4-5a0b-4e72-891b-a755c1d60988>->rdf:rest" + "Less than 1 values on <urn:uuid:c1925145-1357-4fc3-85e4-1967ecee94a0>->rdf:rest" + "Less than 1 values on <urn:uuid:d781a87e-06dd-41c3-bb4c-1cef8133835a>->rdf:first" + "Less than 1 values on <urn:uuid:42a89d23-c815-4bc0-98b0-35bab1f36b4d>->rdf:first" + "Less than 1 values on <urn:uuid:d781a87e-06dd-41c3-bb4c-1cef8133835a>->rdf:rest" + "Less than 1 values on <urn:uuid:42a89d23-c815-4bc0-98b0-35bab1f36b4d>->rdf:rest" + "Less than 1 values on <urn:uuid:0bf1929d-30f0-4833-bbd1-4dd46dcb4d98>->rdf:first" + "Less than 1 values on <urn:uuid:31099c2e-4d85-49c0-baa7-54aff8d050cc>->rdf:first" + "Less than 1 values on <urn:uuid:0bf1929d-30f0-4833-bbd1-4dd46dcb4d98>->rdf:rest" + "Less than 1 values on <urn:uuid:31099c2e-4d85-49c0-baa7-54aff8d050cc>->rdf:rest" + "Less than 1 values on <urn:uuid:c05488fe-3204-42ba-b223-ec91f4bfacd3>->rdf:first" + "Less than 1 values on <urn:uuid:90da3e68-6622-409f-8dd4-d91c37a3dc14>->rdf:first" + "Less than 1 values on <urn:uuid:c05488fe-3204-42ba-b223-ec91f4bfacd3>->rdf:rest" + "Less than 1 values on <urn:uuid:90da3e68-6622-409f-8dd4-d91c37a3dc14>->rdf:rest" + "Less than 1 values on <urn:uuid:a026744a-4ffd-4efa-ae02-4ea290920e9e>->rdf:first" + "Less than 1 values on <urn:uuid:f3f83377-1efa-4ada-abba-0762360f11d7>->rdf:first" + "Less than 1 values on <urn:uuid:a026744a-4ffd-4efa-ae02-4ea290920e9e>->rdf:rest" + "Less than 1 values on <urn:uuid:f3f83377-1efa-4ada-abba-0762360f11d7>->rdf:rest" + "Less than 1 values on <urn:uuid:0353e399-556d-45d2-b3ec-9568ded4b6a3>->rdf:first" + "Less than 1 values on <urn:uuid:5cd34117-bffc-4774-a7a7-4e037840aaf2>->rdf:first" + "Less than 1 values on <urn:uuid:0353e399-556d-45d2-b3ec-9568ded4b6a3>->rdf:rest" + "Less than 1 values on <urn:uuid:5cd34117-bffc-4774-a7a7-4e037840aaf2>->rdf:rest" + "Less than 1 values on <urn:uuid:618046b6-fc4b-472a-9a4a-af22112eeb60>->rdf:first" + "Less than 1 values on <urn:uuid:23112f76-3f5f-4d2e-9cc7-f12772926991>->rdf:first" + "Less than 1 values on <urn:uuid:618046b6-fc4b-472a-9a4a-af22112eeb60>->rdf:rest" + "Less than 1 values on <urn:uuid:23112f76-3f5f-4d2e-9cc7-f12772926991>->rdf:rest" + "Less than 1 values on <urn:uuid:2cdb2a9b-42be-4c8f-b100-cad708025246>->rdf:first" + "Less than 1 values on <urn:uuid:7242b5bf-7879-44c1-9fcb-346ca6933443>->rdf:first" + "Less than 1 values on <urn:uuid:2cdb2a9b-42be-4c8f-b100-cad708025246>->rdf:rest" + "Less than 1 values on <urn:uuid:7242b5bf-7879-44c1-9fcb-346ca6933443>->rdf:rest" + "Less than 1 values on <urn:uuid:c2ed777e-d6d3-45ef-9449-038241f6eaa1>->rdf:first" + "Less than 1 values on <urn:uuid:a295e7a2-11d4-443d-b0fc-27b5475692b3>->rdf:first" + "Less than 1 values on <urn:uuid:c2ed777e-d6d3-45ef-9449-038241f6eaa1>->rdf:rest" + "Less than 1 values on <urn:uuid:a295e7a2-11d4-443d-b0fc-27b5475692b3>->rdf:rest" + "Less than 1 values on <urn:uuid:41231ddb-58b0-4cb3-997b-b6e54dcf24cb>->rdf:first" + "Less than 1 values on <urn:uuid:bfca2595-5a81-4e54-89e1-cc0b2caf602a>->rdf:first" + "Less than 1 values on <urn:uuid:41231ddb-58b0-4cb3-997b-b6e54dcf24cb>->rdf:rest" + "Less than 1 values on <urn:uuid:bfca2595-5a81-4e54-89e1-cc0b2caf602a>->rdf:rest" + "Less than 1 values on <urn:uuid:acba8216-ebfc-48c5-ac0b-18907f47e2fd>->rdf:first" + "Less than 1 values on <urn:uuid:11ec29fd-5465-4a7f-85b7-591370cd9411>->rdf:first" + "Less than 1 values on <urn:uuid:acba8216-ebfc-48c5-ac0b-18907f47e2fd>->rdf:rest" + "Less than 1 values on <urn:uuid:11ec29fd-5465-4a7f-85b7-591370cd9411>->rdf:rest" + "Less than 1 values on <urn:uuid:245ceef0-260f-4d4a-878a-b947aff1f976>->rdf:first" + "Less than 1 values on <urn:uuid:a3b8be99-4511-4e13-9e90-8907a7f3853a>->rdf:first" + "Less than 1 values on <urn:uuid:245ceef0-260f-4d4a-878a-b947aff1f976>->rdf:rest" + "Less than 1 values on <urn:uuid:a3b8be99-4511-4e13-9e90-8907a7f3853a>->rdf:rest" + "Less than 1 values on <urn:uuid:28dc8bd5-ace0-4ae2-9e8a-b9a787b0fb02>->rdf:first" + "Less than 1 values on <urn:uuid:cf11b614-0228-4363-9748-b235b38ae30f>->rdf:first" + "Less than 1 values on <urn:uuid:28dc8bd5-ace0-4ae2-9e8a-b9a787b0fb02>->rdf:rest" + "Less than 1 values on <urn:uuid:cf11b614-0228-4363-9748-b235b38ae30f>->rdf:rest" + "Less than 1 values on <urn:uuid:7074d13f-5640-4de5-9a87-e6578747da10>->rdf:first" + "Less than 1 values on <urn:uuid:c9f03a8a-4e8f-42c4-8bae-3f1235041f0b>->rdf:first" + "Less than 1 values on <urn:uuid:7074d13f-5640-4de5-9a87-e6578747da10>->rdf:rest" + "Less than 1 values on <urn:uuid:c9f03a8a-4e8f-42c4-8bae-3f1235041f0b>->rdf:rest" + "Less than 1 values on <urn:uuid:ede4d7ba-367f-4e5b-9b77-7aaeff89e714>->rdf:first" + "Less than 1 values on <urn:uuid:54f544df-39ae-4b88-8e47-37c28e780efd>->rdf:first" + "Less than 1 values on <urn:uuid:ede4d7ba-367f-4e5b-9b77-7aaeff89e714>->rdf:rest" + "Less than 1 values on <urn:uuid:54f544df-39ae-4b88-8e47-37c28e780efd>->rdf:rest" + "Less than 1 values on <urn:uuid:3e6925c3-00a3-4cd1-8ad6-5e5339d885e5>->rdf:first" + "Less than 1 values on <urn:uuid:79794ee3-20b4-48bf-9d23-8a7dd7e39483>->rdf:first" + "Less than 1 values on <urn:uuid:3e6925c3-00a3-4cd1-8ad6-5e5339d885e5>->rdf:rest" + "Less than 1 values on <urn:uuid:79794ee3-20b4-48bf-9d23-8a7dd7e39483>->rdf:rest" + "Less than 1 values on <urn:uuid:fcd3ce98-af2a-461d-8911-979898498544>->rdf:first" + "Less than 1 values on <urn:uuid:377d4dc3-0b41-4787-a13d-5ff239da8c12>->rdf:first" + "Less than 1 values on <urn:uuid:fcd3ce98-af2a-461d-8911-979898498544>->rdf:rest" + "Less than 1 values on <urn:uuid:377d4dc3-0b41-4787-a13d-5ff239da8c12>->rdf:rest" + "Less than 1 values on <urn:uuid:d7b704f6-e8f1-4aec-8f39-bf8638f3fcf2>->rdf:first" + "Less than 1 values on <urn:uuid:6f7a8878-21b4-488b-b0a8-7709ccfdea84>->rdf:first" + "Less than 1 values on <urn:uuid:d7b704f6-e8f1-4aec-8f39-bf8638f3fcf2>->rdf:rest" + "Less than 1 values on <urn:uuid:6f7a8878-21b4-488b-b0a8-7709ccfdea84>->rdf:rest" + "Less than 1 values on <urn:uuid:f1678757-894d-4525-b892-956f3f665072>->rdf:first" + "Less than 1 values on <urn:uuid:9792608d-cac5-4659-a9d4-edc45714af19>->rdf:first" + "Less than 1 values on <urn:uuid:f1678757-894d-4525-b892-956f3f665072>->rdf:rest" + "Less than 1 values on <urn:uuid:9792608d-cac5-4659-a9d4-edc45714af19>->rdf:rest" + "Less than 1 values on <urn:uuid:0df822f6-f678-4489-bd98-5b4e23d0fe28>->rdf:first" + "Less than 1 values on <urn:uuid:3ebe8bdc-387f-41ac-aa10-319976aa9297>->rdf:first" + "Less than 1 values on <urn:uuid:0df822f6-f678-4489-bd98-5b4e23d0fe28>->rdf:rest" + "Less than 1 values on <urn:uuid:3ebe8bdc-387f-41ac-aa10-319976aa9297>->rdf:rest" + "Less than 1 values on <urn:uuid:158f426f-fe7d-4105-ae02-fab3f6821a23>->rdf:first" + "Less than 1 values on <urn:uuid:ca4e3622-8fdf-4b04-879a-286bd3a5e7e5>->rdf:first" + "Less than 1 values on <urn:uuid:158f426f-fe7d-4105-ae02-fab3f6821a23>->rdf:rest" + "Less than 1 values on <urn:uuid:ca4e3622-8fdf-4b04-879a-286bd3a5e7e5>->rdf:rest" + "Less than 1 values on <urn:uuid:a40605b6-6b23-4b4e-a280-2edf3f384831>->rdf:first" + "Less than 1 values on <urn:uuid:f251b506-69d8-4d92-bc56-32be35549828>->rdf:first" + "Less than 1 values on <urn:uuid:a40605b6-6b23-4b4e-a280-2edf3f384831>->rdf:rest" + "Less than 1 values on <urn:uuid:f251b506-69d8-4d92-bc56-32be35549828>->rdf:rest" + "Less than 1 values on <urn:uuid:02e532c9-8ff4-4432-9c86-feecc24826b1>->rdf:first" + "Less than 1 values on <urn:uuid:15416af8-e23d-4b00-b559-5443b93a00d7>->rdf:first" + "Less than 1 values on <urn:uuid:02e532c9-8ff4-4432-9c86-feecc24826b1>->rdf:rest" + "Less than 1 values on <urn:uuid:15416af8-e23d-4b00-b559-5443b93a00d7>->rdf:rest" + "Less than 1 values on <urn:uuid:0b77dd6d-7760-4474-a6ab-76d0a748dc34>->rdf:first" + "Less than 1 values on <urn:uuid:04376193-751a-4988-9990-869e4f6ba277>->rdf:first" + "Less than 1 values on <urn:uuid:0b77dd6d-7760-4474-a6ab-76d0a748dc34>->rdf:rest" + "Less than 1 values on <urn:uuid:04376193-751a-4988-9990-869e4f6ba277>->rdf:rest" + "Less than 1 values on <urn:uuid:654dcd03-9ad5-4991-b258-f0b5103352aa>->rdf:first" + "Less than 1 values on <urn:uuid:d5d9d20f-8e00-4778-a850-9fad9ff0e916>->rdf:first" + "Less than 1 values on <urn:uuid:654dcd03-9ad5-4991-b258-f0b5103352aa>->rdf:rest" + "Less than 1 values on <urn:uuid:d5d9d20f-8e00-4778-a850-9fad9ff0e916>->rdf:rest" + "Less than 1 values on <urn:uuid:9d8a95ba-25d3-44ee-8d80-fa4273e8ae08>->rdf:first" + "Less than 1 values on <urn:uuid:2aa3199a-9027-45d6-9a1f-6f80da4aebc7>->rdf:first" + "Less than 1 values on <urn:uuid:9d8a95ba-25d3-44ee-8d80-fa4273e8ae08>->rdf:rest" + "Less than 1 values on <urn:uuid:2aa3199a-9027-45d6-9a1f-6f80da4aebc7>->rdf:rest" + "Less than 1 values on <urn:uuid:6419ce9e-6e46-4d73-a30e-4683f1f29c73>->rdf:first" + "Less than 1 values on <urn:uuid:ef1995be-0881-4d8b-b268-728b5478983f>->rdf:first" + "Less than 1 values on <urn:uuid:6419ce9e-6e46-4d73-a30e-4683f1f29c73>->rdf:rest" + "Less than 1 values on <urn:uuid:ef1995be-0881-4d8b-b268-728b5478983f>->rdf:rest" + "Less than 1 values on <urn:uuid:46e9b9f4-74ee-476a-b68e-24fe6b624672>->rdf:first" + "Less than 1 values on <urn:uuid:fb78ee8b-dce9-4c2e-a171-7cad399c0378>->rdf:first" + "Less than 1 values on <urn:uuid:46e9b9f4-74ee-476a-b68e-24fe6b624672>->rdf:rest" + "Less than 1 values on <urn:uuid:fb78ee8b-dce9-4c2e-a171-7cad399c0378>->rdf:rest" + "Less than 1 values on <urn:uuid:d1cf7dd3-de8f-41f3-8806-15460d723a51>->rdf:first" + "Less than 1 values on <urn:uuid:3987d626-8481-4800-80df-ed1336914c35>->rdf:first" + "Less than 1 values on <urn:uuid:d1cf7dd3-de8f-41f3-8806-15460d723a51>->rdf:rest" + "Less than 1 values on <urn:uuid:3987d626-8481-4800-80df-ed1336914c35>->rdf:rest" + "Less than 1 values on <urn:uuid:3fe6455e-32fc-4663-be7a-f7168cda838a>->rdf:first" + "Less than 1 values on <urn:uuid:59c52fba-af5c-4f28-bb50-869dafd499f7>->rdf:first" + "Less than 1 values on <urn:uuid:3fe6455e-32fc-4663-be7a-f7168cda838a>->rdf:rest" + "Less than 1 values on <urn:uuid:59c52fba-af5c-4f28-bb50-869dafd499f7>->rdf:rest" + "Less than 1 values on <urn:uuid:7dab70b7-4cae-41f2-8759-fa6f0192bdb1>->rdf:first" + "Less than 1 values on <urn:uuid:fe00dcab-80f6-4064-b26c-dd220a6cb40c>->rdf:first" + "Less than 1 values on <urn:uuid:7dab70b7-4cae-41f2-8759-fa6f0192bdb1>->rdf:rest" + "Less than 1 values on <urn:uuid:fe00dcab-80f6-4064-b26c-dd220a6cb40c>->rdf:rest" + "Less than 1 values on <urn:uuid:f44e8ebe-7464-434d-b0f9-477e83ef959a>->rdf:first" + "Less than 1 values on <urn:uuid:0d49ed46-690e-4030-864a-eb827ee99d3e>->rdf:first" + "Less than 1 values on <urn:uuid:f44e8ebe-7464-434d-b0f9-477e83ef959a>->rdf:rest" + "Less than 1 values on <urn:uuid:0d49ed46-690e-4030-864a-eb827ee99d3e>->rdf:rest" + "Less than 1 values on <urn:uuid:159a13f2-79eb-425c-a0a8-5a387182cd80>->rdf:first" + "Less than 1 values on <urn:uuid:0882154b-3822-4fe0-8a0e-81b0fb8cac6c>->rdf:first" + "Less than 1 values on <urn:uuid:159a13f2-79eb-425c-a0a8-5a387182cd80>->rdf:rest" + "Less than 1 values on <urn:uuid:0882154b-3822-4fe0-8a0e-81b0fb8cac6c>->rdf:rest" + "Less than 1 values on <urn:uuid:c9970dce-15f9-48b0-8f56-d21aae32d395>->rdf:first" + "Less than 1 values on <urn:uuid:3bcd9556-b8d4-4855-8539-8dacd89ec8a4>->rdf:first" + "Less than 1 values on <urn:uuid:c9970dce-15f9-48b0-8f56-d21aae32d395>->rdf:rest" + "Less than 1 values on <urn:uuid:3bcd9556-b8d4-4855-8539-8dacd89ec8a4>->rdf:rest" + "Less than 1 values on <urn:uuid:2d2ebd43-f310-496a-ada9-5fc7b0e9651e>->rdf:first" + "Less than 1 values on <urn:uuid:c14144f3-1bb7-4cb1-aaac-a9fd7cb202dd>->rdf:first" + "Less than 1 values on <urn:uuid:2d2ebd43-f310-496a-ada9-5fc7b0e9651e>->rdf:rest" + "Less than 1 values on <urn:uuid:c14144f3-1bb7-4cb1-aaac-a9fd7cb202dd>->rdf:rest" + "Less than 1 values on <urn:uuid:ef047f01-6e88-4e65-bc31-3ba9975f20eb>->rdf:first" + "Less than 1 values on <urn:uuid:6afcc055-a528-499a-9ea6-659e94940f69>->rdf:first" + "Less than 1 values on <urn:uuid:ef047f01-6e88-4e65-bc31-3ba9975f20eb>->rdf:rest" + "Less than 1 values on <urn:uuid:6afcc055-a528-499a-9ea6-659e94940f69>->rdf:rest" + "Less than 1 values on <urn:uuid:a8e3a909-df18-488e-826d-56f15ad379bd>->rdf:first" + "Less than 1 values on <urn:uuid:edc46467-d0c7-45e5-83d3-71a6fdb03b4f>->rdf:first" + "Less than 1 values on <urn:uuid:a8e3a909-df18-488e-826d-56f15ad379bd>->rdf:rest" + "Less than 1 values on <urn:uuid:edc46467-d0c7-45e5-83d3-71a6fdb03b4f>->rdf:rest" + "Less than 1 values on <urn:uuid:2c738aba-d13f-429e-8d48-87e132bb3f53>->rdf:first" + "Less than 1 values on <urn:uuid:ed8574f6-f123-438c-9116-b05fc4094151>->rdf:first" + "Less than 1 values on <urn:uuid:2c738aba-d13f-429e-8d48-87e132bb3f53>->rdf:rest" + "Less than 1 values on <urn:uuid:ed8574f6-f123-438c-9116-b05fc4094151>->rdf:rest" + "Less than 1 values on <urn:uuid:5f724fe1-bc81-4b7c-b1df-1e9b04e5a6f5>->rdf:first" + "Less than 1 values on <urn:uuid:ec23ba17-d8e5-41c6-a6af-0593a18f0f24>->rdf:first" + "Less than 1 values on <urn:uuid:5f724fe1-bc81-4b7c-b1df-1e9b04e5a6f5>->rdf:rest" + "Less than 1 values on <urn:uuid:ec23ba17-d8e5-41c6-a6af-0593a18f0f24>->rdf:rest" + "Less than 1 values on <urn:uuid:1e573bdd-0219-4302-bf44-f41d797037d5>->rdf:first" + "Less than 1 values on <urn:uuid:d4285515-94b9-4930-b5d1-78ef3f37de64>->rdf:first" + "Less than 1 values on <urn:uuid:1e573bdd-0219-4302-bf44-f41d797037d5>->rdf:rest" + "Less than 1 values on <urn:uuid:d4285515-94b9-4930-b5d1-78ef3f37de64>->rdf:rest" + "Less than 1 values on <urn:uuid:adf26737-3ead-4382-b9fe-6d30792a792e>->rdf:first" + "Less than 1 values on <urn:uuid:e58ebe3e-93de-47a4-929a-b84070c50329>->rdf:first" + "Less than 1 values on <urn:uuid:adf26737-3ead-4382-b9fe-6d30792a792e>->rdf:rest" + "Less than 1 values on <urn:uuid:e58ebe3e-93de-47a4-929a-b84070c50329>->rdf:rest" + "Less than 1 values on <urn:uuid:60c28b6b-e36f-4796-a994-74b993368ed2>->rdf:first" + "Less than 1 values on <urn:uuid:d8a4c948-73b2-4789-8dc7-500f6d752fe8>->rdf:first" + "Less than 1 values on <urn:uuid:60c28b6b-e36f-4796-a994-74b993368ed2>->rdf:rest" + "Less than 1 values on <urn:uuid:d8a4c948-73b2-4789-8dc7-500f6d752fe8>->rdf:rest" + "Less than 1 values on <urn:uuid:3db2b497-6ba7-4a0f-8fe8-5c65a647d54a>->rdf:first" + "Less than 1 values on <urn:uuid:c4df223e-6ce3-420d-8c56-771e616de650>->rdf:first" + "Less than 1 values on <urn:uuid:3db2b497-6ba7-4a0f-8fe8-5c65a647d54a>->rdf:rest" + "Less than 1 values on <urn:uuid:c4df223e-6ce3-420d-8c56-771e616de650>->rdf:rest" + "Less than 1 values on <urn:uuid:f65192ac-9654-457f-9657-dd875c4f3ac4>->rdf:first" + "Less than 1 values on <urn:uuid:b72560f8-09f8-4331-a676-ab7bc3ea27ab>->rdf:first" + "Less than 1 values on <urn:uuid:f65192ac-9654-457f-9657-dd875c4f3ac4>->rdf:rest" + "Less than 1 values on <urn:uuid:b72560f8-09f8-4331-a676-ab7bc3ea27ab>->rdf:rest" + "Less than 1 values on <urn:uuid:9ca17b3b-86f1-476d-981d-b308d335d885>->rdf:first" + "Less than 1 values on <urn:uuid:a782236f-7af5-4f82-a154-da1a9194b9ea>->rdf:first" + "Less than 1 values on <urn:uuid:9ca17b3b-86f1-476d-981d-b308d335d885>->rdf:rest" + "Less than 1 values on <urn:uuid:a782236f-7af5-4f82-a154-da1a9194b9ea>->rdf:rest" + "Less than 1 values on <urn:uuid:dffa26e4-c85f-4dfa-81e0-c52024dffb1e>->rdf:first" + "Less than 1 values on <urn:uuid:41d602b1-a246-4b40-9086-40edd44ab0c3>->rdf:first" + "Less than 1 values on <urn:uuid:dffa26e4-c85f-4dfa-81e0-c52024dffb1e>->rdf:rest" + "Less than 1 values on <urn:uuid:41d602b1-a246-4b40-9086-40edd44ab0c3>->rdf:rest" + "Less than 1 values on <urn:uuid:34718c82-a7ad-4aaf-90b6-3c10bc75fc72>->rdf:first" + "Less than 1 values on <urn:uuid:d6e369b2-946c-448c-86a2-3b371cf694c7>->rdf:first" + "Less than 1 values on <urn:uuid:34718c82-a7ad-4aaf-90b6-3c10bc75fc72>->rdf:rest" + "Less than 1 values on <urn:uuid:d6e369b2-946c-448c-86a2-3b371cf694c7>->rdf:rest" + "Less than 1 values on <urn:uuid:f8244460-02f4-4768-8066-39f8edda6653>->rdf:first" + "Less than 1 values on <urn:uuid:87344fad-e07f-4d6a-9f96-274248f7c49f>->rdf:first" + "Less than 1 values on <urn:uuid:f8244460-02f4-4768-8066-39f8edda6653>->rdf:rest" + "Less than 1 values on <urn:uuid:87344fad-e07f-4d6a-9f96-274248f7c49f>->rdf:rest" + "Less than 1 values on <urn:uuid:4d33a62c-0fd9-4935-bc02-ebaddd948343>->rdf:first" + "Less than 1 values on <urn:uuid:89f23515-ce5f-404c-a25a-7bf4b1683187>->rdf:first" + "Less than 1 values on <urn:uuid:4d33a62c-0fd9-4935-bc02-ebaddd948343>->rdf:rest" + "Less than 1 values on <urn:uuid:89f23515-ce5f-404c-a25a-7bf4b1683187>->rdf:rest" + "Less than 1 values on <urn:uuid:357cf85a-d947-4537-9c93-3bd3039ff9d3>->rdf:first" + "Less than 1 values on <urn:uuid:a2e7cadb-f3ea-4457-823f-30b2b3e7c6bb>->rdf:first" + "Less than 1 values on <urn:uuid:357cf85a-d947-4537-9c93-3bd3039ff9d3>->rdf:rest" + "Less than 1 values on <urn:uuid:a2e7cadb-f3ea-4457-823f-30b2b3e7c6bb>->rdf:rest" + "Less than 1 values on <urn:uuid:163ffffb-be82-42cb-ac47-cbefe9de6b5a>->rdf:first" + "Less than 1 values on <urn:uuid:0596f841-97e1-4aa5-be25-4e7a7695563b>->rdf:first" + "Less than 1 values on <urn:uuid:163ffffb-be82-42cb-ac47-cbefe9de6b5a>->rdf:rest" + "Less than 1 values on <urn:uuid:0596f841-97e1-4aa5-be25-4e7a7695563b>->rdf:rest" + "Less than 1 values on <urn:uuid:a07bd66a-264c-49de-b61b-52eb4900e7c5>->rdf:first" + "Less than 1 values on <urn:uuid:794229d2-8312-4e36-a44e-5cd86dcd5e9f>->rdf:first" + "Less than 1 values on <urn:uuid:a07bd66a-264c-49de-b61b-52eb4900e7c5>->rdf:rest" + "Less than 1 values on <urn:uuid:794229d2-8312-4e36-a44e-5cd86dcd5e9f>->rdf:rest" + "Less than 1 values on <urn:uuid:952d2bfd-6b2f-4a3a-b682-f6b3c68a6380>->rdf:first" + "Less than 1 values on <urn:uuid:70612abb-4018-4dc9-8d9d-99c1c5ace31a>->rdf:first" + "Less than 1 values on <urn:uuid:952d2bfd-6b2f-4a3a-b682-f6b3c68a6380>->rdf:rest" + "Less than 1 values on <urn:uuid:70612abb-4018-4dc9-8d9d-99c1c5ace31a>->rdf:rest" + "Less than 1 values on <urn:uuid:7aa662e7-7e90-42c8-96e9-284ac25dc35c>->rdf:first" + "Less than 1 values on <urn:uuid:502816a9-b6f4-4d10-b37f-14443de6654f>->rdf:first" + "Less than 1 values on <urn:uuid:7aa662e7-7e90-42c8-96e9-284ac25dc35c>->rdf:rest" + "Less than 1 values on <urn:uuid:502816a9-b6f4-4d10-b37f-14443de6654f>->rdf:rest" + "Less than 1 values on <urn:uuid:791a6428-bd9b-45a7-a4b3-77b5d1da2c09>->rdf:first" + "Less than 1 values on <urn:uuid:6073e4d7-d66d-4bb0-9ac9-66f8d27781f3>->rdf:first" + "Less than 1 values on <urn:uuid:791a6428-bd9b-45a7-a4b3-77b5d1da2c09>->rdf:rest" + "Less than 1 values on <urn:uuid:6073e4d7-d66d-4bb0-9ac9-66f8d27781f3>->rdf:rest" + "Less than 1 values on <urn:uuid:b33afa3b-d928-43e0-b03f-d3642fcf4065>->rdf:first" + "Less than 1 values on <urn:uuid:d961840a-dd39-4d00-b90d-c4096ae0e49c>->rdf:first" + "Less than 1 values on <urn:uuid:b33afa3b-d928-43e0-b03f-d3642fcf4065>->rdf:rest" + "Less than 1 values on <urn:uuid:d961840a-dd39-4d00-b90d-c4096ae0e49c>->rdf:rest" + "Less than 1 values on <urn:uuid:5c9b1927-28a0-4da3-a207-9fbad71d189f>->rdf:first" + "Less than 1 values on <urn:uuid:4f51eb43-5b15-4b9a-8a73-a08f7c1edf2e>->rdf:first" + "Less than 1 values on <urn:uuid:5c9b1927-28a0-4da3-a207-9fbad71d189f>->rdf:rest" + "Less than 1 values on <urn:uuid:4f51eb43-5b15-4b9a-8a73-a08f7c1edf2e>->rdf:rest" + "Less than 1 values on <urn:uuid:4bef72cd-1ada-40fc-97e1-c079b91e6d19>->rdf:first" + "Less than 1 values on <urn:uuid:fcad40a5-d827-4a01-945b-22f4a3a3d52a>->rdf:first" + "Less than 1 values on <urn:uuid:4bef72cd-1ada-40fc-97e1-c079b91e6d19>->rdf:rest" + "Less than 1 values on <urn:uuid:fcad40a5-d827-4a01-945b-22f4a3a3d52a>->rdf:rest" + "Less than 1 values on <urn:uuid:5c73a362-7f09-4787-9bca-2fc277c2f049>->rdf:first" + "Less than 1 values on <urn:uuid:ae293447-5e2a-4d93-9ca2-10953a0d9768>->rdf:first" + "Less than 1 values on <urn:uuid:5c73a362-7f09-4787-9bca-2fc277c2f049>->rdf:rest" + "Less than 1 values on <urn:uuid:ae293447-5e2a-4d93-9ca2-10953a0d9768>->rdf:rest" + "Less than 1 values on <urn:uuid:6cf4fcff-d602-47b1-8b80-801f47a9f086>->rdf:first" + "Less than 1 values on <urn:uuid:846ff921-eac4-4e8d-8d9d-0659c8259c5c>->rdf:first" + "Less than 1 values on <urn:uuid:6cf4fcff-d602-47b1-8b80-801f47a9f086>->rdf:rest" + "Less than 1 values on <urn:uuid:846ff921-eac4-4e8d-8d9d-0659c8259c5c>->rdf:rest" + "Less than 1 values on <urn:uuid:47d65afd-514d-489a-b7ef-17b545de66cf>->rdf:first" + "Less than 1 values on <urn:uuid:12481c7b-2b7d-4215-87bf-864c9d45bfff>->rdf:first" + "Less than 1 values on <urn:uuid:47d65afd-514d-489a-b7ef-17b545de66cf>->rdf:rest" + "Less than 1 values on <urn:uuid:12481c7b-2b7d-4215-87bf-864c9d45bfff>->rdf:rest" + "Less than 1 values on <urn:uuid:488ca938-e5ef-4b2b-97c5-8c47ef66d24e>->rdf:first" + "Less than 1 values on <urn:uuid:958b73bf-9c7b-46e5-9547-3828cac85ad1>->rdf:first" + "Less than 1 values on <urn:uuid:488ca938-e5ef-4b2b-97c5-8c47ef66d24e>->rdf:rest" + "Less than 1 values on <urn:uuid:958b73bf-9c7b-46e5-9547-3828cac85ad1>->rdf:rest" + "Less than 1 values on <urn:uuid:8f122756-faf5-47c1-91ca-2a22b12052dc>->rdf:first" + "Less than 1 values on <urn:uuid:a2c81302-1a5c-4ebe-9fa0-cec8ceebd576>->rdf:first" + "Less than 1 values on <urn:uuid:8f122756-faf5-47c1-91ca-2a22b12052dc>->rdf:rest" + "Less than 1 values on <urn:uuid:a2c81302-1a5c-4ebe-9fa0-cec8ceebd576>->rdf:rest" + "Less than 1 values on <urn:uuid:a175ab20-2cca-4cdb-aee8-f8783f2db5cc>->rdf:first" + "Less than 1 values on <urn:uuid:047c53f9-aa36-432f-ad82-84a550c20329>->rdf:first" + "Less than 1 values on <urn:uuid:a175ab20-2cca-4cdb-aee8-f8783f2db5cc>->rdf:rest" + "Less than 1 values on <urn:uuid:047c53f9-aa36-432f-ad82-84a550c20329>->rdf:rest" + "Less than 1 values on <urn:uuid:0d23d75e-2fe8-4d31-b31d-5f4f01808a7b>->rdf:first" + "Less than 1 values on <urn:uuid:7617f4a3-05d3-4418-9909-fddcac55db5f>->rdf:first" + "Less than 1 values on <urn:uuid:0d23d75e-2fe8-4d31-b31d-5f4f01808a7b>->rdf:rest" + "Less than 1 values on <urn:uuid:7617f4a3-05d3-4418-9909-fddcac55db5f>->rdf:rest" + "Less than 1 values on <urn:uuid:c59aa3f0-93ef-46d4-8df3-6c6c61277d0d>->rdf:first" + "Less than 1 values on <urn:uuid:c98ed27d-d93f-4ec8-9310-7b5a71388340>->rdf:first" + "Less than 1 values on <urn:uuid:c59aa3f0-93ef-46d4-8df3-6c6c61277d0d>->rdf:rest" + "Less than 1 values on <urn:uuid:c98ed27d-d93f-4ec8-9310-7b5a71388340>->rdf:rest" + "Less than 1 values on <urn:uuid:a59a52c6-8dd2-4302-a863-7d213ff17830>->rdf:first" + "Less than 1 values on <urn:uuid:d9e3e6fe-05db-4bff-ba28-ec37ef313df5>->rdf:first" + "Less than 1 values on <urn:uuid:a59a52c6-8dd2-4302-a863-7d213ff17830>->rdf:rest" + "Less than 1 values on <urn:uuid:d9e3e6fe-05db-4bff-ba28-ec37ef313df5>->rdf:rest" | 1 of 1 | 0 |

## odrl-evaluator-test-suite/policy-21.ttl (invalid)

The operands of the logical constraint are not an RDF list

Expected errors: "Logical constraint operands are not a list"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Each constraint must conform to ODRL constraint or ODRL logical constraint." + "A LogicalConstraint must contain one of odrl:and, odrl:or, odrl:xone, or odrl:andSequence." + "Value does not have shape <http://example.com/RdfListNodeShape>" | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Logical constraint operands are not a list) | 0 |
| odrl-multi-agent-shacl | "LogicalConstraint needs an and/or/xone/andSequence operand list" | 1 of 1 | 0 |
| agentodrl-shacl | "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <urn:uuid:cc4995de-9c5e-4e12-9039-698506f6ab1c>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on <urn:uuid:38578227-70b7-4649-980d-661a57e91b72>->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "The Constraint must have at least one 'odrl:leftOperand' of type 'odrl:Operand'." + "The Constraint must have at least one 'odrl:operator' of type 'odrl:Operator'." + "The Constraint must have at least one 'odrl:rightOperand' of type 'rdfs:Literal'." | 0 of 1 (missing: Logical constraint operands are not a list) | 9 |
| odrl-engine-shacl | "Less than 1 values on <urn:uuid:c946aac6-dac5-4450-8bd5-fae5f235b6e9>->rdf:first" + "Less than 1 values on <urn:uuid:6e8d7da2-0c51-4fab-a863-5e885a4b0f64>->rdf:first" + "Less than 1 values on <urn:uuid:c946aac6-dac5-4450-8bd5-fae5f235b6e9>->rdf:rest" + "Less than 1 values on <urn:uuid:6e8d7da2-0c51-4fab-a863-5e885a4b0f64>->rdf:rest" | 1 of 1 | 0 |

## odrl-evaluator-test-suite/policy-22.ttl (valid)

The rightOperand of odrl:dateTime can be an xsd:date

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | – | – | 0 |
| agentodrl-shacl | "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <urn:uuid:7e7a4e8a-e389-41ac-94fc-78e266cec31b>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on <urn:uuid:a6a16de7-7975-45f9-a15d-5e1f474de7b7>->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." | – | 6 |
| odrl-engine-shacl | – | – | 0 |

## odrl-evaluator-test-suite/policy-23.ttl (valid)

odrl:purpose with eq and an IRI as rightOperand

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | – | – | 0 |
| agentodrl-shacl | "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <urn:uuid:18a5175e-33e4-4f66-895d-97bcbd4e427b>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on <urn:uuid:1c63f3af-7c09-4748-9002-1868f6816b16>->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." | – | 6 |
| odrl-engine-shacl | – | – | 0 |

## odrl-evaluator-test-suite/policy-24.ttl (invalid)

isAnyOf with two odrl:rightOperand values instead of one list

Expected errors: "Several rightOperands instead of a list"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Each constraint must conform to ODRL constraint or ODRL logical constraint." + "A Constraint must declare exactly one odrl:rightOperand, given as a literal, an IRI, an odrl:RightOperand instance, or a list of these." | 1 of 1 | 1 |
| odrlapi | "Constraints must have exactly one leftoperand, operator and rightoperand (or rightoperandreference) and rightoperandrefrence must be a uri" | 1 of 1 | 0 |
| odrl-multi-agent-shacl | "Constraint needs exactly one rightOperand or rightOperandReference" | 1 of 1 | 0 |
| agentodrl-shacl | "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <urn:uuid:b791d8a7-8e49-4428-be77-d4bb5aeffc20>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on <urn:uuid:79b34c79-b550-4ccf-9331-ef83c27f390f>->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." | 0 of 1 (missing: Several rightOperands instead of a list) | 6 |
| odrl-engine-shacl | "A constraint must have exactly one Right Operand which is either a literal, an IRI or an RDF List." | 1 of 1 | 0 |

## odrl-evaluator-test-suite/policy-25.ttl (valid)

odrl:purpose with isA and an IRI as rightOperand

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | – | – | 0 |
| agentodrl-shacl | "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <urn:uuid:6a1153c1-aca7-496a-aba1-0b2561d4555e>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on <urn:uuid:f0ce2b23-d35c-483c-909a-17c986db5e68>->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." | – | 6 |
| odrl-engine-shacl | – | – | 0 |

## odrl-evaluator-test-suite/policy-26.ttl (invalid)

isNoneOf with two odrl:rightOperand values instead of one list

Expected errors: "Several rightOperands instead of a list"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Each constraint must conform to ODRL constraint or ODRL logical constraint." + "A Constraint must declare exactly one odrl:rightOperand, given as a literal, an IRI, an odrl:RightOperand instance, or a list of these." | 1 of 1 | 1 |
| odrlapi | "Constraints must have exactly one leftoperand, operator and rightoperand (or rightoperandreference) and rightoperandrefrence must be a uri" | 1 of 1 | 0 |
| odrl-multi-agent-shacl | "Constraint needs exactly one rightOperand or rightOperandReference" | 1 of 1 | 0 |
| agentodrl-shacl | "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <urn:uuid:5ee1a7dd-ccba-49a4-92e8-6cc375509efd>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on <urn:uuid:8b64ba6c-015b-41cf-9f06-2f942edcf1db>->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." | 0 of 1 (missing: Several rightOperands instead of a list) | 6 |
| odrl-engine-shacl | "A constraint must have exactly one Right Operand which is either a literal, an IRI or an RDF List." | 1 of 1 | 0 |

## odrl-evaluator-test-suite/policy-27.ttl (valid)

odrl:deliveryChannel with eq and an IRI as rightOperand

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | – | – | 0 |
| agentodrl-shacl | "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <urn:uuid:0bfcef9d-c0a0-4834-945d-99058b763e5b>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on <urn:uuid:e51a43e4-616f-4f32-906b-2359955228e5>->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." | – | 6 |
| odrl-engine-shacl | – | – | 0 |

## odrl-evaluator-test-suite/policy-28.ttl (valid)

A rule with two actions is split into two rules, one for each action

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <urn:uuid:9c78fffb-81dc-45d0-a6ed-fa016cf480f5>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on <urn:uuid:5422211b-0456-4fb7-8ab9-deff4dceaaea>->odrl:assigner" + "Less than 1 values on <urn:uuid:5422211b-0456-4fb7-8ab9-deff4dceaaea>->odrl:constraint" | – | 7 |
| odrl-engine-shacl | – | – | 0 |

## odrl-evaluator-test-suite/policy-29.ttl (valid)

Compact policy: the action is at policy level and it is copied to the rule

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Permission must have at least one IRI action" | – | 2 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <urn:uuid:e2dac584-cdb6-4160-a1c1-6ef368d19f8d>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on <urn:uuid:dccfa253-1a01-4ed6-926f-1f2f75d4df9d>->odrl:action" + "Less than 1 values on <urn:uuid:dccfa253-1a01-4ed6-926f-1f2f75d4df9d>->odrl:assigner" + "Less than 1 values on <urn:uuid:dccfa253-1a01-4ed6-926f-1f2f75d4df9d>->odrl:constraint" | – | 8 |
| odrl-engine-shacl | – | – | 0 |

## odrl-validator-test-suite/core/R01-R02-R03-valid-policy-with-rules.ttl (valid)

One policy identified by an IRI, with one permission. The document also has other triples (the title of the asset)

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:assignee" + "Less than 1 values on :perm1->odrl:constraint" + "Less than 1 values on :file1->odrl:uid" | – | 10 |
| odrl-engine-shacl | – | – | 0 |

## odrl-validator-test-suite/core/R01-invalid-without-policy.ttl (invalid)

The document has a permission and an asset, but no policy

Expected errors: "No policy"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "No valid policy provided" | 1 of 1 | 0 |
| odrlapi | "There is no policy, aggrement, offer or set" | 1 of 1 | 0 |
| odrl-multi-agent-shacl | – | 0 of 1 (missing: No policy) | 0 |
| agentodrl-shacl | "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:assignee" + "Less than 1 values on :perm1->odrl:constraint" + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: No policy) | 4 |
| odrl-engine-shacl | – | 0 of 1 (missing: No policy) | 0 |

## odrl-validator-test-suite/core/R02-invalid-without-rules.ttl (invalid)

The policy has no permission, prohibition or obligation

Expected errors: "Policy without rules"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Policies must have at least one permission, obligation or prohibition." | 1 of 1 | 0 |
| odrlapi | "Policies must have at least one permission, obligation or prohibition." | 1 of 1 | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Policy must contain at least one rule" | 1 of 1 | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | 1 of 1 | 6 |
| odrl-engine-shacl | "Node :policy1 must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | 1 of 1 | 0 |

## odrl-validator-test-suite/core/R03-invalid-policy-iri.ttl (invalid)

The policy is a blank node, not an IRI

Expected errors: "Policy without IRI"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Policies must be identified by an IRI." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Policy without IRI) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 1 of 1 | 0 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on [ odrl:permission :perm1 ; rdf:type odrl:Set, rdfs:Resource ]->dc1:description" + "Less than 1 values on [ odrl:permission :perm1 ; rdf:type odrl:Set, rdfs:Resource ]->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:assignee" + "Less than 1 values on :perm1->odrl:constraint" + "Less than 1 values on :file1->odrl:uid" | 1 of 1 | 9 |
| odrl-engine-shacl | "Value is not of Node Kind sh:IRI" + "Node [ odrl:permission :perm1 ; rdf:type odrl:Policy, odrl:Set, rdfs:Resource ] must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | 1 of 1 | 0 |

## odrl-validator-test-suite/core/R04-invalid-uid.ttl (invalid)

The uid of the policy is the literal "policy1", not an IRI

Expected errors: "Policy uid is not an IRI"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "A Policy may have one uid, and it must be an IRI." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Policy uid is not an IRI) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 1 of 1 | 0 |
| agentodrl-shacl | "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:assignee" + "Less than 1 values on :perm1->odrl:constraint" + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: Policy uid is not an IRI) | 9 |
| odrl-engine-shacl | – | 0 of 1 (missing: Policy uid is not an IRI) | 0 |

## odrl-validator-test-suite/core/R05-invalid-profile-iri.ttl (invalid)

The profile of the policy is the literal "tosl", not an IRI

Expected errors: "Profile is not an IRI"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Profile must be an IRI." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Profile is not an IRI) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Profile is not an IRI) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:assignee" + "Less than 1 values on :perm1->odrl:constraint" + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: Profile is not an IRI) | 9 |
| odrl-engine-shacl | "Node :policy1 must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | 1 of 1 | 0 |

## odrl-validator-test-suite/core/R05-valid-profile-iri.ttl (valid)

The profile of the policy is the IRI of TOSL

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:assignee" + "Less than 1 values on :perm1->odrl:constraint" + "Less than 1 values on :file1->odrl:uid" | – | 9 |
| odrl-engine-shacl | – | – | 0 |

## odrl-validator-test-suite/core/R06-invalid-inheritfrom.ttl (invalid)

The policy inherits from :policy0, but :policy0 does not exist

Expected errors: "Parent policy not available"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "inheritFrom must reference an existing odrl:Policy." | 1 of 1 | 0 |
| odrlapi | "inheritsFrom must be used pointing to an existing policy" | 1 of 1 | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Parent policy not available) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:assignee" + "Less than 1 values on :perm1->odrl:constraint" + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: Parent policy not available) | 10 |
| odrl-engine-shacl | – | 0 of 1 (missing: Parent policy not available) | 0 |

## odrl-validator-test-suite/core/R06-valid-inheritfrom.ttl (valid)

The policy inherits from :policy0, and :policy0 is a policy of the same document

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy0->dc1:description" + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy0->dc1:creator" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:assignee" + "Less than 1 values on :perm1->odrl:constraint" + "Less than 1 values on :file1->odrl:uid" + "Less than 1 values on :proh1->odrl:assigner" + "Less than 1 values on :proh1->odrl:assignee" + "Less than 1 values on :proh1->odrl:constraint" | – | 15 |
| odrl-engine-shacl | – | – | 0 |

## odrl-validator-test-suite/core/R07-invalid-two-conflict-strategies.ttl (invalid)

The policy has two conflict strategies, odrl:perm and odrl:prohibit

Expected errors: "Several conflict strategies"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Conflict strategy must appear at most once and be a ConflictTerm: odrl:perm, odrl:prohibit, or odrl:invalid." | 1 of 1 | 0 |
| odrlapi | "Undefined conflict strategy while the policy does not use a profile." | 0 of 1 (missing: Several conflict strategies) | 1 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Several conflict strategies) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:assignee" + "Less than 1 values on :perm1->odrl:constraint" + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: Several conflict strategies) | 10 |
| odrl-engine-shacl | "Node :policy1 must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | 1 of 1 | 0 |

## odrl-validator-test-suite/core/R07-valid-one-conflict-strategy.ttl (valid)

The policy has one conflict strategy, odrl:prohibit

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | "Undefined conflict strategy while the policy does not use a profile." | – | 1 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:assignee" + "Less than 1 values on :perm1->odrl:constraint" + "Less than 1 values on :file1->odrl:uid" | – | 10 |
| odrl-engine-shacl | – | – | 0 |

## odrl-validator-test-suite/core/R08-invalid-unknown-conflict-strategy.ttl (invalid)

The conflict strategy :prohibitionsAlwaysWins is not an ODRL value, and the policy has no profile

Expected errors: "Unknown conflict strategy"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "The conflict strategy must be odrl:perm, odrl:prohibit or odrl:invalid, or a conflict term defined in a loaded profile." | 1 of 1 | 0 |
| odrlapi | "Undefined conflict strategy while the policy does not use a profile." | 1 of 1 | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Unknown conflict strategy) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:assignee" + "Less than 1 values on :perm1->odrl:constraint" + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: Unknown conflict strategy) | 10 |
| odrl-engine-shacl | "Node :policy1 must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | 1 of 1 | 0 |

## odrl-validator-test-suite/core/R09-invalid-offer-without-assigner.ttl (invalid)

The policy is an Offer, but the permission has no assigner

Expected errors: "Offer rule without assigner"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "An Offer rule must have one assigner." | 1 of 1 | 0 |
| odrlapi | "Rule in offer without assigner" | 1 of 1 | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Every Offer rule must identify an assigner" | 1 of 1 | 1 |
| agentodrl-shacl | "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:assignee" + "Less than 1 values on :perm1->odrl:constraint" + "Less than 1 values on :file1->odrl:uid" | 1 of 1 | 3 |
| odrl-engine-shacl | "A policy of type Offer should have at least one permission, prohibition or obligation rule with an assigner." | 1 of 1 | 0 |

## odrl-validator-test-suite/core/R10-invalid-agreement-without-assigner-and-assignee.ttl (invalid)

The policy is an Agreement, but the permission has no assigner and no assignee

Expected errors: "Agreement rule without assigner", "Agreement rule without assignee"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "An Agreement rule must have one assigner." + "An Agreement rule must have one assignee." | 2 of 2 | 0 |
| odrlapi | "Agreements must have an assigner and an assignee" + "Agreement must have an assigner and an assignee, either directly or on its rules" | 1 of 2 (missing: Agreement rule without assignee) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Every Agreement rule must identify assigner and assignee" | 1 of 2 (missing: Agreement rule without assignee) | 1 |
| agentodrl-shacl | "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:assignee" + "Less than 1 values on :perm1->odrl:constraint" + "Less than 1 values on :file1->odrl:uid" | 2 of 2 | 2 |
| odrl-engine-shacl | "A policy of type Agreement should have at least one permission, prohibition or obligation rule with an assigner and assignee." | 1 of 2 (missing: Agreement rule without assignee) | 0 |

## odrl-validator-test-suite/core/R100-invalid-party-partof.ttl (invalid)

The party is partOf :file2, which is an Asset, not a PartyCollection

Expected errors: "Party partOf is not a PartyCollection"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Assignee should be a supported party or a blank node with rdf:value." + "A Party must be partOf a PartyCollection, not an Asset or AssetCollection." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Party partOf is not a PartyCollection) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Party partOf is not a PartyCollection) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :alice->odrl:uid" + "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:constraint" + "Less than 1 values on :file2->odrl:uid" + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: Party partOf is not a PartyCollection) | 11 |
| odrl-engine-shacl | – | 0 of 1 (missing: Party partOf is not a PartyCollection) | 0 |

## odrl-validator-test-suite/core/R101-invalid-party-collection-source.ttl (invalid)

The source of the PartyCollection is the literal "list of employees", not an IRI

Expected errors: "PartyCollection source is not an IRI"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Assignee should be a supported party or a blank node with rdf:value." + "A PartyCollection may have one source, and it must be an IRI." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: PartyCollection source is not an IRI) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: PartyCollection source is not an IRI) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:constraint" + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: PartyCollection source is not an IRI) | 9 |
| odrl-engine-shacl | – | 0 of 1 (missing: PartyCollection source is not an IRI) | 0 |

## odrl-validator-test-suite/core/R102-invalid-party-collection-refinement.ttl (invalid)

The refinement of the PartyCollection is the literal "only managers", not a Constraint or LogicalConstraint

Expected errors: "PartyCollection refinement is not a Constraint"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Assignee should be a supported party or a blank node with rdf:value." + "Each PartyCollection refinement must be a Constraint or LogicalConstraint." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: PartyCollection refinement is not a Constraint) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: PartyCollection refinement is not a Constraint) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:constraint" + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: PartyCollection refinement is not a Constraint) | 9 |
| odrl-engine-shacl | – | 0 of 1 (missing: PartyCollection refinement is not a Constraint) | 0 |

## odrl-validator-test-suite/core/R103-invalid-asset-uid-literal.ttl (invalid)

The uid of the asset is the literal "file1", not an IRI

Expected errors: "Asset uid is not an IRI"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Target should be a supported asset or a blank node with rdf:value." + "An Asset may have one uid, and it must be an IRI." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Asset uid is not an IRI) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Asset uid is not an IRI) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:assignee" + "Less than 1 values on :perm1->odrl:constraint" | 0 of 1 (missing: Asset uid is not an IRI) | 9 |
| odrl-engine-shacl | – | 0 of 1 (missing: Asset uid is not an IRI) | 0 |

## odrl-validator-test-suite/core/R104-invalid-asset-partof.ttl (invalid)

The asset is partOf :alice, which is a Party, not an AssetCollection

Expected errors: "Asset partOf is not an AssetCollection"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Target should be a supported asset or a blank node with rdf:value." + "An Asset must be partOf an AssetCollection, not a Party or PartyCollection." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Asset partOf is not an AssetCollection) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Asset partOf is not an AssetCollection) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :alice->odrl:uid" + "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:assignee" + "Less than 1 values on :perm1->odrl:constraint" + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: Asset partOf is not an AssetCollection) | 11 |
| odrl-engine-shacl | – | 0 of 1 (missing: Asset partOf is not an AssetCollection) | 0 |

## odrl-validator-test-suite/core/R105-invalid-asset-collection-source.ttl (invalid)

The source of the AssetCollection is the literal "folder of reports", not an IRI

Expected errors: "AssetCollection source is not an IRI"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Target should be a supported asset or a blank node with rdf:value." + "An AssetCollection may have one source, and it must be an IRI." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: AssetCollection source is not an IRI) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: AssetCollection source is not an IRI) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:constraint" | 0 of 1 (missing: AssetCollection source is not an IRI) | 8 |
| odrl-engine-shacl | – | 0 of 1 (missing: AssetCollection source is not an IRI) | 0 |

## odrl-validator-test-suite/core/R106-invalid-asset-collection-refinement.ttl (invalid)

The refinement of the AssetCollection is the literal "only the reports of 2026", not a Constraint or LogicalConstraint

Expected errors: "AssetCollection refinement is not a Constraint"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Target should be a supported asset or a blank node with rdf:value." + "Each AssetCollection refinement must be a Constraint or LogicalConstraint." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: AssetCollection refinement is not a Constraint) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: AssetCollection refinement is not a Constraint) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:constraint" | 0 of 1 (missing: AssetCollection refinement is not a Constraint) | 8 |
| odrl-engine-shacl | – | 0 of 1 (missing: AssetCollection refinement is not a Constraint) | 0 |

## odrl-validator-test-suite/core/R107-valid-offer.ttl (valid)

The policy is typed as odrl:Offer, and the permission has an assigner

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "Less than 1 values on :alice->odrl:uid" + "Less than 1 values on :perm1->odrl:assignee" + "Less than 1 values on :perm1->odrl:constraint" + "Less than 1 values on :file1->odrl:uid" | – | 4 |
| odrl-engine-shacl | – | – | 0 |

## odrl-validator-test-suite/core/R108-invalid-permission-typed-as-duty.ttl (invalid)

The permission is typed as odrl:Duty, not as odrl:Permission

Expected errors: "Permission is not typed as Permission"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "A permission must be an odrl:Permission, not a Prohibition or Duty." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Permission is not typed as Permission) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Permission is not typed as Permission) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." + "Less than 1 values on :alice->odrl:uid" + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: Permission is not typed as Permission) | 9 |
| odrl-engine-shacl | – | 0 of 1 (missing: Permission is not typed as Permission) | 0 |

## odrl-validator-test-suite/core/R109-invalid-obligation-typed-as-permission.ttl (invalid)

The obligation is typed as odrl:Permission, not as odrl:Duty

Expected errors: "Obligation is not typed as Duty"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "An obligation must be an odrl:Duty, not a Permission or Prohibition." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Obligation is not typed as Duty) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Obligation is not typed as Duty) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." + "Less than 1 values on :alice->odrl:uid" + "Less than 1 values on :obl1->odrl:assigner" + "Less than 1 values on :obl1->odrl:constraint" + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: Obligation is not typed as Duty) | 11 |
| odrl-engine-shacl | – | 0 of 1 (missing: Obligation is not typed as Duty) | 0 |

## odrl-validator-test-suite/core/R11-invalid-rules-without-action-and-target.ttl (invalid)

A permission and a prohibition without action and without target

Expected errors: "Rule without action", "Permission without target", "Prohibition without target"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "A Permission must have one odrl:target." + "A Rule must have one action." + "A Prohibition must have one odrl:target." | 3 of 3 | 0 |
| odrlapi | "Permissions must have at least one target" | 1 of 3 (missing: Rule without action, Prohibition without target) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Permission must have at least one IRI action" + "Permission must have at least one IRI target" + "Prohibition must have at least one IRI action" + "Prohibition must have at least one IRI target" | 3 of 3 | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :perm1->odrl:action" + "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:assignee" + "Less than 1 values on :perm1->odrl:target" + "Less than 1 values on :perm1->odrl:constraint" + "Less than 1 values on :proh1->odrl:action" + "Less than 1 values on :proh1->odrl:assigner" + "Less than 1 values on :proh1->odrl:assignee" + "Less than 1 values on :proh1->odrl:target" + "Less than 1 values on :proh1->odrl:constraint" | 2 of 3 (missing: Prohibition without target) | 12 |
| odrl-engine-shacl | "Node :policy1 must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | 1 of 3 (missing: Permission without target, Prohibition without target) | 0 |

## odrl-validator-test-suite/core/R11-valid-rules-with-action-and-target.ttl (valid)

A permission and a prohibition, each one with one action and one target

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:assignee" + "Less than 1 values on :perm1->odrl:constraint" + "Less than 1 values on :file2->odrl:uid" + "Less than 1 values on :file1->odrl:uid" + "Less than 1 values on :proh1->odrl:assigner" + "Less than 1 values on :proh1->odrl:assignee" + "Less than 1 values on :proh1->odrl:constraint" | – | 14 |
| odrl-engine-shacl | – | – | 0 |

## odrl-validator-test-suite/core/R110-invalid-prohibition-typed-as-duty.ttl (invalid)

The prohibition is typed as odrl:Duty, not as odrl:Prohibition

Expected errors: "Prohibition is not typed as Prohibition"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "A prohibition must be an odrl:Prohibition, not a Permission or Duty." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Prohibition is not typed as Prohibition) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Prohibition is not typed as Prohibition) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." + "Less than 1 values on :alice->odrl:uid" + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: Prohibition is not typed as Prohibition) | 9 |
| odrl-engine-shacl | – | 0 of 1 (missing: Prohibition is not typed as Prohibition) | 0 |

## odrl-validator-test-suite/core/R111-invalid-policy-inherits-from-itself.ttl (invalid)

The policy inherits from itself

Expected errors: "Circular inheritance"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Normalization step failed. Error: V24. No policy can inherit directly or indirectly from itself" | 1 of 1 | 0 |
| odrlapi | "Policy inheritance graph cannot be cyclic!" | 1 of 1 | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Circular inheritance) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:assignee" + "Less than 1 values on :perm1->odrl:constraint" + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: Circular inheritance) | 10 |
| odrl-engine-shacl | – | 0 of 1 (missing: Circular inheritance) | 0 |

## odrl-validator-test-suite/core/R112-invalid-rule-uid-literal.ttl (invalid)

The uid of the permission is the literal "perm1", not an IRI

Expected errors: "Rule uid is not an IRI"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "A Rule may have one uid, and it must be an IRI." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Rule uid is not an IRI) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Rule uid is not an IRI) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:assignee" + "Less than 1 values on :perm1->odrl:constraint" + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: Rule uid is not an IRI) | 10 |
| odrl-engine-shacl | – | 0 of 1 (missing: Rule uid is not an IRI) | 0 |

## odrl-validator-test-suite/core/R114-invalid-refinement-literal.ttl (invalid)

The refinement of the action is the literal "only in black and white", not a Constraint or LogicalConstraint

Expected errors: "Action refinement is not a Constraint"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "An action with refinement must have a valid refinement." | 1 of 1 | 0 |
| odrlapi | "Undefined action while the policy does not use a profile." | 0 of 1 (missing: Action refinement is not a Constraint) | 1 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Permission must have at least one IRI action" | 0 of 1 (missing: Action refinement is not a Constraint) | 2 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:assignee" + "Less than 1 values on :perm1->odrl:constraint" + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: Action refinement is not a Constraint) | 10 |
| odrl-engine-shacl | – | 0 of 1 (missing: Action refinement is not a Constraint) | 0 |

## odrl-validator-test-suite/core/R12-invalid-action-literal.ttl (invalid)

The action is the literal "print", not an ODRL action

Expected errors: "Action is a literal"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Action should be a supported action or a blank node with rdf:value and odrl:refinement." + "Action is neither part of the ODRL Vocabulary nor typed as odrl:Action in a profile." + "An action refinement must have one rdf:value." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Action is a literal) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Permission must have at least one IRI action" | 1 of 1 | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:assignee" + "Less than 1 values on :perm1->odrl:constraint" + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: Action is a literal) | 10 |
| odrl-engine-shacl | "Node :policy1 must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" + "Actions should be identified either by an IRI directly, or as blank node with the IRI defined using the rdf:value property." | 1 of 1 | 0 |

## odrl-validator-test-suite/core/R12-valid-action-with-refinement.ttl (valid)

The action is a blank node with rdf:value odrl:print and a refinement

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | "Undefined action while the policy does not use a profile." | – | 1 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Permission must have at least one IRI action" | – | 2 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:assignee" + "Less than 1 values on :perm1->odrl:constraint" + "Less than 1 values on :file1->odrl:uid" + "The Constraint's 'odrl:uid' property is missing or not an IRI." | – | 11 |
| odrl-engine-shacl | – | – | 0 |

## odrl-validator-test-suite/core/R121-invalid-haspolicy-literal.ttl (invalid)

The asset hasPolicy the literal "policy1", not the IRI of a policy

Expected errors: "hasPolicy is not a Policy IRI"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | 0 of 1 (missing: hasPolicy is not a Policy IRI) | 0 |
| odrlapi | – | 0 of 1 (missing: hasPolicy is not a Policy IRI) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: hasPolicy is not a Policy IRI) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:assignee" + "Less than 1 values on :perm1->odrl:constraint" + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: hasPolicy is not a Policy IRI) | 10 |
| odrl-engine-shacl | "Value is not of Node Kind sh:IRI" + "Node Literal("policy1") must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | 0 of 1 (missing: hasPolicy is not a Policy IRI) | 2 |

## odrl-validator-test-suite/core/R14-valid-rule-with-two-targets.ttl (valid)

The permission has two targets. Normalization (N5) splits it into two permissions with one target each

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:assignee" + "Less than 1 values on :perm1->odrl:constraint" + "Less than 1 values on :file2->odrl:uid" + "Less than 1 values on :file1->odrl:uid" | – | 11 |
| odrl-engine-shacl | – | – | 0 |

## odrl-validator-test-suite/core/R15-invalid-target-literal.ttl (invalid)

The target is the literal "report.pdf", not an Asset or AssetCollection

Expected errors: "Target is a literal"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Target should be a supported asset or a blank node with rdf:value." + "An asset must be an IRI or a blank node." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Target is a literal) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Permission must have at least one IRI target" | 1 of 1 | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:assignee" + "Less than 1 values on :perm1->odrl:constraint" | 0 of 1 (missing: Target is a literal) | 9 |
| odrl-engine-shacl | – | 0 of 1 (missing: Target is a literal) | 0 |

## odrl-validator-test-suite/core/R15-valid-target-asset-collection.ttl (valid)

The target is an AssetCollection

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:assignee" + "Less than 1 values on :perm1->odrl:constraint" | – | 9 |
| odrl-engine-shacl | – | – | 0 |

## odrl-validator-test-suite/core/R16-valid-target-without-typed.ttl (valid)

The target and the assignee are not typed as odrl:Asset and odrl:Party. This only gives warnings, so the policy is valid

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:constraint" + "Less than 1 values on :proh1->odrl:assigner" + "Less than 1 values on :proh1->odrl:constraint" | – | 10 |
| odrl-engine-shacl | – | – | 0 |

## odrl-validator-test-suite/core/R17-valid-rule-with-two-assignees.ttl (valid)

The permission has two assignees. Normalization (N5) splits it into two permissions with one assignee each

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :alice->odrl:uid" + "Less than 1 values on :bob->odrl:uid" + "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:constraint" + "Less than 1 values on :file1->odrl:uid" | – | 11 |
| odrl-engine-shacl | – | – | 0 |

## odrl-validator-test-suite/core/R18-invalid-assignee-literal.ttl (invalid)

The assignee is the literal "Alice", not a Party or PartyCollection

Expected errors: "Party is a literal"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Assignee should be a supported party or a blank node with rdf:value." + "A party must be an IRI or a blank node." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Party is a literal) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Party is a literal) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:constraint" + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: Party is a literal) | 9 |
| odrl-engine-shacl | – | 0 of 1 (missing: Party is a literal) | 0 |

## odrl-validator-test-suite/core/R21-invalid-assigner-literal.ttl (invalid)

The assigner is the literal "Alice", not a Party or PartyCollection

Expected errors: "Party is a literal"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Assigner should be a supported party or a blank node with rdf:value." + "A party must be an IRI or a blank node." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Party is a literal) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Party is a literal) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :perm1->odrl:assignee" + "Less than 1 values on :perm1->odrl:constraint" + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: Party is a literal) | 9 |
| odrl-engine-shacl | – | 0 of 1 (missing: Party is a literal) | 0 |

## odrl-validator-test-suite/core/R23-invalid-constraint-literal.ttl (invalid)

The constraint is the literal "only until the end of 2026", not a Constraint or LogicalConstraint

Expected errors: "Constraint is a literal"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Each constraint must conform to ODRL constraint or ODRL logical constraint." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Constraint is a literal) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Constraint is a literal) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:assignee" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "The Constraint must have at least one 'odrl:leftOperand' of type 'odrl:Operand'." + "The Constraint must have at least one 'odrl:operator' of type 'odrl:Operator'." + "The Constraint must have at least one 'odrl:rightOperand' of type 'rdfs:Literal'." + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: Constraint is a literal) | 13 |
| odrl-engine-shacl | "Node Literal("only until the end of 2026") must conform to one or more shapes in [ sh:class odrl:Constraint ] , [ sh:class odrl:LogicalConstraint ]" | 1 of 1 | 0 |

## odrl-validator-test-suite/core/R24-invalid-unknown-operator.ttl (invalid)

The operator :approximately is not an ODRL operator, and the policy has no profile

Expected errors: "Unknown operator"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "The operator should be a standard ODRL operators or typed as odrl:Operator in a profile." + "A constraint term (leftOperand/operator) outside the ODRL vocabulary requires a declared odrl:profile." + "odrl:count is only compatible with comparison operators odrl:eq, odrl:gt, odrl:gteq, odrl:lt, odrl:lteq or odrl:neq." | 1 of 1 | 1 |
| odrlapi | "Undefined operator while the policy does not use a profile." | 1 of 1 | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Unknown operator) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:assignee" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: Unknown operator) | 10 |
| odrl-engine-shacl | "A constraint must have exactly one operator, which must be one of the 12 operator defined by ODRL." | 1 of 1 | 0 |

## odrl-validator-test-suite/core/R26-invalid-duty-shape.ttl (invalid)

The duty of the permission has no action

Expected errors: "Rule without action"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "A Rule must have one action." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Rule without action) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Duty must have at least one IRI action" | 1 of 1 | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:assignee" + "Less than 1 values on :perm1->odrl:constraint" + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: Rule without action) | 10 |
| odrl-engine-shacl | "Node :policy1 must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | 1 of 1 | 0 |

## odrl-validator-test-suite/core/R28-invalid-remedy-shape.ttl (invalid)

The remedy of the prohibition has no action

Expected errors: "Rule without action"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "A Rule must have one action." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Rule without action) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Duty must have at least one IRI action" | 1 of 1 | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :file1->odrl:uid" + "Less than 1 values on :proh1->odrl:assigner" + "Less than 1 values on :proh1->odrl:assignee" + "Less than 1 values on :proh1->odrl:constraint" | 0 of 1 (missing: Rule without action) | 10 |
| odrl-engine-shacl | "Node :policy1 must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | 1 of 1 | 0 |

## odrl-validator-test-suite/core/R29-invalid-remedy-with-consequence.ttl (invalid)

The remedy of the prohibition has a consequence

Expected errors: "Remedy with consequence"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "A remedy must not have a consequence." | 1 of 1 | 0 |
| odrlapi | "A remedy must not refer to a Duty that includes a consequence Duty." | 1 of 1 | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "A prohibition remedy must not have a consequence" | 1 of 1 | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :file1->odrl:uid" + "Less than 1 values on :proh1->odrl:assigner" + "Less than 1 values on :proh1->odrl:assignee" + "Less than 1 values on :proh1->odrl:constraint" | 0 of 1 (missing: Remedy with consequence) | 10 |
| odrl-engine-shacl | "A consequence or remedy must not have an outgoing odrl:consequence relation." | 1 of 1 | 0 |

## odrl-validator-test-suite/core/R30-invalid-consequence-shape.ttl (invalid)

The consequence of the obligation has no action

Expected errors: "Rule without action"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "A Rule must have one action." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Rule without action) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Duty must have at least one IRI action" | 1 of 1 | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: Rule without action) | 8 |
| odrl-engine-shacl | "Node :policy1 must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | 1 of 1 | 0 |

## odrl-validator-test-suite/core/R31-invalid-asset-collection-refinement-without-source.ttl (invalid)

The AssetCollection has a refinement, but no source

Expected errors: "Collection with refinement without source"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "A collection with refinement must have one source." | 1 of 1 | 0 |
| odrlapi | "The AssetCollection must have a odrl:source if using a refine." | 1 of 1 | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Collection with refinement without source) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:assignee" + "Less than 1 values on :perm1->odrl:constraint" + "The Constraint's 'odrl:uid' property is missing or not an IRI." | 0 of 1 (missing: Collection with refinement without source) | 10 |
| odrl-engine-shacl | – | 0 of 1 (missing: Collection with refinement without source) | 0 |

## odrl-validator-test-suite/core/R34-invalid-action-refinement.ttl (invalid)

The action is a blank node with a refinement, but without rdf:value

Expected errors: "Action refinement without rdf:value"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "An action refinement must have one rdf:value." + "A collection with refinement must have one source." | 1 of 1 | 1 |
| odrlapi | – | 0 of 1 (missing: Action refinement without rdf:value) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Permission must have at least one IRI action" | 0 of 1 (missing: Action refinement without rdf:value) | 2 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:assignee" + "Less than 1 values on :perm1->odrl:constraint" + "Less than 1 values on :file1->odrl:uid" + "The Constraint's 'odrl:uid' property is missing or not an IRI." | 0 of 1 (missing: Action refinement without rdf:value) | 11 |
| odrl-engine-shacl | "Actions should be identified either by an IRI directly, or as blank node with the IRI defined using the rdf:value property." | 1 of 1 | 0 |

## odrl-validator-test-suite/core/R36-invalid-constraint-without-leftoperand.ttl (invalid)

The constraint has no leftOperand

Expected errors: "Constraint without leftOperand"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Each constraint must conform to ODRL constraint or ODRL logical constraint." + "A Constraint must have one odrl:leftOperand." | 1 of 1 | 0 |
| odrlapi | "Constraints must have exactly one leftoperand." | 1 of 1 | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Constraint needs one IRI leftOperand" | 1 of 1 | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:assignee" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "The Constraint must have at least one 'odrl:leftOperand' of type 'odrl:Operand'." + "Less than 1 values on :file1->odrl:uid" | 1 of 1 | 10 |
| odrl-engine-shacl | "A constraint must have exactly one Left Operand." | 1 of 1 | 0 |

## odrl-validator-test-suite/core/R37-invalid-constraint-operators.ttl (invalid)

The constraint has two operators, odrl:gt and odrl:lt

Expected errors: "Several operators"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Each constraint must conform to ODRL constraint or ODRL logical constraint." + "A Constraint must have one odrl:operator." | 1 of 1 | 0 |
| odrlapi | "Constraints must have exactly one operator." | 0 of 1 (missing: Several operators) | 1 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Constraint needs one IRI operator" | 0 of 1 (missing: Several operators) | 2 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:assignee" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: Several operators) | 10 |
| odrl-engine-shacl | "A constraint must have exactly one operator, which must be one of the 12 operator defined by ODRL." | 1 of 1 | 0 |

## odrl-validator-test-suite/core/R38-invalid-constraint-rightoperand.ttl (invalid)

The constraint has a rightOperand and a rightOperandReference

Expected errors: "rightOperand and rightOperandReference together"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Each constraint must conform to ODRL constraint or ODRL logical constraint." + "A Constraint must have one of odrl:rightOperand or odrl:rightOperandReference (neither both nor none)." | 1 of 1 | 0 |
| odrlapi | "Constraints must have exactly one leftoperand, operator and rightoperand (or rightoperandreference) and rightoperandrefrence must be a uri" | 0 of 1 (missing: rightOperand and rightOperandReference together) | 1 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Constraint needs exactly one rightOperand or rightOperandReference" | 0 of 1 (missing: rightOperand and rightOperandReference together) | 2 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:assignee" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: rightOperand and rightOperandReference together) | 10 |
| odrl-engine-shacl | – | 0 of 1 (missing: rightOperand and rightOperandReference together) | 0 |

## odrl-validator-test-suite/core/R39-invalid-constraint-rightoperand.ttl (invalid)

The rightOperand is a blank node, not a literal, an IRI, an odrl:RightOperand or a list

Expected errors: "rightOperand is a blank node without value"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Each constraint must conform to ODRL constraint or ODRL logical constraint." + "A Constraint must declare exactly one odrl:rightOperand, given as a literal, an IRI, an odrl:RightOperand instance, or a list of these." + "The rightOperand of odrl:count must be an xsd:integer, not negative and greather than 1." | 1 of 1 | 1 |
| odrlapi | – | 0 of 1 (missing: rightOperand is a blank node without value) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: rightOperand is a blank node without value) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:assignee" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: rightOperand is a blank node without value) | 10 |
| odrl-engine-shacl | – | 0 of 1 (missing: rightOperand is a blank node without value) | 0 |

## odrl-validator-test-suite/core/R40-invalid-constraint-rightoperandreference.ttl (invalid)

The rightOperandReference is a literal, not an IRI

Expected errors: "rightOperandReference is a literal"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Each constraint must conform to ODRL constraint or ODRL logical constraint." + "A Constraint must declare exactly one odrl:rightOperandReference, given as an IRI or a list of IRIs." | 1 of 1 | 0 |
| odrlapi | "Constraints must have exactly one leftoperand, operator and rightoperand (or rightoperandreference) and rightoperandrefrence must be a uri" | 1 of 1 | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Constraint needs exactly one rightOperand or rightOperandReference" | 0 of 1 (missing: rightOperandReference is a literal) | 2 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:assignee" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "The Constraint must have at least one 'odrl:rightOperand' of type 'rdfs:Literal'." + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: rightOperandReference is a literal) | 11 |
| odrl-engine-shacl | "A constraint must have exactly one Right Operand which is either a literal, an IRI or an RDF List." | 0 of 1 (missing: rightOperandReference is a literal) | 1 |

## odrl-validator-test-suite/core/R43-invalid-logical-constraint.ttl (invalid)

The logical constraint has two logical operators, odrl:and and odrl:or

Expected errors: "Several logical operators"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Each constraint must conform to ODRL constraint or ODRL logical constraint." + "A LogicalConstraint must contain one of odrl:and, odrl:or, odrl:xone, or odrl:andSequence." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Several logical operators) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Several logical operators) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:assignee" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "The Constraint must have at least one 'odrl:leftOperand' of type 'odrl:Operand'." + "The Constraint must have at least one 'odrl:operator' of type 'odrl:Operator'." + "The Constraint must have at least one 'odrl:rightOperand' of type 'rdfs:Literal'." + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: Several logical operators) | 13 |
| odrl-engine-shacl | – | 0 of 1 (missing: Several logical operators) | 0 |

## odrl-validator-test-suite/core/R44-invalid-logical-constraint-list.ttl (invalid)

One element of the odrl:or list is the literal "education", not a Constraint

Expected errors: "Logical constraint operand is not a Constraint"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Each constraint must conform to ODRL constraint or ODRL logical constraint." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Logical constraint operand is not a Constraint) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Logical constraint operand is not a Constraint) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:assignee" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "The Constraint must have at least one 'odrl:leftOperand' of type 'odrl:Operand'." + "The Constraint must have at least one 'odrl:operator' of type 'odrl:Operator'." + "The Constraint must have at least one 'odrl:rightOperand' of type 'rdfs:Literal'." + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: Logical constraint operand is not a Constraint) | 13 |
| odrl-engine-shacl | – | 0 of 1 (missing: Logical constraint operand is not a Constraint) | 0 |

## odrl-validator-test-suite/core/R99-invalid-party-uid-literal.ttl (invalid)

The uid of the party is the literal "alice", not an IRI

Expected errors: "Party uid is not an IRI"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Assignee should be a supported party or a blank node with rdf:value." + "A Party may have one uid, and it must be an IRI." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Party uid is not an IRI) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Party uid is not an IRI) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:constraint" + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: Party uid is not an IRI) | 9 |
| odrl-engine-shacl | – | 0 of 1 (missing: Party uid is not an IRI) | 0 |

## odrl-validator-test-suite/constraints-compatibility/R45-invalid-absoluteposition-operator.ttl (invalid)

odrl:absolutePosition does not allow the operator odrl:isPartOf

Expected errors: "Operator not allowed for odrl:absolutePosition"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "odrl:absolutePosition is only compatible with comparison operators odrl:eq, odrl:gt, odrl:gteq, odrl:lt, odrl:lteq or odrl:neq." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Operator not allowed for odrl:absolutePosition) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Operator not allowed for odrl:absolutePosition) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :alice->odrl:uid" + "Less than 1 values on :perm1->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: Operator not allowed for odrl:absolutePosition) | 10 |
| odrl-engine-shacl | – | 0 of 1 (missing: Operator not allowed for odrl:absolutePosition) | 0 |

## odrl-validator-test-suite/constraints-compatibility/R46-invalid-absolutespatialposition-operator.ttl (invalid)

odrl:absoluteSpatialPosition does not allow the operator odrl:hasPart

Expected errors: "Operator not allowed for odrl:absoluteSpatialPosition"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "odrl:absoluteSpatialPosition is only compatible with comparison operators odrl:eq, odrl:gt, odrl:gteq, odrl:lt, odrl:lteq or odrl:neq." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Operator not allowed for odrl:absoluteSpatialPosition) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Operator not allowed for odrl:absoluteSpatialPosition) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :alice->odrl:uid" + "Less than 1 values on :perm1->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: Operator not allowed for odrl:absoluteSpatialPosition) | 10 |
| odrl-engine-shacl | – | 0 of 1 (missing: Operator not allowed for odrl:absoluteSpatialPosition) | 0 |

## odrl-validator-test-suite/constraints-compatibility/R47-invalid-absolutetemporalposition-operator.ttl (invalid)

odrl:absoluteTemporalPosition does not allow the operator odrl:isAnyOf

Expected errors: "Operator not allowed for odrl:absoluteTemporalPosition"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "odrl:absoluteTemporalPosition is only compatible with comparison operators odrl:eq, odrl:gt, odrl:gteq, odrl:lt, odrl:lteq or odrl:neq." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Operator not allowed for odrl:absoluteTemporalPosition) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Operator not allowed for odrl:absoluteTemporalPosition) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :alice->odrl:uid" + "Less than 1 values on :perm1->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: Operator not allowed for odrl:absoluteTemporalPosition) | 10 |
| odrl-engine-shacl | – | 0 of 1 (missing: Operator not allowed for odrl:absoluteTemporalPosition) | 0 |

## odrl-validator-test-suite/constraints-compatibility/R48-invalid-absolutesize-operator.ttl (invalid)

odrl:absoluteSize does not allow the operator odrl:isNoneOf

Expected errors: "Operator not allowed for odrl:absoluteSize"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "odrl:absoluteSize is only compatible with comparison operators odrl:eq, odrl:gt, odrl:gteq, odrl:lt, odrl:lteq or odrl:neq." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Operator not allowed for odrl:absoluteSize) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Operator not allowed for odrl:absoluteSize) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :alice->odrl:uid" + "Less than 1 values on :perm1->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: Operator not allowed for odrl:absoluteSize) | 10 |
| odrl-engine-shacl | – | 0 of 1 (missing: Operator not allowed for odrl:absoluteSize) | 0 |

## odrl-validator-test-suite/constraints-compatibility/R49-invalid-count-operator.ttl (invalid)

odrl:count does not allow the operator odrl:isAllOf

Expected errors: "Operator not allowed for odrl:count"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "odrl:count is only compatible with comparison operators odrl:eq, odrl:gt, odrl:gteq, odrl:lt, odrl:lteq or odrl:neq." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Operator not allowed for odrl:count) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Operator not allowed for odrl:count) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :alice->odrl:uid" + "Less than 1 values on :perm1->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: Operator not allowed for odrl:count) | 10 |
| odrl-engine-shacl | – | 0 of 1 (missing: Operator not allowed for odrl:count) | 0 |

## odrl-validator-test-suite/constraints-compatibility/R50-invalid-count-rightoperand.ttl (invalid)

The rightOperand of odrl:count is "-4"^^xsd:integer, but it must be a non-negative xsd:integer

Expected errors: "Wrong rightOperand for odrl:count"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "The rightOperand of odrl:count must be an xsd:integer, not negative and greather than 1." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Wrong rightOperand for odrl:count) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Wrong rightOperand for odrl:count) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :alice->odrl:uid" + "Less than 1 values on :perm1->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: Wrong rightOperand for odrl:count) | 10 |
| odrl-engine-shacl | – | 0 of 1 (missing: Wrong rightOperand for odrl:count) | 0 |

## odrl-validator-test-suite/constraints-compatibility/R51-invalid-datetime-operator.ttl (invalid)

odrl:dateTime does not allow the operator odrl:isA

Expected errors: "Operator not allowed for odrl:dateTime"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "odrl:dateTime must only be used with comparison operators odrl:eq, odrl:gt, odrl:gteq, odrl:lt, odrl:lteq or odrl:neq." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Operator not allowed for odrl:dateTime) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Operator not allowed for odrl:dateTime) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:assignee" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: Operator not allowed for odrl:dateTime) | 10 |
| odrl-engine-shacl | – | 0 of 1 (missing: Operator not allowed for odrl:dateTime) | 0 |

## odrl-validator-test-suite/constraints-compatibility/R51-valid-datetime-operator.ttl (valid)

odrl:dateTime with odrl:lt, which is allowed, and the rightOperand "2026-12-31"^^xsd:date

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:assignee" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :file1->odrl:uid" | – | 10 |
| odrl-engine-shacl | – | – | 0 |

## odrl-validator-test-suite/constraints-compatibility/R52-invalid-datetime-rightoperand.ttl (invalid)

The rightOperand of odrl:dateTime is "tomorrow", but it must be an xsd:date or xsd:dateTime

Expected errors: "Wrong rightOperand datatype for odrl:dateTime"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "The rightOperand of odrl:dateTime must be an xsd:date or xsd:dateTime." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Wrong rightOperand datatype for odrl:dateTime) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Wrong rightOperand datatype for odrl:dateTime) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:assignee" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: Wrong rightOperand datatype for odrl:dateTime) | 10 |
| odrl-engine-shacl | – | 0 of 1 (missing: Wrong rightOperand datatype for odrl:dateTime) | 0 |

## odrl-validator-test-suite/constraints-compatibility/R53-invalid-delayperiod-operator.ttl (invalid)

odrl:delayPeriod does not allow the operator odrl:lt

Expected errors: "Operator not allowed for odrl:delayPeriod"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "odrl:delayPeriod must only be used with odrl:eq, odrl:gt or odrl:gteq." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Operator not allowed for odrl:delayPeriod) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Operator not allowed for odrl:delayPeriod) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:assignee" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: Operator not allowed for odrl:delayPeriod) | 10 |
| odrl-engine-shacl | – | 0 of 1 (missing: Operator not allowed for odrl:delayPeriod) | 0 |

## odrl-validator-test-suite/constraints-compatibility/R54-invalid-delayperiod-rightoperand.ttl (invalid)

The rightOperand of odrl:delayPeriod is "30"^^xsd:integer, but it must be an xsd:duration

Expected errors: "rightOperand of odrl:delayPeriod is not a duration"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "The rightOperand of odrl:delayPeriod must be an xsd:duration." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: rightOperand of odrl:delayPeriod is not a duration) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: rightOperand of odrl:delayPeriod is not a duration) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:assignee" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: rightOperand of odrl:delayPeriod is not a duration) | 10 |
| odrl-engine-shacl | – | 0 of 1 (missing: rightOperand of odrl:delayPeriod is not a duration) | 0 |

## odrl-validator-test-suite/constraints-compatibility/R55-invalid-deliveryChannel-operator.ttl (invalid)

odrl:deliveryChannel does not allow the operator odrl:hasPart

Expected errors: "Operator not allowed for odrl:deliveryChannel"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "odrl:deliveryChannel must only be used with odrl:eq, odrl:neq, odrl:isAllOf, odrl:isAnyOf or odrl:isNoneOf." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Operator not allowed for odrl:deliveryChannel) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Operator not allowed for odrl:deliveryChannel) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:assignee" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: Operator not allowed for odrl:deliveryChannel) | 10 |
| odrl-engine-shacl | – | 0 of 1 (missing: Operator not allowed for odrl:deliveryChannel) | 0 |

## odrl-validator-test-suite/constraints-compatibility/R56-warning-deliveryChannel-rightoperand.ttl (valid)

The rightOperand of odrl:deliveryChannel is 1, which is not the expected type. This only gives a warning, so the policy is valid

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:assignee" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :file1->odrl:uid" | – | 10 |
| odrl-engine-shacl | – | – | 0 |

## odrl-validator-test-suite/constraints-compatibility/R57-invalid-elapsedTime-operator.ttl (invalid)

odrl:elapsedTime does not allow the operator odrl:gt

Expected errors: "Operator not allowed for odrl:elapsedTime"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "odrl:elapsedTime must only be used with odrl:eq, odrl:lt, odrl:lteq or odrl:neq." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Operator not allowed for odrl:elapsedTime) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Operator not allowed for odrl:elapsedTime) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:assignee" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: Operator not allowed for odrl:elapsedTime) | 10 |
| odrl-engine-shacl | – | 0 of 1 (missing: Operator not allowed for odrl:elapsedTime) | 0 |

## odrl-validator-test-suite/constraints-compatibility/R58-invalid-elapsedTime-rightoperand.ttl (invalid)

The rightOperand of odrl:elapsedTime is "5"^^xsd:double, but it must be an xsd:duration

Expected errors: "rightOperand of odrl:elapsedTime is not a duration"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "The rightOperand of odrl:elapsedTime must be an xsd:duration." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: rightOperand of odrl:elapsedTime is not a duration) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: rightOperand of odrl:elapsedTime is not a duration) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:assignee" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: rightOperand of odrl:elapsedTime is not a duration) | 10 |
| odrl-engine-shacl | – | 0 of 1 (missing: rightOperand of odrl:elapsedTime is not a duration) | 0 |

## odrl-validator-test-suite/constraints-compatibility/R59-invalid-event-operator.ttl (invalid)

odrl:event does not allow the operator odrl:isA

Expected errors: "Operator not allowed for odrl:event"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "odrl:event must only be used with comparison operators odrl:eq, odrl:gt, odrl:gteq, odrl:lt, odrl:lteq or odrl:neq." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Operator not allowed for odrl:event) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Operator not allowed for odrl:event) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:assignee" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: Operator not allowed for odrl:event) | 10 |
| odrl-engine-shacl | – | 0 of 1 (missing: Operator not allowed for odrl:event) | 0 |

## odrl-validator-test-suite/constraints-compatibility/R60-warning-event-rightoperand.ttl (valid)

The rightOperand of odrl:event is 2020, which is not the expected type. This only gives a warning, so the policy is valid

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :alice->odrl:uid" + "Less than 1 values on :perm1->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :file1->odrl:uid" | – | 10 |
| odrl-engine-shacl | – | – | 0 |

## odrl-validator-test-suite/constraints-compatibility/R61-invalid-fileformat-operator.ttl (invalid)

odrl:fileFormat does not allow the operator odrl:isAllOf

Expected errors: "Operator not allowed for odrl:fileFormat"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "odrl:fileFormat must only be used with odrl:eq, odrl:neq, odrl:isA, odrl:isAnyOf or odrl:isNoneOf." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Operator not allowed for odrl:fileFormat) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Operator not allowed for odrl:fileFormat) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:assignee" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: Operator not allowed for odrl:fileFormat) | 10 |
| odrl-engine-shacl | – | 0 of 1 (missing: Operator not allowed for odrl:fileFormat) | 0 |

## odrl-validator-test-suite/constraints-compatibility/R62-warning-fileformat-rightoperand.ttl (valid)

The rightOperand of odrl:fileFormat is 4, which is not the expected type. This only gives a warning, so the policy is valid

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:assignee" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :file1->odrl:uid" | – | 10 |
| odrl-engine-shacl | – | – | 0 |

## odrl-validator-test-suite/constraints-compatibility/R63-invalid-industry-operator.ttl (invalid)

odrl:industry does not allow the operator odrl:gt

Expected errors: "Operator not allowed for odrl:industry"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "odrl:industry must only be used with odrl:eq, odrl:neq, odrl:isA, odrl:isAnyOf or odrl:isNoneOf." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Operator not allowed for odrl:industry) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Operator not allowed for odrl:industry) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :alice->odrl:uid" + "Less than 1 values on :perm1->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: Operator not allowed for odrl:industry) | 10 |
| odrl-engine-shacl | – | 0 of 1 (missing: Operator not allowed for odrl:industry) | 0 |

## odrl-validator-test-suite/constraints-compatibility/R64-warning-industry-rightoperand.ttl (valid)

The rightOperand of odrl:industry is 2, which is not the expected type. This only gives a warning, so the policy is valid

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :alice->odrl:uid" + "Less than 1 values on :perm1->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :file1->odrl:uid" | – | 10 |
| odrl-engine-shacl | – | – | 0 |

## odrl-validator-test-suite/constraints-compatibility/R65-invalid-language-operator.ttl (invalid)

odrl:language does not allow the operator odrl:lteq

Expected errors: "Operator not allowed for odrl:language"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "odrl:language must only be used with odrl:eq, odrl:neq, odrl:isAnyOf or odrl:isNoneOf." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Operator not allowed for odrl:language) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Operator not allowed for odrl:language) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :alice->odrl:uid" + "Less than 1 values on :perm1->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: Operator not allowed for odrl:language) | 10 |
| odrl-engine-shacl | – | 0 of 1 (missing: Operator not allowed for odrl:language) | 0 |

## odrl-validator-test-suite/constraints-compatibility/R66-warning-language-rightoperand.ttl (valid)

The rightOperand of odrl:language is :spanish, which is not the expected type. This only gives a warning, so the policy is valid

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:assignee" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :file1->odrl:uid" | – | 10 |
| odrl-engine-shacl | – | – | 0 |

## odrl-validator-test-suite/constraints-compatibility/R67-invalid-media-operator.ttl (invalid)

odrl:media does not allow the operator odrl:isAllOf

Expected errors: "Operator not allowed for odrl:media"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "odrl:media must only be used with odrl:eq, odrl:neq, odrl:isAnyOf or odrl:isNoneOf." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Operator not allowed for odrl:media) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Operator not allowed for odrl:media) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :alice->odrl:uid" + "Less than 1 values on :perm1->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: Operator not allowed for odrl:media) | 10 |
| odrl-engine-shacl | – | 0 of 1 (missing: Operator not allowed for odrl:media) | 0 |

## odrl-validator-test-suite/constraints-compatibility/R68-warning-media-rightoperand.ttl (valid)

The rightOperand of odrl:media is :email, which is not the expected type. This only gives a warning, so the policy is valid

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:assignee" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :file1->odrl:uid" | – | 10 |
| odrl-engine-shacl | – | – | 0 |

## odrl-validator-test-suite/constraints-compatibility/R69-invalid-meteredtime-operator.ttl (invalid)

odrl:meteredTime does not allow the operator odrl:gteq

Expected errors: "Operator not allowed for odrl:meteredTime"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "odrl:meteredTime must only be used with odrl:eq, odrl:lt or odrl:lteq." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Operator not allowed for odrl:meteredTime) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Operator not allowed for odrl:meteredTime) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:assignee" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: Operator not allowed for odrl:meteredTime) | 10 |
| odrl-engine-shacl | – | 0 of 1 (missing: Operator not allowed for odrl:meteredTime) | 0 |

## odrl-validator-test-suite/constraints-compatibility/R70-invalid-meteredtime-rightoperand.ttl (invalid)

The rightOperand of odrl:meteredTime is "10 hours", but it must be an xsd:duration

Expected errors: "rightOperand of odrl:meteredTime is not a duration"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "The rightOperand of odrl:meteredTime must be an xsd:duration." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: rightOperand of odrl:meteredTime is not a duration) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: rightOperand of odrl:meteredTime is not a duration) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:assignee" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: rightOperand of odrl:meteredTime is not a duration) | 10 |
| odrl-engine-shacl | – | 0 of 1 (missing: rightOperand of odrl:meteredTime is not a duration) | 0 |

## odrl-validator-test-suite/constraints-compatibility/R71-invalid-payAmount-operator.ttl (invalid)

odrl:payAmount does not allow the operator odrl:isAnyOf

Expected errors: "Operator not allowed for odrl:payAmount"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "odrl:payAmount must only be used with comparison operators odrl:eq, odrl:gt, odrl:gteq, odrl:lt, odrl:lteq or odrl:neq." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Operator not allowed for odrl:payAmount) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Operator not allowed for odrl:payAmount) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:assignee" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: Operator not allowed for odrl:payAmount) | 10 |
| odrl-engine-shacl | – | 0 of 1 (missing: Operator not allowed for odrl:payAmount) | 0 |

## odrl-validator-test-suite/constraints-compatibility/R72-invalid-payamount-rightoperand.ttl (invalid)

The rightOperand of odrl:payAmount is "ten", but it must be an xsd:decimal

Expected errors: "rightOperand of odrl:payAmount is not a decimal"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "The rightOperand of odrl:payAmount must be an xsd:decimal." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: rightOperand of odrl:payAmount is not a decimal) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: rightOperand of odrl:payAmount is not a decimal) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:assignee" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: rightOperand of odrl:payAmount is not a decimal) | 10 |
| odrl-engine-shacl | – | 0 of 1 (missing: rightOperand of odrl:payAmount is not a decimal) | 0 |

## odrl-validator-test-suite/constraints-compatibility/R73-invalid-percentage-operator.ttl (invalid)

odrl:percentage does not allow the operator odrl:isAnyOf

Expected errors: "Operator not allowed for odrl:percentage"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "odrl:percentage must only be used with comparison operators odrl:eq, odrl:gt, odrl:gteq, odrl:lt, odrl:lteq or odrl:neq." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Operator not allowed for odrl:percentage) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Operator not allowed for odrl:percentage) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :alice->odrl:uid" + "Less than 1 values on :perm1->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: Operator not allowed for odrl:percentage) | 10 |
| odrl-engine-shacl | – | 0 of 1 (missing: Operator not allowed for odrl:percentage) | 0 |

## odrl-validator-test-suite/constraints-compatibility/R74-invalid-percentage-rightoperand.ttl (invalid)

The rightOperand of odrl:percentage is "150"^^xsd:decimal, but it must be an xsd:decimal from 0 to 100

Expected errors: "Wrong rightOperand for odrl:percentage"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "The rightOperand of odrl:percentage must be an xsd:decimal from 0 to 100." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Wrong rightOperand for odrl:percentage) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Wrong rightOperand for odrl:percentage) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:assignee" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: Wrong rightOperand for odrl:percentage) | 10 |
| odrl-engine-shacl | – | 0 of 1 (missing: Wrong rightOperand for odrl:percentage) | 0 |

## odrl-validator-test-suite/constraints-compatibility/R75-invalid-product-operator.ttl (invalid)

odrl:product does not allow the operator odrl:lt

Expected errors: "Operator not allowed for odrl:product"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "odrl:product must only be used with odrl:eq, odrl:neq, odrl:isA, odrl:isAnyOf or odrl:isNoneOf." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Operator not allowed for odrl:product) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Operator not allowed for odrl:product) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :alice->odrl:uid" + "Less than 1 values on :perm1->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: Operator not allowed for odrl:product) | 10 |
| odrl-engine-shacl | – | 0 of 1 (missing: Operator not allowed for odrl:product) | 0 |

## odrl-validator-test-suite/constraints-compatibility/R76-warning-product-rightoperand.ttl (valid)

The rightOperand of odrl:product is 42, which is not the expected type. This only gives a warning, so the policy is valid

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:assignee" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :file1->odrl:uid" | – | 10 |
| odrl-engine-shacl | – | – | 0 |

## odrl-validator-test-suite/constraints-compatibility/R77-invalid-purpose-operator.ttl (invalid)

odrl:purpose does not allow the operator odrl:gt

Expected errors: "Operator not allowed for odrl:purpose"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "odrl:purpose must only be used with odrl:eq, odrl:neq, odrl:isA, odrl:isAnyOf or odrl:isNoneOf." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Operator not allowed for odrl:purpose) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Operator not allowed for odrl:purpose) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :alice->odrl:uid" + "Less than 1 values on :perm1->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: Operator not allowed for odrl:purpose) | 10 |
| odrl-engine-shacl | – | 0 of 1 (missing: Operator not allowed for odrl:purpose) | 0 |

## odrl-validator-test-suite/constraints-compatibility/R78-warning-purpose-rightoperand.ttl (valid)

The rightOperand of odrl:purpose is true, which is not the expected type. This only gives a warning, so the policy is valid

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:assignee" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :file1->odrl:uid" | – | 10 |
| odrl-engine-shacl | – | – | 0 |

## odrl-validator-test-suite/constraints-compatibility/R79-invalid-recipient-operator.ttl (invalid)

odrl:recipient does not allow the operator odrl:gteq

Expected errors: "Operator not allowed for odrl:recipient"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "odrl:recipient must only be used with odrl:eq, odrl:neq, odrl:isA, odrl:isAnyOf or odrl:isNoneOf." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Operator not allowed for odrl:recipient) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Operator not allowed for odrl:recipient) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :alice->odrl:uid" + "Less than 1 values on :perm1->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: Operator not allowed for odrl:recipient) | 10 |
| odrl-engine-shacl | – | 0 of 1 (missing: Operator not allowed for odrl:recipient) | 0 |

## odrl-validator-test-suite/constraints-compatibility/R80-warning-recipient-rightoperand.ttl (valid)

The rightOperand of odrl:recipient is 7, which is not the expected type. This only gives a warning, so the policy is valid

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:assignee" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :file1->odrl:uid" | – | 10 |
| odrl-engine-shacl | – | – | 0 |

## odrl-validator-test-suite/constraints-compatibility/R81-invalid-relativeposition-operator.ttl (invalid)

odrl:relativePosition does not allow the operator odrl:isA

Expected errors: "Operator not allowed for odrl:relativePosition"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "odrl:relativePosition must only be used with comparison operators odrl:eq, odrl:gt, odrl:gteq, odrl:lt, odrl:lteq or odrl:neq." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Operator not allowed for odrl:relativePosition) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Operator not allowed for odrl:relativePosition) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :alice->odrl:uid" + "Less than 1 values on :perm1->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: Operator not allowed for odrl:relativePosition) | 10 |
| odrl-engine-shacl | – | 0 of 1 (missing: Operator not allowed for odrl:relativePosition) | 0 |

## odrl-validator-test-suite/constraints-compatibility/R82-invalid-relativespatialposition-operator.ttl (invalid)

odrl:relativeSpatialPosition does not allow the operator odrl:isNoneOf

Expected errors: "Operator not allowed for odrl:relativeSpatialPosition"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "odrl:relativeSpatialPosition must only be used with comparison operators odrl:eq, odrl:gt, odrl:gteq, odrl:lt, odrl:lteq or odrl:neq." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Operator not allowed for odrl:relativeSpatialPosition) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Operator not allowed for odrl:relativeSpatialPosition) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :alice->odrl:uid" + "Less than 1 values on :perm1->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: Operator not allowed for odrl:relativeSpatialPosition) | 10 |
| odrl-engine-shacl | – | 0 of 1 (missing: Operator not allowed for odrl:relativeSpatialPosition) | 0 |

## odrl-validator-test-suite/constraints-compatibility/R83-invalid-relativetemporalposition-operator.ttl (invalid)

odrl:relativeTemporalPosition does not allow the operator odrl:isPartOf

Expected errors: "Operator not allowed for odrl:relativeTemporalPosition"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "odrl:relativeTemporalPosition must only be used with comparison operators odrl:eq, odrl:gt, odrl:gteq, odrl:lt, odrl:lteq or odrl:neq." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Operator not allowed for odrl:relativeTemporalPosition) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Operator not allowed for odrl:relativeTemporalPosition) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :alice->odrl:uid" + "Less than 1 values on :perm1->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: Operator not allowed for odrl:relativeTemporalPosition) | 10 |
| odrl-engine-shacl | – | 0 of 1 (missing: Operator not allowed for odrl:relativeTemporalPosition) | 0 |

## odrl-validator-test-suite/constraints-compatibility/R84-invalid-relativesize-operator.ttl (invalid)

odrl:relativeSize does not allow the operator odrl:hasPart

Expected errors: "Operator not allowed for odrl:relativeSize"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "odrl:relativeSize must only be used with comparison operators odrl:eq, odrl:gt, odrl:gteq, odrl:lt, odrl:lteq or odrl:neq." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Operator not allowed for odrl:relativeSize) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Operator not allowed for odrl:relativeSize) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :alice->odrl:uid" + "Less than 1 values on :perm1->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: Operator not allowed for odrl:relativeSize) | 10 |
| odrl-engine-shacl | – | 0 of 1 (missing: Operator not allowed for odrl:relativeSize) | 0 |

## odrl-validator-test-suite/constraints-compatibility/R85-invalid-resolution-operator.ttl (invalid)

odrl:resolution does not allow the operator odrl:isAllOf

Expected errors: "Operator not allowed for odrl:resolution"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "odrl:resolution must only be used with comparison operators odrl:eq, odrl:gt, odrl:gteq, odrl:lt, odrl:lteq or odrl:neq." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Operator not allowed for odrl:resolution) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Operator not allowed for odrl:resolution) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :alice->odrl:uid" + "Less than 1 values on :perm1->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: Operator not allowed for odrl:resolution) | 10 |
| odrl-engine-shacl | – | 0 of 1 (missing: Operator not allowed for odrl:resolution) | 0 |

## odrl-validator-test-suite/constraints-compatibility/R86-invalid-spatial-operator.ttl (invalid)

odrl:spatial does not allow the operator odrl:gt

Expected errors: "Operator not allowed for odrl:spatial"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "odrl:spatial must only be used with odrl:eq, odrl:neq, odrl:isAnyOf or odrl:isNoneOf." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Operator not allowed for odrl:spatial) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Operator not allowed for odrl:spatial) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:assignee" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: Operator not allowed for odrl:spatial) | 10 |
| odrl-engine-shacl | – | 0 of 1 (missing: Operator not allowed for odrl:spatial) | 0 |

## odrl-validator-test-suite/constraints-compatibility/R87-invalid-spatial-rightoperand.ttl (invalid)

The rightOperand of odrl:spatial is "Spain", but it must be an IRI or a list of IRIs

Expected errors: "rightOperand of odrl:spatial is not an IRI"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "The rightOperand of odrl:spatial must be an IRI or a list of IRIs." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: rightOperand of odrl:spatial is not an IRI) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: rightOperand of odrl:spatial is not an IRI) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:assignee" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: rightOperand of odrl:spatial is not an IRI) | 10 |
| odrl-engine-shacl | – | 0 of 1 (missing: rightOperand of odrl:spatial is not an IRI) | 0 |

## odrl-validator-test-suite/constraints-compatibility/R88-invalid-spatialcoordinates-operator.ttl (invalid)

odrl:spatialCoordinates does not allow the operator odrl:isA

Expected errors: "Operator not allowed for odrl:spatialCoordinates"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "odrl:spatialCoordinates must only be used with odrl:eq or odrl:neq." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Operator not allowed for odrl:spatialCoordinates) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Operator not allowed for odrl:spatialCoordinates) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:assignee" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: Operator not allowed for odrl:spatialCoordinates) | 10 |
| odrl-engine-shacl | – | 0 of 1 (missing: Operator not allowed for odrl:spatialCoordinates) | 0 |

## odrl-validator-test-suite/constraints-compatibility/R89-invalid-systemdevice-operator.ttl (invalid)

odrl:systemDevice does not allow the operator odrl:isPartOf

Expected errors: "Operator not allowed for odrl:systemDevice"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "odrl:systemDevice must only be used with odrl:eq, odrl:neq, odrl:isAnyOf or odrl:isNoneOf." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Operator not allowed for odrl:systemDevice) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Operator not allowed for odrl:systemDevice) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :alice->odrl:uid" + "Less than 1 values on :perm1->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: Operator not allowed for odrl:systemDevice) | 10 |
| odrl-engine-shacl | – | 0 of 1 (missing: Operator not allowed for odrl:systemDevice) | 0 |

## odrl-validator-test-suite/constraints-compatibility/R90-warning-systemdevice-rightoperand.ttl (valid)

The rightOperand of odrl:systemDevice is 3, which is not the expected type. This only gives a warning, so the policy is valid

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:assignee" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :file1->odrl:uid" | – | 10 |
| odrl-engine-shacl | – | – | 0 |

## odrl-validator-test-suite/constraints-compatibility/R91-invalid-timeinterval-operator.ttl (invalid)

odrl:timeInterval does not allow the operator odrl:lt

Expected errors: "Operator not allowed for odrl:timeInterval"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "odrl:timeInterval must only be used with odrl:eq." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Operator not allowed for odrl:timeInterval) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Operator not allowed for odrl:timeInterval) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:assignee" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: Operator not allowed for odrl:timeInterval) | 10 |
| odrl-engine-shacl | – | 0 of 1 (missing: Operator not allowed for odrl:timeInterval) | 0 |

## odrl-validator-test-suite/constraints-compatibility/R92-invalid-timeinterval-rightoperand.ttl (invalid)

The rightOperand of odrl:timeInterval is "2026-12-31T00:00:00"^^xsd:dateTime, but it must be an xsd:duration

Expected errors: "rightOperand of odrl:timeInterval is not a duration"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "The rightOperand of odrl:timeInterval must be an xsd:duration." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: rightOperand of odrl:timeInterval is not a duration) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: rightOperand of odrl:timeInterval is not a duration) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:assignee" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: rightOperand of odrl:timeInterval is not a duration) | 10 |
| odrl-engine-shacl | – | 0 of 1 (missing: rightOperand of odrl:timeInterval is not a duration) | 0 |

## odrl-validator-test-suite/constraints-compatibility/R93-invalid-unitofcount-operator.ttl (invalid)

odrl:unitOfCount does not allow the operator odrl:isAnyOf

Expected errors: "Operator not allowed for odrl:unitOfCount"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "odrl:unitOfCount must only be used with odrl:eq or odrl:neq." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Operator not allowed for odrl:unitOfCount) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Operator not allowed for odrl:unitOfCount) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :alice->odrl:uid" + "Less than 1 values on :perm1->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: Operator not allowed for odrl:unitOfCount) | 10 |
| odrl-engine-shacl | – | 0 of 1 (missing: Operator not allowed for odrl:unitOfCount) | 0 |

## odrl-validator-test-suite/constraints-compatibility/R94-warning-unitofcount-rightoperand.ttl (valid)

The rightOperand of odrl:unitOfCount is <http://example.com/units/user>, which is not the expected type. This only gives a warning, so the policy is valid

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:assignee" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :file1->odrl:uid" | – | 10 |
| odrl-engine-shacl | – | – | 0 |

## odrl-validator-test-suite/constraints-compatibility/R95-invalid-version-operator.ttl (invalid)

odrl:version does not allow the operator odrl:lt

Expected errors: "Operator not allowed for odrl:version"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "odrl:version must only be used with odrl:eq, odrl:neq, odrl:isAnyOf or odrl:isNoneOf." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Operator not allowed for odrl:version) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Operator not allowed for odrl:version) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :alice->odrl:uid" + "Less than 1 values on :perm1->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: Operator not allowed for odrl:version) | 10 |
| odrl-engine-shacl | – | 0 of 1 (missing: Operator not allowed for odrl:version) | 0 |

## odrl-validator-test-suite/constraints-compatibility/R96-warning-version-rightoperand.ttl (valid)

The rightOperand of odrl:version is 2.0, which is not the expected type. This only gives a warning, so the policy is valid

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:assignee" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :file1->odrl:uid" | – | 10 |
| odrl-engine-shacl | – | – | 0 |

## odrl-validator-test-suite/constraints-compatibility/R97-invalid-virtuallocation-operator.ttl (invalid)

odrl:virtualLocation does not allow the operator odrl:hasPart

Expected errors: "Operator not allowed for odrl:virtualLocation"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "odrl:virtualLocation must only be used with odrl:eq, odrl:neq, odrl:isAnyOf or odrl:isNoneOf." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Operator not allowed for odrl:virtualLocation) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Operator not allowed for odrl:virtualLocation) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :alice->odrl:uid" + "Less than 1 values on :perm1->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: Operator not allowed for odrl:virtualLocation) | 10 |
| odrl-engine-shacl | – | 0 of 1 (missing: Operator not allowed for odrl:virtualLocation) | 0 |

## odrl-validator-test-suite/constraints-compatibility/R98-warning-virtuallocation-rightoperand.ttl (valid)

The rightOperand of odrl:virtualLocation is <http://example.com/web>, which is not the expected type. This only gives a warning, so the policy is valid

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:assignee" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :file1->odrl:uid" | – | 10 |
| odrl-engine-shacl | – | – | 0 |

## odrl-validator-test-suite/normalization/N1-valid-properties-outside-the-rules.ttl (valid)

The assignee, assigner and target are given from outside the rule (assigneeOf, assignerOf, hasPolicy). After N1 the permission has them, so it has a target

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Permission must have at least one IRI target" | – | 2 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :alice->odrl:uid" + "Less than 1 values on :bob->odrl:uid" + "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:assignee" + "Less than 1 values on :perm1->odrl:target" + "Less than 1 values on :perm1->odrl:constraint" + "Less than 1 values on :file1->odrl:uid" | – | 13 |
| odrl-engine-shacl | "Node :policy1 must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" + "Node :perm1 must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | – | 2 |

## odrl-validator-test-suite/normalization/N2-valid-untyped-rules.ttl (valid)

The permission and the duty have no rdf:type. N2 adds odrl:Permission and odrl:Duty from the property that links them to the policy

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." + "Less than 1 values on :file1->odrl:uid" | – | 8 |
| odrl-engine-shacl | – | – | 0 |

## odrl-validator-test-suite/normalization/N3-valid-inherited-rules.ttl (valid)

The Offer inherits the prohibition of its parent policy. After N3 the prohibition is part of the Offer and has an assigner

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Every Offer rule must identify an assigner" | – | 2 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy0->dc1:description" + "Less than 1 values on :policy0->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :alice->odrl:uid" + "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:assignee" + "Less than 1 values on :perm1->odrl:constraint" + "Less than 1 values on :file1->odrl:uid" + "Less than 1 values on :proh1->odrl:assigner" + "Less than 1 values on :proh1->odrl:assignee" + "Less than 1 values on :proh1->odrl:constraint" | – | 14 |
| odrl-engine-shacl | – | – | 0 |

## odrl-validator-test-suite/normalization/N4-valid-compact-policy.ttl (valid)

The assigner, assignee and target are in the Agreement, not in the rules. After N4 every rule has them, so R10 is met

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Every Agreement rule must identify assigner and assignee" | – | 2 |
| agentodrl-shacl | "Less than 1 values on :alice->odrl:uid" + "Less than 1 values on :bob->odrl:uid" + "Less than 1 values on :file1->odrl:uid" | – | 3 |
| odrl-engine-shacl | – | – | 0 |

## odrl-validator-test-suite/normalization/N5-valid-compound-rule.ttl (valid)

One permission with two assignees and two actions. After N5 there are four permissions with one assignee and one action each

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :alice->odrl:uid" + "Less than 1 values on :bob->odrl:uid" + "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:constraint" + "Less than 1 values on :file1->odrl:uid" | – | 11 |
| odrl-engine-shacl | – | – | 0 |

## odrl-validator-test-suite/normalization/N6-conflict-included-action.ttl (valid)

odrl:print is included in odrl:use. After N6 the prohibition of use is also a prohibition of print, so it conflicts with the permission to print

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :alice->odrl:uid" + "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:constraint" + "Less than 1 values on :file1->odrl:uid" + "Less than 1 values on :proh1->odrl:assigner" + "Less than 1 values on :proh1->odrl:constraint" | – | 12 |
| odrl-engine-shacl | – | – | 0 |

## odrl-validator-test-suite/normalization/N7-conflict-implied-action.ttl (valid)

odrl:move implies odrl:delete (declared in the file). After N7 the permission to move is also a permission to delete, so it conflicts with the prohibition to delete

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :alice->odrl:uid" + "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:constraint" + "Less than 1 values on :file1->odrl:uid" + "Less than 1 values on :proh1->odrl:assigner" + "Less than 1 values on :proh1->odrl:constraint" | – | 12 |
| odrl-engine-shacl | – | – | 0 |

## odrl-validator-test-suite/normalization/N8-conflict-asset-in-collection.ttl (valid)

:file1 is part of the AssetCollection :reports. After N8 the prohibition on :reports is also on :file1, so it conflicts with the permission on :file1

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | "Permissions must have at least one target" | – | 1 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :alice->odrl:uid" + "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:constraint" + "Less than 1 values on :file1->odrl:uid" + "Less than 1 values on :proh1->odrl:assigner" + "Less than 1 values on :proh1->odrl:constraint" | – | 12 |
| odrl-engine-shacl | – | – | 0 |

## odrl-validator-test-suite/normalization/N9-conflict-party-in-collection.ttl (valid)

:alice is part of the PartyCollection :employees. After N9 the prohibition for :employees is also for :alice, so it conflicts with the permission for :alice

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :alice->odrl:uid" + "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:constraint" + "Less than 1 values on :file1->odrl:uid" + "Less than 1 values on :proh1->odrl:assigner" + "Less than 1 values on :proh1->odrl:constraint" | – | 12 |
| odrl-engine-shacl | – | – | 0 |

## odrl-validator-test-suite/normalization/N10-no-conflict-replaced-policy.ttl (valid)

:policy1 has a conflict, but it is replaced by :policy2. After N10 only :policy2 counts, and it has no conflict

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy2->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "Less than 1 values on :policy2->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :proh1->odrl:assigner" + "Less than 1 values on :proh1->odrl:constraint" + "Less than 1 values on :file1->odrl:uid" + "Less than 1 values on :alice->odrl:uid" + "Less than 1 values on :perm2->odrl:assigner" + "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm2->odrl:constraint" + "Less than 1 values on :perm1->odrl:constraint" | – | 16 |
| odrl-engine-shacl | – | – | 0 |

## odrl-validator-test-suite/profiles/R13-invalid-action-not-in-profile.ttl (invalid)

The policy declares the TOSL profile, but tosl:fly is not an action of TOSL

Expected errors: "Unknown action"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Action is neither part of the ODRL Vocabulary nor typed as odrl:Action in a profile." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Unknown action) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Unknown action) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :alice->odrl:uid" + "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:constraint" + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: Unknown action) | 9 |
| odrl-engine-shacl | – | 0 of 1 (missing: Unknown action) | 0 |

## odrl-validator-test-suite/profiles/R32-invalid-tosl-action-without-profile.ttl (invalid)

tosl:terminate is a TOSL action, but the policy does not declare the TOSL profile

Expected errors: "Unknown action"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Action is neither part of the ODRL Vocabulary nor typed as odrl:Action in a profile." + "An action outside the ODRL vocabulary requires a declared odrl:profile." | 1 of 1 | 0 |
| odrlapi | "Undefined action while the policy does not use a profile." | 1 of 1 | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Unknown action) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :alice->odrl:uid" + "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:constraint" + "Less than 1 values on :agreement->odrl:uid" | 0 of 1 (missing: Unknown action) | 10 |
| odrl-engine-shacl | – | 0 of 1 (missing: Unknown action) | 0 |

## odrl-validator-test-suite/profiles/R33-invalid-dpv-leftoperand-without-profile.ttl (invalid)

dpv-odrl:Purpose is a DPV-ODRL leftOperand, but the policy does not declare the DPV-ODRL profile

Expected errors: "Unknown leftOperand"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "The constraint leftOperand should be part of the ODRL vocabulary or typed as odrl:LeftOperand in a profile." + "A constraint term (leftOperand/operator) outside the ODRL vocabulary requires a declared odrl:profile." | 1 of 1 | 0 |
| odrlapi | "Undefined left operand while the policy does not use a profile." | 1 of 1 | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Unknown leftOperand) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :alice->odrl:uid" + "Less than 1 values on :perm1->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: Unknown leftOperand) | 10 |
| odrl-engine-shacl | – | 0 of 1 (missing: Unknown leftOperand) | 0 |

## odrl-validator-test-suite/profiles/R33-valid-tosl-leftoperand-with-profile.ttl (valid)

tosl:compliance is a TOSL leftOperand, and the policy declares the TOSL profile

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :alice->odrl:uid" + "Less than 1 values on :perm1->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :file1->odrl:uid" | – | 9 |
| odrl-engine-shacl | – | – | 0 |

## odrl-validator-test-suite/profiles/R41-invalid-leftoperand-not-in-profile.ttl (invalid)

The policy declares the TOSL profile, but tosl:shoeSize is not a leftOperand of TOSL

Expected errors: "Unknown leftOperand"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "The constraint leftOperand should be part of the ODRL vocabulary or typed as odrl:LeftOperand in a profile." + "A constraint term (leftOperand/operator) outside the ODRL vocabulary requires a declared odrl:profile." | 1 of 1 | 0 |
| odrlapi | "Undefined left operand while the policy does not use a profile." | 1 of 1 | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Unknown leftOperand) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :alice->odrl:uid" + "Less than 1 values on :perm1->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: Unknown leftOperand) | 10 |
| odrl-engine-shacl | – | 0 of 1 (missing: Unknown leftOperand) | 0 |

## odrl-validator-test-suite/conflicts/I1-conflict-duty-and-prohibition.ttl (valid)

Alice must use file1 (obligation), may use it (permission) and must not use it (prohibition)

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :alice->odrl:uid" + "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:constraint" + "Less than 1 values on :file1->odrl:uid" + "Less than 1 values on :proh1->odrl:assigner" + "Less than 1 values on :proh1->odrl:constraint" | – | 12 |
| odrl-engine-shacl | – | – | 0 |

## odrl-validator-test-suite/conflicts/I2-conflict-permission-and-prohibition.ttl (valid)

Alice may use file1 and must not use it

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :alice->odrl:uid" + "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:constraint" + "Less than 1 values on :file1->odrl:uid" + "Less than 1 values on :proh1->odrl:assigner" + "Less than 1 values on :proh1->odrl:constraint" | – | 12 |
| odrl-engine-shacl | – | – | 0 |

## odrl-validator-test-suite/conflicts/I2-no-conflict-different-assignee.ttl (valid)

Alice may use file1 and Bob must not use it, so there is no conflict

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :alice->odrl:uid" + "Less than 1 values on :bob->odrl:uid" + "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:constraint" + "Less than 1 values on :file1->odrl:uid" + "Less than 1 values on :proh1->odrl:assigner" + "Less than 1 values on :proh1->odrl:constraint" | – | 13 |
| odrl-engine-shacl | – | – | 0 |

## odrl-validator-test-suite/conflicts/I3-conflict-purpose-with-two-values.ttl (valid)

The purpose must be both dpv:Advertising and dpv:NonCommercialResearch, so the permission can never be used

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on ex:policy1->dc1:description" + "Less than 1 values on ex:policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on ex:permission1->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." | – | 7 |
| odrl-engine-shacl | – | – | 0 |

## odrl-validator-test-suite/conflicts/I1-conflict-duty-of-permission.ttl (valid)

To distribute file1 Alice must attribute file2, but she must not attribute file2, so the permission can never be used

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :alice->odrl:uid" + "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:constraint" + "Less than 1 values on :file2->odrl:uid" + "Less than 1 values on :file1->odrl:uid" + "Less than 1 values on :proh1->odrl:assigner" + "Less than 1 values on :proh1->odrl:constraint" | – | 13 |
| odrl-engine-shacl | – | – | 0 |

## odrl-validator-test-suite/conflicts/I1-no-conflict-different-target.ttl (valid)

Alice must delete file1 and must not delete file2, so there is no conflict

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :alice->odrl:uid" + "Less than 1 values on :file2->odrl:uid" + "Less than 1 values on :file1->odrl:uid" + "Less than 1 values on :proh1->odrl:assigner" + "Less than 1 values on :proh1->odrl:constraint" | – | 11 |
| odrl-engine-shacl | – | – | 0 |

## odrl-validator-test-suite/conflicts/I1-no-conflict-different-dates.ttl (valid)

Alice must delete file1 before 2026 and must not delete it from 2026, so the two rules never apply at the same time

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :alice->odrl:uid" + "Less than 1 values on :file1->odrl:uid" + "Less than 1 values on :proh1->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." | – | 10 |
| odrl-engine-shacl | – | – | 0 |

## odrl-validator-test-suite/conflicts/I2-conflict-strategy-perm.ttl (valid)

Alice may print file1 and must not print it. The conflict strategy odrl:perm says which rule wins, but the conflict is still there

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | "Undefined conflict strategy while the policy does not use a profile." | – | 1 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :alice->odrl:uid" + "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:constraint" + "Less than 1 values on :file1->odrl:uid" + "Less than 1 values on :proh1->odrl:assigner" + "Less than 1 values on :proh1->odrl:constraint" | – | 12 |
| odrl-engine-shacl | – | – | 0 |

## odrl-validator-test-suite/conflicts/I2-conflict-overlapping-dates.ttl (valid)

Alice may print file1 before 2027 and must not print it after 2026, so in 2026 both rules apply

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :alice->odrl:uid" + "Less than 1 values on :perm1->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :file1->odrl:uid" + "Less than 1 values on :proh1->odrl:assigner" | – | 11 |
| odrl-engine-shacl | – | – | 0 |

## odrl-validator-test-suite/conflicts/I2-no-conflict-different-dates.ttl (valid)

Alice may print file1 before 2026 and must not print it from 2026, so the two rules never apply at the same time

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :alice->odrl:uid" + "Less than 1 values on :perm1->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :file1->odrl:uid" + "Less than 1 values on :proh1->odrl:assigner" | – | 11 |
| odrl-engine-shacl | – | – | 0 |

## odrl-validator-test-suite/conflicts/I3-conflict-eq-and-neq.ttl (valid)

The place must be Spain and must not be Spain, so the permission can never be used

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :alice->odrl:uid" + "Less than 1 values on :perm1->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :file1->odrl:uid" | – | 10 |
| odrl-engine-shacl | – | – | 0 |

## odrl-validator-test-suite/conflicts/I3-conflict-impossible-range.ttl (valid)

The count must be lower than 5 and greater than 10, so the permission can never be used

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :alice->odrl:uid" + "Less than 1 values on :perm1->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :file1->odrl:uid" | – | 10 |
| odrl-engine-shacl | – | – | 0 |

## odrl-validator-test-suite/conflicts/I3-no-conflict-eq-same-value.ttl (valid)

The two constraints say that the place must be Spain, so they can be satisfied

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :alice->odrl:uid" + "Less than 1 values on :perm1->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :file1->odrl:uid" | – | 10 |
| odrl-engine-shacl | – | – | 0 |

## odrl-validator-test-suite/conflicts/I3-no-conflict-possible-range.ttl (valid)

The count must be greater than 5 and lower than 10, which is possible

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :alice->odrl:uid" + "Less than 1 values on :perm1->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :file1->odrl:uid" | – | 10 |
| odrl-engine-shacl | – | – | 0 |

## odrlapi-samples/sample000.ttl (invalid)

The file contains only a comment, so there are no triples and no Policy

Expected errors: "No policy"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "No valid policy provided" | 1 of 1 | 0 |
| odrlapi | "There is no policy, aggrement, offer or set" | 1 of 1 | 0 |
| odrl-multi-agent-shacl | – | 0 of 1 (missing: No policy) | 0 |
| agentodrl-shacl | – | 0 of 1 (missing: No policy) | 0 |
| odrl-engine-shacl | – | 0 of 1 (missing: No policy) | 0 |

## odrlapi-samples/sample001.ttl (valid)

Minimal valid policy: one permission with action and target

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample001>->dc1:description" + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample001>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on [ odrl:action odrl:reproduce ; odrl:target <http://odrlapi.appspot.com/samples/asset000> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:assigner" + "Less than 1 values on [ odrl:action odrl:reproduce ; odrl:target <http://odrlapi.appspot.com/samples/asset000> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:assignee" + "Less than 1 values on [ odrl:action odrl:reproduce ; odrl:target <http://odrlapi.appspot.com/samples/asset000> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:constraint" | – | 9 |
| odrl-engine-shacl | – | – | 0 |

## odrlapi-samples/sample002.ttl (invalid)

A Policy must have at least one permission, prohibition or obligation

Expected errors: "Policy without rules"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Policies must have at least one permission, obligation or prohibition." | 1 of 1 | 0 |
| odrlapi | "Policies must have at least one permission, obligation or prohibition." | 1 of 1 | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Policy must contain at least one rule" | 1 of 1 | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample002>->dc1:description" + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample002>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | 1 of 1 | 6 |
| odrl-engine-shacl | "Node <http://odrlapi.appspot.com/samples/sample002> must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | 1 of 1 | 0 |

## odrlapi-samples/sample003.ttl (invalid)

Typed as both Offer and Agreement. A policy class must be disjoint

Expected errors: "Policy typed as both Offer and Agreement"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | 0 of 1 (missing: Policy typed as both Offer and Agreement) | 0 |
| odrlapi | – | 0 of 1 (missing: Policy typed as both Offer and Agreement) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Policy typed as both Offer and Agreement) | 1 |
| agentodrl-shacl | "Less than 1 values on [ odrl:action odrl:reproduce ; odrl:assignee <http://example.com/user:314> ; odrl:assigner <http://example.com/user:711> ; odrl:target <http://example.com/asset:9898> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:constraint" | 0 of 1 (missing: Policy typed as both Offer and Agreement) | 1 |
| odrl-engine-shacl | – | 0 of 1 (missing: Policy typed as both Offer and Agreement) | 0 |

## odrlapi-samples/sample004.ttl (invalid)

The policy is a blank node, but a Policy must be identified by an IRI

Expected errors: "Policy without IRI"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Policies must be identified by an IRI." | 1 of 1 | 0 |
| odrlapi | "Policies must have an identificative URI" | 1 of 1 | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 1 of 1 | 0 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on [ dct:source <https://github.com/simonstey/ODRL-SHACL-Shapes/wiki/3.1-Policy> ; odrl:permission [ odrl:action odrl:reproduce ; odrl:target <http://example.com/asset:9898> ; rdf:type odrl:Permission, rdfs:Resource ] ; rdf:type odrl:Policy, rdfs:Resource ]->dc1:description" + "Less than 1 values on [ dct:source <https://github.com/simonstey/ODRL-SHACL-Shapes/wiki/3.1-Policy> ; odrl:permission [ odrl:action odrl:reproduce ; odrl:target <http://example.com/asset:9898> ; rdf:type odrl:Permission, rdfs:Resource ] ; rdf:type odrl:Policy, rdfs:Resource ]->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on [ odrl:action odrl:reproduce ; odrl:target <http://example.com/asset:9898> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:assigner" + "Less than 1 values on [ odrl:action odrl:reproduce ; odrl:target <http://example.com/asset:9898> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:assignee" + "Less than 1 values on [ odrl:action odrl:reproduce ; odrl:target <http://example.com/asset:9898> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:constraint" | 1 of 1 | 8 |
| odrl-engine-shacl | "Value is not of Node Kind sh:IRI" + "Node [ dct:source <https://github.com/simonstey/ODRL-SHACL-Shapes/wiki/3.1-Policy> ; odrl:permission [ odrl:action odrl:reproduce ; odrl:relation <http://example.com/asset:9898> ; odrl:target <http://example.com/asset:9898> ; rdf:type [ owl:unionOf ( odrl:Rule odrl:Policy ), ( odrl:Rule odrl:Policy ) ; rdf:type owl:Class, rdfs:Resource ], [ owl:unionOf ( odrl:Rule odrl:Policy ), ( odrl:Rule odrl:Policy ) ; rdf:type owl:Class, rdfs:Resource ], [ owl:unionOf ( odrl:Rule odrl:Policy ), ( odrl:Rule odrl:Policy ) ; rdf:type owl:Class, rdfs:Resource ], odrl:Permission, odrl:Rule, rdfs:Resource ] ; rdf:type odrl:Policy, rdfs:Resource ] must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | 1 of 1 | 0 |

## odrlapi-samples/sample005.ttl (invalid)

The target is a literal instead of an Asset

Expected errors: "Target is a literal"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Target should be a supported asset or a blank node with rdf:value." + "An asset must be an IRI or a blank node." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Target is a literal) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Permission must have at least one IRI target" | 1 of 1 | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample005>->dc1:description" + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample005>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on [ odrl:action odrl:reproduce ; odrl:target Literal("asset9898") ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:assigner" + "Less than 1 values on [ odrl:action odrl:reproduce ; odrl:target Literal("asset9898") ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:assignee" + "Less than 1 values on [ odrl:action odrl:reproduce ; odrl:target Literal("asset9898") ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:constraint" | 0 of 1 (missing: Target is a literal) | 9 |
| odrl-engine-shacl | – | 0 of 1 (missing: Target is a literal) | 0 |

## odrlapi-samples/sample006.ttl (invalid)

Every rule in an Offer must have one assigner

Expected errors: "Offer rule without assigner"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "An Offer rule must have one assigner." | 1 of 1 | 0 |
| odrlapi | "Rule in offer without assigner" | 1 of 1 | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Every Offer rule must identify an assigner" | 1 of 1 | 1 |
| agentodrl-shacl | "Less than 1 values on [ odrl:action odrl:reproduce ; odrl:target <http://example.com/asset:9898> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:assigner" + "Less than 1 values on [ odrl:action odrl:reproduce ; odrl:target <http://example.com/asset:9898> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:assignee" + "Less than 1 values on [ odrl:action odrl:reproduce ; odrl:target <http://example.com/asset:9898> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:constraint" | 1 of 1 | 2 |
| odrl-engine-shacl | "A policy of type Offer should have at least one permission, prohibition or obligation rule with an assigner." | 1 of 1 | 0 |

## odrlapi-samples/sample007.ttl (valid)

Agreement with assigner and assignee in the rule

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "Less than 1 values on [ odrl:action odrl:reproduce ; odrl:assignee ex:Alice ; odrl:assigner ex:Bob ; odrl:target <http://example.com/asset:9898> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:constraint" | – | 1 |
| odrl-engine-shacl | – | – | 0 |

## odrlapi-samples/sample008.ttl (valid)

Assigner and assignee are on the policy (compact policy)

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Every Agreement rule must identify assigner and assignee" | – | 2 |
| agentodrl-shacl | "Less than 1 values on [ odrl:action odrl:reproduce ; odrl:target <http://example.com/asset:9898> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:assigner" + "Less than 1 values on [ odrl:action odrl:reproduce ; odrl:target <http://example.com/asset:9898> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:assignee" + "Less than 1 values on [ odrl:action odrl:reproduce ; odrl:target <http://example.com/asset:9898> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:constraint" | – | 3 |
| odrl-engine-shacl | – | – | 0 |

## odrlapi-samples/sample009.ttl (valid)

Assigner in the rule and assignee on the policy (compact policy)

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Every Agreement rule must identify assigner and assignee" | – | 2 |
| agentodrl-shacl | "Less than 1 values on [ odrl:action odrl:reproduce ; odrl:assigner ex:Bob ; odrl:target <http://example.com/asset:9898> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:assignee" + "Less than 1 values on [ odrl:action odrl:reproduce ; odrl:assigner ex:Bob ; odrl:target <http://example.com/asset:9898> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:constraint" | – | 2 |
| odrl-engine-shacl | "A policy of type Agreement should have at least one permission, prohibition or obligation rule with an assigner and assignee." | – | 1 |

## odrlapi-samples/sample010.ttl (valid)

Assigner on the policy and assignee in the rule (compact policy)

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Every Agreement rule must identify assigner and assignee" | – | 2 |
| agentodrl-shacl | "Less than 1 values on [ odrl:action odrl:reproduce ; odrl:assignee [ rdf:type rdfs:Resource ] ; odrl:target <http://example.com/asset:9898> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:assigner" + "Less than 1 values on [ odrl:action odrl:reproduce ; odrl:assignee [ rdf:type rdfs:Resource ] ; odrl:target <http://example.com/asset:9898> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:constraint" | – | 2 |
| odrl-engine-shacl | "A policy of type Agreement should have at least one permission, prohibition or obligation rule with an assigner and assignee." | – | 1 |

## odrlapi-samples/sample011.ttl (invalid)

Agreement rule without assigner

Expected errors: "Agreement rule without assigner"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "An Agreement rule must have one assigner." | 1 of 1 | 0 |
| odrlapi | "Agreements must have an assigner and an assignee" + "Agreement must have an assigner and an assignee, either directly or on its rules" | 1 of 1 | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Every Agreement rule must identify assigner and assignee" | 1 of 1 | 1 |
| agentodrl-shacl | "Less than 1 values on [ odrl:action odrl:reproduce ; odrl:assignee ex:Alice ; odrl:target <http://example.com/asset:9898> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:assigner" + "Less than 1 values on [ odrl:action odrl:reproduce ; odrl:assignee ex:Alice ; odrl:target <http://example.com/asset:9898> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:constraint" | 1 of 1 | 1 |
| odrl-engine-shacl | "A policy of type Agreement should have at least one permission, prohibition or obligation rule with an assigner and assignee." | 1 of 1 | 0 |

## odrlapi-samples/sample012.ttl (valid)

Assigner specified externally

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Every Agreement rule must identify assigner and assignee" | – | 2 |
| agentodrl-shacl | "Less than 1 values on <http://odrlapi.appspot.com/samples/party000>->odrl:uid" + "Less than 1 values on [ odrl:action odrl:reproduce ; odrl:assignee [ rdf:type rdfs:Resource ] ; odrl:target <http://example.com/asset:9898> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:assigner" + "Less than 1 values on [ odrl:action odrl:reproduce ; odrl:assignee [ rdf:type rdfs:Resource ] ; odrl:target <http://example.com/asset:9898> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:constraint" | – | 3 |
| odrl-engine-shacl | "A policy of type Agreement should have at least one permission, prohibition or obligation rule with an assigner and assignee." | – | 1 |

## odrlapi-samples/sample013.ttl (valid)

Assignee specified externally

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Every Agreement rule must identify assigner and assignee" | – | 2 |
| agentodrl-shacl | "Less than 1 values on <http://odrlapi.appspot.com/samples/party000>->odrl:uid" + "Less than 1 values on [ odrl:action odrl:reproduce ; odrl:assigner ex:Alice ; odrl:target <http://example.com/asset:9898> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:assignee" + "Less than 1 values on [ odrl:action odrl:reproduce ; odrl:assigner ex:Alice ; odrl:target <http://example.com/asset:9898> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:constraint" | – | 3 |
| odrl-engine-shacl | "A policy of type Agreement should have at least one permission, prohibition or obligation rule with an assigner and assignee." | – | 1 |

## odrlapi-samples/sample014.ttl (invalid)

Agreement rule without assignee

Expected errors: "Agreement rule without assignee"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "An Agreement rule must have one assignee." | 1 of 1 | 0 |
| odrlapi | "Agreements must have an assigner and an assignee" + "Agreement must have an assigner and an assignee, either directly or on its rules" | 1 of 1 | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Every Agreement rule must identify assigner and assignee" | 1 of 1 | 1 |
| agentodrl-shacl | "Less than 1 values on [ odrl:action odrl:reproduce ; odrl:assigner ex:Bob ; odrl:target <http://example.com/asset:9898> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:assignee" + "Less than 1 values on [ odrl:action odrl:reproduce ; odrl:assigner ex:Bob ; odrl:target <http://example.com/asset:9898> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:constraint" | 1 of 1 | 1 |
| odrl-engine-shacl | "A policy of type Agreement should have at least one permission, prohibition or obligation rule with an assigner and assignee." | 1 of 1 | 0 |

## odrlapi-samples/sample015.ttl (valid)

Permission with two assignees (Compound rule)

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample015>->dc1:description" + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample015>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on [ odrl:action odrl:reproduce ; odrl:assignee ex:Bob, ex:Carlos ; odrl:assigner ex:Alice ; odrl:target <http://example.com/asset:9898> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:constraint" | – | 7 |
| odrl-engine-shacl | – | – | 0 |

## odrlapi-samples/sample016.ttl (valid)

Permission and prohibition over the same asset, but different actions

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample016>->dc1:description" + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample016>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on [ odrl:action odrl:reproduce ; odrl:target <http://example.com/asset:9898> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:assigner" + "Less than 1 values on [ odrl:action odrl:reproduce ; odrl:target <http://example.com/asset:9898> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:assignee" + "Less than 1 values on [ odrl:action odrl:reproduce ; odrl:target <http://example.com/asset:9898> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:constraint" + "Less than 1 values on [ odrl:action odrl:modify ; odrl:target <http://example.com/asset:9898> ; rdf:type odrl:Prohibition, rdfs:Resource ]->odrl:assigner" + "Less than 1 values on [ odrl:action odrl:modify ; odrl:target <http://example.com/asset:9898> ; rdf:type odrl:Prohibition, rdfs:Resource ]->odrl:assignee" + "Less than 1 values on [ odrl:action odrl:modify ; odrl:target <http://example.com/asset:9898> ; rdf:type odrl:Prohibition, rdfs:Resource ]->odrl:constraint" | – | 12 |
| odrl-engine-shacl | – | – | 0 |

## odrlapi-samples/sample017.ttl (valid)

Every rule in an Offer must have exactly one assigner

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "Less than 1 values on [ odrl:action odrl:reproduce ; odrl:assigner ex:Bob ; odrl:target <http://example.com/asset:9898> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:assignee" + "Less than 1 values on [ odrl:action odrl:reproduce ; odrl:assigner ex:Bob ; odrl:target <http://example.com/asset:9898> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:constraint" | – | 2 |
| odrl-engine-shacl | – | – | 0 |

## odrlapi-samples/sample018.ttl (valid)

Assigner specified in the policy

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Every Offer rule must identify an assigner" | – | 2 |
| agentodrl-shacl | "Less than 1 values on [ odrl:action odrl:reproduce ; odrl:target <http://example.com/asset:9898> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:assigner" + "Less than 1 values on [ odrl:action odrl:reproduce ; odrl:target <http://example.com/asset:9898> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:assignee" + "Less than 1 values on [ odrl:action odrl:reproduce ; odrl:target <http://example.com/asset:9898> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:constraint" | – | 3 |
| odrl-engine-shacl | – | – | 0 |

## odrlapi-samples/sample019.ttl (invalid)

Agreement rule prohibition without assignee

Expected errors: "Agreement rule without assignee"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "An Agreement rule must have one assignee." | 1 of 1 | 0 |
| odrlapi | "Agreements must have an assigner and an assignee" + "Agreement must have an assigner and an assignee, either directly or on its rules" | 1 of 1 | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Every Agreement rule must identify assigner and assignee" | 1 of 1 | 1 |
| agentodrl-shacl | "Less than 1 values on [ odrl:action odrl:reproduce ; odrl:assignee [ rdf:type rdfs:Resource ] ; odrl:target <http://example.com/asset:9898> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:assigner" + "Less than 1 values on [ odrl:action odrl:reproduce ; odrl:assignee [ rdf:type rdfs:Resource ] ; odrl:target <http://example.com/asset:9898> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:constraint" + "Less than 1 values on [ odrl:action odrl:modify ; odrl:target <http://example.com/asset:9898> ; rdf:type odrl:Prohibition, rdfs:Resource ]->odrl:assigner" + "Less than 1 values on [ odrl:action odrl:modify ; odrl:target <http://example.com/asset:9898> ; rdf:type odrl:Prohibition, rdfs:Resource ]->odrl:assignee" + "Less than 1 values on [ odrl:action odrl:modify ; odrl:target <http://example.com/asset:9898> ; rdf:type odrl:Prohibition, rdfs:Resource ]->odrl:constraint" | 1 of 1 | 4 |
| odrl-engine-shacl | "A policy of type Agreement should have at least one permission, prohibition or obligation rule with an assigner and assignee." | 1 of 1 | 0 |

## odrlapi-samples/sample020.ttl (invalid)

The vocabulary specifies that the rightOperand for odrl:dateTime must be xsd:date or xsd:dateTime, but the policy uses xsd:string

Expected errors: "Wrong rightOperand datatype for odrl:dateTime"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "The rightOperand of odrl:dateTime must be an xsd:date or xsd:dateTime." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Wrong rightOperand datatype for odrl:dateTime) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Wrong rightOperand datatype for odrl:dateTime) | 1 |
| agentodrl-shacl | – | 0 of 1 (missing: Wrong rightOperand datatype for odrl:dateTime) | 0 |
| odrl-engine-shacl | – | 0 of 1 (missing: Wrong rightOperand datatype for odrl:dateTime) | 0 |

## odrlapi-samples/sample021.ttl (invalid)

odrl:conflict is a property of a Policy, but it is inside a rule, which the closed rule shape does not allow

Expected errors: "odrl:conflict inside a rule"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Predicate is not allowed (closed shape)" | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: odrl:conflict inside a rule) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: odrl:conflict inside a rule) | 1 |
| agentodrl-shacl | – | 0 of 1 (missing: odrl:conflict inside a rule) | 0 |
| odrl-engine-shacl | "Value is not of Node Kind sh:IRI" + "Node [ odrl:action odrl:display ; odrl:assignee <http://example.com/assignee:55> ; odrl:assigner <http://example.com/MyPix:55> ; odrl:conflict odrl:perm ; odrl:function <http://example.com/MyPix:55>, <http://example.com/assignee:55> ; odrl:relation <http://example.com/photoAlbum:55> ; odrl:target <http://example.com/photoAlbum:55> ; rdf:type [ owl:unionOf ( odrl:Rule odrl:Policy ), ( odrl:Rule odrl:Policy ) ; rdf:type owl:Class, rdfs:Resource ], [ owl:unionOf ( odrl:Rule odrl:Policy ), ( odrl:Rule odrl:Policy ) ; rdf:type owl:Class, rdfs:Resource ], [ owl:unionOf ( odrl:Rule odrl:Policy ), ( odrl:Rule odrl:Policy ) ; rdf:type owl:Class, rdfs:Resource ], [ owl:unionOf ( odrl:Rule odrl:Policy ), ( odrl:Rule odrl:Policy ) ; rdf:type owl:Class, rdfs:Resource ], [ owl:unionOf ( odrl:Rule odrl:Policy ), ( odrl:Rule odrl:Policy ) ; rdf:type owl:Class, rdfs:Resource ], [ owl:unionOf ( odrl:Rule odrl:Policy ), ( odrl:Rule odrl:Policy ) ; rdf:type owl:Class, rdfs:Resource ], odrl:Permission, odrl:Policy, odrl:Rule, rdfs:Resource ] must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | 0 of 1 (missing: odrl:conflict inside a rule) | 2 |

## odrlapi-samples/sample021-fixed.ttl (valid)

The permission and prohibition have the same assignee, target and action, so they are in conflict

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | – | – | 0 |
| odrl-engine-shacl | – | – | 0 |

## odrlapi-samples/sample022.ttl (valid)

Action with a refinement correctly specified

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | – | – | 0 |
| odrl-engine-shacl | – | – | 0 |

## odrlapi-samples/sample023.ttl (valid)

Action with a refinement correctly specified

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | – | – | 0 |
| odrl-engine-shacl | – | – | 0 |

## odrlapi-samples/sample024.ttl (invalid)

Action with a refinement incorrectly specified

Expected errors: "leftOperand is a literal", "Logical constraint operands are not a list"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "The constraint leftOperand should be part of the ODRL vocabulary or typed as odrl:LeftOperand in a profile." + "A LogicalConstraint must contain one of odrl:and, odrl:or, odrl:xone, or odrl:andSequence." + "Value does not have shape <http://example.com/RdfListNodeShape>" + "An action with refinement must have a valid refinement." | 2 of 2 | 1 |
| odrlapi | – | 0 of 2 (missing: leftOperand is a literal, Logical constraint operands are not a list) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Constraint needs one IRI leftOperand" | 1 of 2 (missing: Logical constraint operands are not a list) | 1 |
| agentodrl-shacl | "The Constraint's 'odrl:uid' property is missing or not an IRI." | 0 of 2 (missing: leftOperand is a literal, Logical constraint operands are not a list) | 1 |
| odrl-engine-shacl | "A constraint must have exactly one Left Operand." + "Less than 1 values on <http://odrlapi.appspot.com/samples/cons88C1>->rdf:first" + "Less than 1 values on <http://odrlapi.appspot.com/samples/cons88C2>->rdf:first" + "Less than 1 values on <http://odrlapi.appspot.com/samples/cons88C1>->rdf:rest" + "Less than 1 values on <http://odrlapi.appspot.com/samples/cons88C2>->rdf:rest" | 2 of 2 | 0 |

## odrlapi-samples/sample025.ttl (invalid)

Duty parties are not correctly specified

Expected errors: "Party is a literal", "Unknown property in a rule"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "A party must be an IRI or a blank node." + "Predicate is not allowed (closed shape)" | 2 of 2 | 0 |
| odrlapi | – | 0 of 2 (missing: Party is a literal, Unknown property in a rule) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 2 (missing: Party is a literal, Unknown property in a rule) | 1 |
| agentodrl-shacl | – | 0 of 2 (missing: Party is a literal, Unknown property in a rule) | 0 |
| odrl-engine-shacl | – | 0 of 2 (missing: Party is a literal, Unknown property in a rule) | 0 |

## odrlapi-samples/sample026.ttl (invalid)

The vocabulary specifies that the rightOperand for odrl:dateTime must be xsd:date or xsd:dateTime, but the policy uses xsd:string

Expected errors: "Wrong rightOperand datatype for odrl:dateTime"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "The rightOperand of odrl:dateTime must be an xsd:date or xsd:dateTime." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Wrong rightOperand datatype for odrl:dateTime) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Wrong rightOperand datatype for odrl:dateTime) | 1 |
| agentodrl-shacl | – | 0 of 1 (missing: Wrong rightOperand datatype for odrl:dateTime) | 0 |
| odrl-engine-shacl | – | 0 of 1 (missing: Wrong rightOperand datatype for odrl:dateTime) | 0 |

## odrlapi-samples/sample027.ttl (invalid)

Constraint without leftOperand

Expected errors: "Constraint without leftOperand"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Each constraint must conform to ODRL constraint or ODRL logical constraint." + "A Constraint must have one odrl:leftOperand." | 1 of 1 | 0 |
| odrlapi | "Constraints must have exactly one leftoperand." | 1 of 1 | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Constraint without leftOperand) | 1 |
| agentodrl-shacl | – | 0 of 1 (missing: Constraint without leftOperand) | 0 |
| odrl-engine-shacl | "A constraint must have exactly one Left Operand." | 1 of 1 | 0 |

## odrlapi-samples/sample028.ttl (invalid)

Constraint without leftOperand

Expected errors: "Constraint without leftOperand"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Each constraint must conform to ODRL constraint or ODRL logical constraint." + "A Constraint must have one odrl:leftOperand." | 1 of 1 | 0 |
| odrlapi | "Constraints must have exactly one leftoperand." | 1 of 1 | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Constraint needs one IRI leftOperand" | 1 of 1 | 1 |
| agentodrl-shacl | "The Constraint's 'odrl:uid' property is missing or not an IRI." + "The Constraint must have at least one 'odrl:leftOperand' of type 'odrl:Operand'." | 1 of 1 | 1 |
| odrl-engine-shacl | "A constraint must have exactly one Left Operand." | 1 of 1 | 0 |

## odrlapi-samples/sample029.ttl (invalid)

Constraint with two leftOperands

Expected errors: "Constraint with two leftOperands", "Unknown leftOperand", "Wrong rightOperand datatype for odrl:dateTime"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Each constraint must conform to ODRL constraint or ODRL logical constraint." + "The constraint leftOperand should be part of the ODRL vocabulary or typed as odrl:LeftOperand in a profile." + "A Constraint must have one odrl:leftOperand." + "The rightOperand of odrl:dateTime must be an xsd:date or xsd:dateTime." | 3 of 3 | 0 |
| odrlapi | "Constraints must have exactly one leftoperand." | 1 of 3 (missing: Unknown leftOperand, Wrong rightOperand datatype for odrl:dateTime) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Constraint needs one IRI leftOperand" | 1 of 3 (missing: Unknown leftOperand, Wrong rightOperand datatype for odrl:dateTime) | 1 |
| agentodrl-shacl | "The Constraint's 'odrl:uid' property is missing or not an IRI." | 0 of 3 (missing: Constraint with two leftOperands, Unknown leftOperand, Wrong rightOperand datatype for odrl:dateTime) | 1 |
| odrl-engine-shacl | "A constraint must have exactly one Left Operand." | 1 of 3 (missing: Unknown leftOperand, Wrong rightOperand datatype for odrl:dateTime) | 0 |

## odrlapi-samples/sample030.ttl (invalid)

Constraint without operator

Expected errors: "Constraint without operator", "Wrong rightOperand datatype for odrl:dateTime"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Each constraint must conform to ODRL constraint or ODRL logical constraint." + "A Constraint must have one odrl:operator." + "The rightOperand of odrl:dateTime must be an xsd:date or xsd:dateTime." | 2 of 2 | 0 |
| odrlapi | "Constraints must have exactly one operator." | 1 of 2 (missing: Wrong rightOperand datatype for odrl:dateTime) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Constraint needs one IRI operator" | 1 of 2 (missing: Wrong rightOperand datatype for odrl:dateTime) | 1 |
| agentodrl-shacl | "The Constraint's 'odrl:uid' property is missing or not an IRI." + "The Constraint must have at least one 'odrl:operator' of type 'odrl:Operator'." | 1 of 2 (missing: Wrong rightOperand datatype for odrl:dateTime) | 1 |
| odrl-engine-shacl | "A constraint must have exactly one operator, which must be one of the 12 operator defined by ODRL." | 1 of 2 (missing: Wrong rightOperand datatype for odrl:dateTime) | 0 |

## odrlapi-samples/sample031.ttl (invalid)

A Permission must have one odrl:target

Expected errors: "Permission without target"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "A Permission must have one odrl:target." | 1 of 1 | 0 |
| odrlapi | "Permissions must have at least one target" | 1 of 1 | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Permission must have at least one IRI target" | 1 of 1 | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample031>->dc1:description" + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample031>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on [ odrl:action odrl:reproduce ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:assigner" + "Less than 1 values on [ odrl:action odrl:reproduce ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:assignee" + "Less than 1 values on [ odrl:action odrl:reproduce ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:target" + "Less than 1 values on [ odrl:action odrl:reproduce ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:constraint" | 1 of 1 | 9 |
| odrl-engine-shacl | "Node <http://odrlapi.appspot.com/samples/sample031> must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | 1 of 1 | 0 |

## odrlapi-samples/sample032.ttl (invalid)

The file is not a valid RDF document

Expected errors: "Turtle syntax error"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Expected entity but got eof on line 16." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Turtle syntax error) | 0 |
| odrl-multi-agent-shacl | "at line 16 of <>: Bad syntax (EOF found when expected verb in property list) at ^ in: "...b'rl:hasPolicy <http://odrlapi.appspot.com/samples/sample031>;'^b'\n\n'"" | 1 of 1 | 0 |
| agentodrl-shacl | "at line 16 of <>: Bad syntax (EOF found when expected verb in property list) at ^ in: "...b'rl:hasPolicy <http://odrlapi.appspot.com/samples/sample031>;'^b'\n\n'"" | 1 of 1 | 0 |
| odrl-engine-shacl | "at line 16 of <>: Bad syntax (EOF found when expected verb in property list) at ^ in: "...b'rl:hasPolicy <http://odrlapi.appspot.com/samples/sample031>;'^b'\n\n'"" | 1 of 1 | 0 |

## odrlapi-samples/sample032-fixed.ttl (valid)

Asset specified externally

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Permission must have at least one IRI target" | – | 2 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample031>->dc1:description" + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample031>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on [ odrl:action odrl:reproduce ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:assigner" + "Less than 1 values on [ odrl:action odrl:reproduce ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:assignee" + "Less than 1 values on [ odrl:action odrl:reproduce ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:target" + "Less than 1 values on [ odrl:action odrl:reproduce ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:constraint" | – | 10 |
| odrl-engine-shacl | "Node <http://odrlapi.appspot.com/samples/sample031> must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | – | 1 |

## odrlapi-samples/sample033.ttl (valid)

Permission and prohibition over the same asset, but not assigned to any party

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample033>->dc1:description" + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample033>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | – | 7 |
| odrl-engine-shacl | – | – | 0 |

## odrlapi-samples/sample034.ttl (invalid)

An action must be part of the ODRL Vocabulary or typed as odrl:Action in a profile

Expected errors: "Action is a literal"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Action should be a supported action or a blank node with rdf:value and odrl:refinement." + "Action is neither part of the ODRL Vocabulary nor typed as odrl:Action in a profile." + "An action refinement must have one rdf:value." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Action is a literal) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Action is a literal) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample034>->dc1:description" + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample034>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | 0 of 1 (missing: Action is a literal) | 7 |
| odrl-engine-shacl | "Node <http://odrlapi.appspot.com/samples/sample034> must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" + "Actions should be identified either by an IRI directly, or as blank node with the IRI defined using the rdf:value property." | 1 of 1 | 0 |

## odrlapi-samples/sample035.ttl (invalid)

The vocabulary specifies that the rightOperand for odrl:dateTime must be xsd:date or xsd:dateTime, but the policy uses xsd:string

Expected errors: "Party is a literal", "Unknown property in a rule", "Wrong rightOperand datatype for odrl:dateTime"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "A party must be an IRI or a blank node." + "Predicate is not allowed (closed shape)" + "The rightOperand of odrl:dateTime must be an xsd:date or xsd:dateTime." | 3 of 3 | 0 |
| odrlapi | – | 0 of 3 (missing: Party is a literal, Unknown property in a rule, Wrong rightOperand datatype for odrl:dateTime) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 3 (missing: Party is a literal, Unknown property in a rule, Wrong rightOperand datatype for odrl:dateTime) | 1 |
| agentodrl-shacl | – | 0 of 3 (missing: Party is a literal, Unknown property in a rule, Wrong rightOperand datatype for odrl:dateTime) | 0 |
| odrl-engine-shacl | – | 0 of 3 (missing: Party is a literal, Unknown property in a rule, Wrong rightOperand datatype for odrl:dateTime) | 0 |

## odrlapi-samples/sample036.ttl (invalid)

A remedy must point to a Duty, but the policy uses a prohibition as a remedy

Expected errors: "Remedy is not a Duty", "Rule inside another rule"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Policies must have at least one permission, obligation or prohibition." + "The policy type must be an ODRL policy class, or a subclass of odrl:Policy defined in a loaded profile." + "A rule must be typed as odrl:Permission, odrl:Prohibition or odrl:Duty." + "A Rule must have one action." + "A remedy must be an odrl:Duty, not a Permission or Prohibition." + "A Prohibition must have one odrl:target." + "Predicate is not allowed (closed shape)" | 2 of 2 | 4 |
| odrlapi | – | 0 of 2 (missing: Remedy is not a Duty, Rule inside another rule) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Prohibition must have at least one IRI action" + "Prohibition must have at least one IRI target" | 0 of 2 (missing: Remedy is not a Duty, Rule inside another rule) | 3 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample036>->dc1:description" + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample036>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on <http://odrlapi.appspot.com/samples/proh000>->odrl:action" + "Less than 1 values on <http://odrlapi.appspot.com/samples/proh000>->odrl:assigner" + "Less than 1 values on <http://odrlapi.appspot.com/samples/proh000>->odrl:assignee" + "Less than 1 values on <http://odrlapi.appspot.com/samples/proh000>->odrl:target" + "Less than 1 values on <http://odrlapi.appspot.com/samples/proh000>->odrl:constraint" | 0 of 2 (missing: Remedy is not a Duty, Rule inside another rule) | 11 |
| odrl-engine-shacl | "A prohibition must not have an outgoing odrl:prohibition relation." + "A consequence or remedy must not have an outgoing odrl:prohibition relation." + "Node <http://odrlapi.appspot.com/samples/proh000> must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" + "Node <http://odrlapi.appspot.com/samples/sample036> must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | 1 of 2 (missing: Remedy is not a Duty) | 2 |

## odrlapi-samples/sample037.ttl (valid)

The same assigner is given in the policy, in the rule and with odrl:assignerOf. After normalization the rule has one assigner

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample037>->dc1:description" + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample037>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | – | 7 |
| odrl-engine-shacl | – | – | 0 |

## odrlapi-samples/sample038.ttl (valid)

The policy and the rule have different assigners. After normalization the rule has two assigners and is split into two rules, one per assigner

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample038>->dc1:description" + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample038>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | – | 7 |
| odrl-engine-shacl | – | – | 0 |

## odrlapi-samples/sample039.ttl (valid)

The policy and the rule have different assignees. After normalization the rule has two assignees and is split into two rules, one per assignee

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample039>->dc1:description" + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample039>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | – | 7 |
| odrl-engine-shacl | – | – | 0 |

## odrlapi-samples/sample040.ttl (valid)

The policy and the rule have different assigners with the normalization process the rule is split into two rules, one per unique assigner

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample040>->dc1:description" + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample040>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | – | 7 |
| odrl-engine-shacl | – | – | 0 |

## odrlapi-samples/sample041.ttl (valid)

Assigner and assignee are blank nodes with rdf:value

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "Less than 1 values on [ rdf:type odrl:Party, rdfs:Resource, vcard:Organization ; rdf:value <http://example.com/org/sony-books> ; vcard:fn Literal("Sony Books LCC") ; vcard:hasEmail Literal("sony-contact@example.com") ]->odrl:uid" | – | 1 |
| odrl-engine-shacl | – | – | 0 |

## odrlapi-samples/sample042.ttl (invalid)

Constraint without rightOperand or rightOperandReference

Expected errors: "Constraint without rightOperand"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Each constraint must conform to ODRL constraint or ODRL logical constraint." + "A Constraint must have one of odrl:rightOperand or odrl:rightOperandReference (neither both nor none)." | 1 of 1 | 0 |
| odrlapi | "Constraints must have exactly one leftoperand, operator and rightoperand (or rightoperandreference) and rightoperandrefrence must be a uri" | 1 of 1 | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Constraint without rightOperand) | 1 |
| agentodrl-shacl | – | 0 of 1 (missing: Constraint without rightOperand) | 0 |
| odrl-engine-shacl | "A constraint must have exactly one Right Operand which is either a literal, an IRI or an RDF List." | 1 of 1 | 0 |

## odrlapi-samples/sample043.ttl (valid)

Constraint with a rightOperandReference that is an IRI

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | – | – | 0 |
| odrl-engine-shacl | "A constraint must have exactly one Right Operand which is either a literal, an IRI or an RDF List." | – | 1 |

## odrlapi-samples/sample044.ttl (invalid)

The rightOperandReference is a literal, but it must be an IRI

Expected errors: "rightOperandReference is a literal"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Each constraint must conform to ODRL constraint or ODRL logical constraint." + "A Constraint must declare exactly one odrl:rightOperandReference, given as an IRI or a list of IRIs." | 1 of 1 | 0 |
| odrlapi | "Constraints must have exactly one leftoperand, operator and rightoperand (or rightoperandreference) and rightoperandrefrence must be a uri" | 1 of 1 | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: rightOperandReference is a literal) | 1 |
| agentodrl-shacl | – | 0 of 1 (missing: rightOperandReference is a literal) | 0 |
| odrl-engine-shacl | "A constraint must have exactly one Right Operand which is either a literal, an IRI or an RDF List." | 0 of 1 (missing: rightOperandReference is a literal) | 1 |

## odrlapi-samples/sample045.ttl (valid)

sample045b inherits the assigner from sample045, so its rule has assigner and assignee

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Every Agreement rule must identify assigner and assignee" | – | 2 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample045>->dc1:description" + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample045>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | – | 6 |
| odrl-engine-shacl | "A policy of type Agreement should have at least one permission, prohibition or obligation rule with an assigner and assignee." | – | 1 |

## odrlapi-samples/sample046.ttl (valid)

Nested inheritance (C from B, B from A) and inheritance from two policies (D from E and B)

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | "Permissions must have at least one target" | – | 1 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <http://odrlapi.appspot.com/samples/policyD>->dc1:description" + "Less than 1 values on <http://odrlapi.appspot.com/samples/policyF>->dc1:description" + "Less than 1 values on <http://odrlapi.appspot.com/samples/policyC>->dc1:description" + "Less than 1 values on <http://odrlapi.appspot.com/samples/policyE>->dc1:description" + "Less than 1 values on <http://odrlapi.appspot.com/samples/policyA>->dc1:description" + "Less than 1 values on <http://odrlapi.appspot.com/samples/policyB>->dc1:description" + "Less than 1 values on <http://odrlapi.appspot.com/samples/policyD>->dc1:creator" + "Less than 1 values on <http://odrlapi.appspot.com/samples/policyF>->dc1:creator" + "Less than 1 values on <http://odrlapi.appspot.com/samples/policyC>->dc1:creator" + "Less than 1 values on <http://odrlapi.appspot.com/samples/policyE>->dc1:creator" + "Less than 1 values on <http://odrlapi.appspot.com/samples/policyA>->dc1:creator" + "Less than 1 values on <http://odrlapi.appspot.com/samples/policyB>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | – | 17 |
| odrl-engine-shacl | – | – | 0 |

## odrlapi-samples/sample047.ttl (invalid)

sample047 and sample047b inherit from each other, so the inheritance is circular

Expected errors: "Circular inheritance"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Normalization step failed. Error: V24. No policy can inherit directly or indirectly from itself" | 1 of 1 | 0 |
| odrlapi | "Policy inheritance graph cannot be cyclic!" | 1 of 1 | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Circular inheritance) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample047b>->dc1:description" + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample047>->dc1:description" + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample047b>->dc1:creator" + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample047>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | 0 of 1 (missing: Circular inheritance) | 9 |
| odrl-engine-shacl | "Node <http://odrlapi.appspot.com/samples/sample047b> must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | 0 of 1 (missing: Circular inheritance) | 1 |

## odrlapi-samples/sample048.ttl (invalid)

sample048, sample048b and sample048c form an inheritance cycle

Expected errors: "Circular inheritance"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Normalization step failed. Error: V24. No policy can inherit directly or indirectly from itself" | 1 of 1 | 0 |
| odrlapi | "Policy inheritance graph cannot be cyclic!" | 1 of 1 | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Circular inheritance) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample048>->dc1:description" + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample048c>->dc1:description" + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample048b>->dc1:description" + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample048>->dc1:creator" + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample048c>->dc1:creator" + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample048b>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | 0 of 1 (missing: Circular inheritance) | 11 |
| odrl-engine-shacl | "Node <http://odrlapi.appspot.com/samples/sample048b> must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" + "Node <http://odrlapi.appspot.com/samples/sample048c> must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | 0 of 1 (missing: Circular inheritance) | 2 |

## odrlapi-samples/sample049.ttl (invalid)

inheritFrom refers to a policy that is not in the document

Expected errors: "Parent policy not available"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "inheritFrom must reference an existing odrl:Policy." | 1 of 1 | 0 |
| odrlapi | "inheritsFrom must be used pointing to an existing policy" | 1 of 1 | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Parent policy not available) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample049>->dc1:description" + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample049>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | 0 of 1 (missing: Parent policy not available) | 7 |
| odrl-engine-shacl | – | 0 of 1 (missing: Parent policy not available) | 0 |

## odrlapi-samples/sample050.ttl (invalid)

inheritFrom is a literal, not a policy

Expected errors: "Parent policy is a literal"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "inheritFrom must reference an existing odrl:Policy." | 1 of 1 | 0 |
| odrlapi | "inheritsFrom must be a URI" | 1 of 1 | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Parent policy is a literal) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample050>->dc1:description" + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample050>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | 0 of 1 (missing: Parent policy is a literal) | 7 |
| odrl-engine-shacl | "Value is not of Node Kind sh:IRI" + "Node Literal("literal") must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" + "Node <http://odrlapi.appspot.com/samples/sample050> must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | 1 of 1 | 1 |

## odrlapi-samples/sample051.ttl (invalid)

The permission is typed as both Permission and Prohibition, which are disjoint

Expected errors: "Rule typed as both Permission and Prohibition"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "A permission must be an odrl:Permission, not a Prohibition or Duty." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Rule typed as both Permission and Prohibition) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Rule typed as both Permission and Prohibition) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample051>->dc1:description" + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample051>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on [ odrl:action odrl:reproduce ; odrl:target <http://odrlapi.appspot.com/samples/asset000> ; rdf:type odrl:Permission, odrl:Prohibition, rdfs:Resource ]->odrl:assigner" + "Less than 1 values on [ odrl:action odrl:reproduce ; odrl:target <http://odrlapi.appspot.com/samples/asset000> ; rdf:type odrl:Permission, odrl:Prohibition, rdfs:Resource ]->odrl:assignee" + "Less than 1 values on [ odrl:action odrl:reproduce ; odrl:target <http://odrlapi.appspot.com/samples/asset000> ; rdf:type odrl:Permission, odrl:Prohibition, rdfs:Resource ]->odrl:constraint" | 0 of 1 (missing: Rule typed as both Permission and Prohibition) | 9 |
| odrl-engine-shacl | – | 0 of 1 (missing: Rule typed as both Permission and Prohibition) | 0 |

## odrlapi-samples/sample052.ttl (valid)

Action refinement with a logical constraint (odrl:xone) over a list of two constraints (example 14 in the IM)

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "The Constraint's 'odrl:uid' property is missing or not an IRI." | – | 1 |
| odrl-engine-shacl | – | – | 0 |

## odrlapi-samples/sample053.ttl (invalid)

The constraint only has p1:unknown, which is not an ODRL operand, and the profile is not loaded. C1 also has a literal leftOperand

Expected errors: "Constraint without leftOperand, operator and rightOperand", "leftOperand is a literal"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Each constraint must conform to ODRL constraint or ODRL logical constraint." + "The constraint leftOperand should be part of the ODRL vocabulary or typed as odrl:LeftOperand in a profile." | 1 of 2 (missing: Constraint without leftOperand, operator and rightOperand) | 1 |
| odrlapi | – | 0 of 2 (missing: Constraint without leftOperand, operator and rightOperand, leftOperand is a literal) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Constraint needs one IRI leftOperand" | 1 of 2 (missing: Constraint without leftOperand, operator and rightOperand) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample053>->dc1:description" + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample053>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." + "The Constraint's 'odrl:uid' property is missing or not an IRI." | 0 of 2 (missing: Constraint without leftOperand, operator and rightOperand, leftOperand is a literal) | 7 |
| odrl-engine-shacl | "A constraint must have exactly one Left Operand." + "Node [ <http://odrlapi.appspot.com/profileunknown> <http://example.com/p:88/C1> ; rdf:type [ owl:unionOf ( odrl:Constraint odrl:LogicalConstraint ), ( odrl:Constraint odrl:LogicalConstraint ) ; rdf:type owl:Class, rdfs:Resource ], rdfs:Resource ] must conform to one or more shapes in [ sh:class odrl:Constraint ] , [ sh:class odrl:LogicalConstraint ]" | 1 of 2 (missing: Constraint without leftOperand, operator and rightOperand) | 1 |

## odrlapi-samples/sample054.ttl (invalid)

C1 in the odrl:xone list is not a Constraint, and C2 has a literal leftOperand

Expected errors: "Logical constraint operand is not a Constraint", "leftOperand is a literal"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "The constraint leftOperand should be part of the ODRL vocabulary or typed as odrl:LeftOperand in a profile." + "A LogicalConstraint must contain one of odrl:and, odrl:or, odrl:xone, or odrl:andSequence." + "Each value in a logical constraint must be a Constraint." + "A Constraint must have one odrl:leftOperand." + "A Constraint must have one odrl:operator." + "A Constraint must have one of odrl:rightOperand or odrl:rightOperandReference (neither both nor none)." | 2 of 2 | 3 |
| odrlapi | "All of the operand values must be unique Constraint instances." | 1 of 2 (missing: leftOperand is a literal) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Constraint needs one IRI leftOperand" | 1 of 2 (missing: Logical constraint operand is not a Constraint) | 1 |
| agentodrl-shacl | "The Constraint's 'odrl:uid' property is missing or not an IRI." | 0 of 2 (missing: Logical constraint operand is not a Constraint, leftOperand is a literal) | 1 |
| odrl-engine-shacl | "A constraint must have exactly one Left Operand." + "Node <http://example.com/p:88/C1> must conform to one or more shapes in [ sh:class odrl:Constraint ] , [ sh:class odrl:LogicalConstraint ]" | 2 of 2 | 0 |

## odrlapi-samples/sample055.ttl (invalid)

The action is inside the target (AssetCollection), not in the rule, so the rule has no action. odrl:runningTime is not in the ODRL vocabulary and the profile is not loaded

Expected errors: "Rule without action", "Unknown leftOperand"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "A Rule must have one action." + "The constraint leftOperand should be part of the ODRL vocabulary or typed as odrl:LeftOperand in a profile." | 2 of 2 | 0 |
| odrlapi | – | 0 of 2 (missing: Rule without action, Unknown leftOperand) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 2 (missing: Rule without action, Unknown leftOperand) | 1 |
| agentodrl-shacl | – | 0 of 2 (missing: Rule without action, Unknown leftOperand) | 0 |
| odrl-engine-shacl | "Node <http://odrlapi.appspot.com/samples/sample055> must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | 1 of 2 (missing: Unknown leftOperand) | 0 |

## odrlapi-samples/sample056.ttl (invalid)

Unknown action. The profile is declared but not loaded, so the action cannot be checked

Expected errors: "Unknown action"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Action is neither part of the ODRL Vocabulary nor typed as odrl:Action in a profile." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Unknown action) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Unknown action) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample056>->dc1:description" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on [ odrl:action <http://odrlapi.appspot.com/profilesupercalifragilisticoespialidoso> ; odrl:target <http://odrlapi.appspot.com/samples/asset000> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:assigner" + "Less than 1 values on [ odrl:action <http://odrlapi.appspot.com/profilesupercalifragilisticoespialidoso> ; odrl:target <http://odrlapi.appspot.com/samples/asset000> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:assignee" + "Less than 1 values on [ odrl:action <http://odrlapi.appspot.com/profilesupercalifragilisticoespialidoso> ; odrl:target <http://odrlapi.appspot.com/samples/asset000> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:constraint" | 0 of 1 (missing: Unknown action) | 7 |
| odrl-engine-shacl | – | 0 of 1 (missing: Unknown action) | 0 |

## odrlapi-samples/sample057.ttl (invalid)

Unknown action and no profile declared

Expected errors: "Unknown action"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Action is neither part of the ODRL Vocabulary nor typed as odrl:Action in a profile." + "An action outside the ODRL vocabulary requires a declared odrl:profile." | 1 of 1 | 0 |
| odrlapi | "Undefined action while the policy does not use a profile." | 1 of 1 | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Unknown action) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample057>->dc1:description" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on [ odrl:action p1:supercalifragilisticoespialidoso ; odrl:target <http://odrlapi.appspot.com/samples/asset000> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:assigner" + "Less than 1 values on [ odrl:action p1:supercalifragilisticoespialidoso ; odrl:target <http://odrlapi.appspot.com/samples/asset000> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:assignee" + "Less than 1 values on [ odrl:action p1:supercalifragilisticoespialidoso ; odrl:target <http://odrlapi.appspot.com/samples/asset000> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:constraint" | 0 of 1 (missing: Unknown action) | 8 |
| odrl-engine-shacl | – | 0 of 1 (missing: Unknown action) | 0 |

## odrlapi-samples/sample058.ttl (invalid)

';' is missing after the action, so the file is not valid Turtle

Expected errors: "Turtle syntax error"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Expected punctuation to follow "http://www.w3.org/ns/odrl/2/play" on line 13." | 1 of 1 | 0 |
| odrlapi | "The input could not be parsed as RDF Turtle, JSON-LD, RDF/XML or NTRIPLES..." | 1 of 1 | 0 |
| odrl-multi-agent-shacl | "at line 13 of <>: Bad syntax (']' expected) at ^ in: "...b'm/samples/asset000> ;\n odrl:action odrl:play\n '^b'odrl:constraint [\n odrl:leftOperand p1:abracadabr'..."" | 1 of 1 | 0 |
| agentodrl-shacl | "at line 13 of <>: Bad syntax (']' expected) at ^ in: "...b'm/samples/asset000> ;\n odrl:action odrl:play\n '^b'odrl:constraint [\n odrl:leftOperand p1:abracadabr'..."" | 1 of 1 | 0 |
| odrl-engine-shacl | "at line 13 of <>: Bad syntax (']' expected) at ^ in: "...b'm/samples/asset000> ;\n odrl:action odrl:play\n '^b'odrl:constraint [\n odrl:leftOperand p1:abracadabr'..."" | 1 of 1 | 0 |

## odrlapi-samples/sample058-fixed.ttl (invalid)

Unknown leftOperand. The profile is not declared and loaded, so the leftOperand cannot be checked

Expected errors: "Unknown leftOperand"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "The constraint leftOperand should be part of the ODRL vocabulary or typed as odrl:LeftOperand in a profile." + "A constraint term (leftOperand/operator) outside the ODRL vocabulary requires a declared odrl:profile." | 1 of 1 | 0 |
| odrlapi | "Undefined left operand while the policy does not use a profile." | 1 of 1 | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Unknown leftOperand) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample058>->dc1:description" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on [ odrl:action odrl:play ; odrl:constraint [ odrl:leftOperand p1:abracadabra ; odrl:operator odrl:lteq ; odrl:rightOperand Literal("2017-12-31") ; rdf:type rdfs:Resource ] ; odrl:target <http://odrlapi.appspot.com/samples/asset000> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:assigner" + "Less than 1 values on [ odrl:action odrl:play ; odrl:constraint [ odrl:leftOperand p1:abracadabra ; odrl:operator odrl:lteq ; odrl:rightOperand Literal("2017-12-31") ; rdf:type rdfs:Resource ] ; odrl:target <http://odrlapi.appspot.com/samples/asset000> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:assignee" + "The Constraint's 'odrl:uid' property is missing or not an IRI." | 0 of 1 (missing: Unknown leftOperand) | 8 |
| odrl-engine-shacl | – | 0 of 1 (missing: Unknown leftOperand) | 0 |

## odrlapi-samples/sample059.ttl (invalid)

Unknown leftOperand. The profile is declared but not loaded, so the leftOperand cannot be checked

Expected errors: "Unknown leftOperand"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "The constraint leftOperand should be part of the ODRL vocabulary or typed as odrl:LeftOperand in a profile." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Unknown leftOperand) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Unknown leftOperand) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample058>->dc1:description" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on [ odrl:action odrl:play ; odrl:constraint [ odrl:leftOperand p1:abracadabra ; odrl:operator odrl:lteq ; odrl:rightOperand Literal("2017-12-31") ; rdf:type rdfs:Resource ] ; odrl:target <http://odrlapi.appspot.com/samples/asset000> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:assigner" + "Less than 1 values on [ odrl:action odrl:play ; odrl:constraint [ odrl:leftOperand p1:abracadabra ; odrl:operator odrl:lteq ; odrl:rightOperand Literal("2017-12-31") ; rdf:type rdfs:Resource ] ; odrl:target <http://odrlapi.appspot.com/samples/asset000> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:assignee" + "The Constraint's 'odrl:uid' property is missing or not an IRI." | 0 of 1 (missing: Unknown leftOperand) | 7 |
| odrl-engine-shacl | – | 0 of 1 (missing: Unknown leftOperand) | 0 |

## odrlapi-samples/sample060.ttl (invalid)

';' is missing after the action, so the file is not valid Turtle

Expected errors: "Turtle syntax error"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Expected punctuation to follow "http://www.w3.org/ns/odrl/2/play" on line 13." | 1 of 1 | 0 |
| odrlapi | "The input could not be parsed as RDF Turtle, JSON-LD, RDF/XML or NTRIPLES..." | 1 of 1 | 0 |
| odrl-multi-agent-shacl | "at line 13 of <>: Bad syntax (']' expected) at ^ in: "...b'm/samples/asset000> ;\n odrl:action odrl:play\n '^b'odrl:constraint [\n odrl:leftOperand odrl:dateTime'..."" | 1 of 1 | 0 |
| agentodrl-shacl | "at line 13 of <>: Bad syntax (']' expected) at ^ in: "...b'm/samples/asset000> ;\n odrl:action odrl:play\n '^b'odrl:constraint [\n odrl:leftOperand odrl:dateTime'..."" | 1 of 1 | 0 |
| odrl-engine-shacl | "at line 13 of <>: Bad syntax (']' expected) at ^ in: "...b'm/samples/asset000> ;\n odrl:action odrl:play\n '^b'odrl:constraint [\n odrl:leftOperand odrl:dateTime'..."" | 1 of 1 | 0 |

## odrlapi-samples/sample060-fixed.ttl (invalid)

Unknown operator. The profile is not declared and loaded, so the operator cannot be checked

Expected errors: "Unknown operator", "Operator not allowed for odrl:dateTime", "Wrong rightOperand datatype for odrl:dateTime"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "The operator should be a standard ODRL operators or typed as odrl:Operator in a profile." + "A constraint term (leftOperand/operator) outside the ODRL vocabulary requires a declared odrl:profile." + "odrl:dateTime must only be used with comparison operators odrl:eq, odrl:gt, odrl:gteq, odrl:lt, odrl:lteq or odrl:neq." + "The rightOperand of odrl:dateTime must be an xsd:date or xsd:dateTime." | 3 of 3 | 0 |
| odrlapi | "Undefined operator while the policy does not use a profile." | 1 of 3 (missing: Operator not allowed for odrl:dateTime, Wrong rightOperand datatype for odrl:dateTime) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 3 (missing: Unknown operator, Operator not allowed for odrl:dateTime, Wrong rightOperand datatype for odrl:dateTime) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample060>->dc1:description" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on [ odrl:action odrl:play ; odrl:constraint [ odrl:leftOperand odrl:dateTime ; odrl:operator p1:mystery ; odrl:rightOperand Literal("2017-12-31") ; rdf:type rdfs:Resource ] ; odrl:target <http://odrlapi.appspot.com/samples/asset000> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:assigner" + "Less than 1 values on [ odrl:action odrl:play ; odrl:constraint [ odrl:leftOperand odrl:dateTime ; odrl:operator p1:mystery ; odrl:rightOperand Literal("2017-12-31") ; rdf:type rdfs:Resource ] ; odrl:target <http://odrlapi.appspot.com/samples/asset000> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:assignee" + "The Constraint's 'odrl:uid' property is missing or not an IRI." | 0 of 3 (missing: Unknown operator, Operator not allowed for odrl:dateTime, Wrong rightOperand datatype for odrl:dateTime) | 8 |
| odrl-engine-shacl | "A constraint must have exactly one operator, which must be one of the 12 operator defined by ODRL." | 1 of 3 (missing: Operator not allowed for odrl:dateTime, Wrong rightOperand datatype for odrl:dateTime) | 0 |

## odrlapi-samples/sample061.ttl (invalid)

Unknown operator. The profile is declared but not loaded, so the operator cannot be checked

Expected errors: "Unknown operator", "Operator not allowed for odrl:dateTime", "Wrong rightOperand datatype for odrl:dateTime"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "The operator should be a standard ODRL operators or typed as odrl:Operator in a profile." + "odrl:dateTime must only be used with comparison operators odrl:eq, odrl:gt, odrl:gteq, odrl:lt, odrl:lteq or odrl:neq." + "The rightOperand of odrl:dateTime must be an xsd:date or xsd:dateTime." | 3 of 3 | 0 |
| odrlapi | – | 0 of 3 (missing: Unknown operator, Operator not allowed for odrl:dateTime, Wrong rightOperand datatype for odrl:dateTime) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 3 (missing: Unknown operator, Operator not allowed for odrl:dateTime, Wrong rightOperand datatype for odrl:dateTime) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample061>->dc1:description" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on [ odrl:action odrl:play ; odrl:constraint [ odrl:leftOperand odrl:dateTime ; odrl:operator p1:mystery ; odrl:rightOperand Literal("2017-12-31") ; rdf:type rdfs:Resource ] ; odrl:target <http://odrlapi.appspot.com/samples/asset000> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:assigner" + "Less than 1 values on [ odrl:action odrl:play ; odrl:constraint [ odrl:leftOperand odrl:dateTime ; odrl:operator p1:mystery ; odrl:rightOperand Literal("2017-12-31") ; rdf:type rdfs:Resource ] ; odrl:target <http://odrlapi.appspot.com/samples/asset000> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:assignee" + "The Constraint's 'odrl:uid' property is missing or not an IRI." | 0 of 3 (missing: Unknown operator, Operator not allowed for odrl:dateTime, Wrong rightOperand datatype for odrl:dateTime) | 7 |
| odrl-engine-shacl | "A constraint must have exactly one operator, which must be one of the 12 operator defined by ODRL." | 1 of 3 (missing: Operator not allowed for odrl:dateTime, Wrong rightOperand datatype for odrl:dateTime) | 0 |

## odrlapi-samples/sample062.ttl (valid)

Conflict strategy odrl:perm on the policy

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample062>->dc1:description" + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample062>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on [ odrl:action odrl:use ; odrl:assigner <http://example.com/owner:181> ; odrl:target <http://example.com/asset:1212> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:assignee" + "Less than 1 values on [ odrl:action odrl:use ; odrl:assigner <http://example.com/owner:181> ; odrl:target <http://example.com/asset:1212> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:constraint" | – | 7 |
| odrl-engine-shacl | – | – | 0 |

## odrlapi-samples/sample063.ttl (invalid)

Unknown conflict strategy. The profile is declared but not loaded, so the strategy cannot be checked

Expected errors: "Unknown conflict strategy"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "The conflict strategy must be odrl:perm, odrl:prohibit or odrl:invalid, or a conflict term defined in a loaded profile." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Unknown conflict strategy) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Unknown conflict strategy) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample063>->dc1:description" + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample063>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on [ odrl:action odrl:use ; odrl:assigner <http://example.com/owner:181> ; odrl:target <http://example.com/asset:1212> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:assignee" + "Less than 1 values on [ odrl:action odrl:use ; odrl:assigner <http://example.com/owner:181> ; odrl:target <http://example.com/asset:1212> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:constraint" | 0 of 1 (missing: Unknown conflict strategy) | 7 |
| odrl-engine-shacl | "Node <http://odrlapi.appspot.com/samples/sample063> must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | 1 of 1 | 0 |

## odrlapi-samples/sample064.ttl (invalid)

Unknown conflict strategy and no profile declared

Expected errors: "Unknown conflict strategy"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "The conflict strategy must be odrl:perm, odrl:prohibit or odrl:invalid, or a conflict term defined in a loaded profile." | 1 of 1 | 0 |
| odrlapi | "Undefined conflict strategy while the policy does not use a profile." | 1 of 1 | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Unknown conflict strategy) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample064>->dc1:description" + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample064>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on [ odrl:action odrl:use ; odrl:assigner <http://example.com/owner:181> ; odrl:target <http://example.com/asset:1212> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:assignee" + "Less than 1 values on [ odrl:action odrl:use ; odrl:assigner <http://example.com/owner:181> ; odrl:target <http://example.com/asset:1212> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:constraint" | 0 of 1 (missing: Unknown conflict strategy) | 8 |
| odrl-engine-shacl | "Node <http://odrlapi.appspot.com/samples/sample064> must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | 1 of 1 | 0 |

## odrlapi-samples/sample065.ttl (invalid)

The AssetCollection with refinement has no source. Also, the action is inside the target, so the rule has no action, and odrl:runningTime is not in the ODRL vocabulary

Expected errors: "Collection with refinement without source", "Rule without action", "Unknown leftOperand"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "A Rule must have one action." + "The constraint leftOperand should be part of the ODRL vocabulary or typed as odrl:LeftOperand in a profile." + "A collection with refinement must have one source." | 3 of 3 | 0 |
| odrlapi | "The AssetCollection must have a odrl:source if using a refine." | 1 of 3 (missing: Rule without action, Unknown leftOperand) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 3 (missing: Collection with refinement without source, Rule without action, Unknown leftOperand) | 1 |
| agentodrl-shacl | – | 0 of 3 (missing: Collection with refinement without source, Rule without action, Unknown leftOperand) | 0 |
| odrl-engine-shacl | "Node <http://odrlapi.appspot.com/samples/sample065> must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | 1 of 3 (missing: Collection with refinement without source, Unknown leftOperand) | 0 |

## odrlapi-samples/sample066.ttl (invalid)

The PartyCollection with refinement has no source. Also, the action is inside the assignee, so the rule has no action, and foaf:age is not in the ODRL vocabulary

Expected errors: "Collection with refinement without source", "Rule without action", "Unknown leftOperand"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "A Rule must have one action." + "The constraint leftOperand should be part of the ODRL vocabulary or typed as odrl:LeftOperand in a profile." + "A collection with refinement must have one source." | 3 of 3 | 0 |
| odrlapi | "The PartyCollection must have a odrl:source if using a refine." | 1 of 3 (missing: Rule without action, Unknown leftOperand) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 3 (missing: Collection with refinement without source, Rule without action, Unknown leftOperand) | 1 |
| agentodrl-shacl | – | 0 of 3 (missing: Collection with refinement without source, Rule without action, Unknown leftOperand) | 0 |
| odrl-engine-shacl | "Node <http://odrlapi.appspot.com/samples/sample066> must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | 1 of 3 (missing: Collection with refinement without source, Unknown leftOperand) | 0 |

## odrlapi-samples/sample067.ttl (invalid)

The action is inside the assignee (PartyCollection), not in the rule, so the rule has no action. foaf:age is not in the ODRL vocabulary and the profile is not loaded

Expected errors: "Rule without action", "Unknown leftOperand"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "A Rule must have one action." + "The constraint leftOperand should be part of the ODRL vocabulary or typed as odrl:LeftOperand in a profile." | 2 of 2 | 0 |
| odrlapi | – | 0 of 2 (missing: Rule without action, Unknown leftOperand) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 2 (missing: Rule without action, Unknown leftOperand) | 1 |
| agentodrl-shacl | – | 0 of 2 (missing: Rule without action, Unknown leftOperand) | 0 |
| odrl-engine-shacl | "Node <http://odrlapi.appspot.com/samples/sample067> must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | 1 of 2 (missing: Unknown leftOperand) | 0 |

## odrlapi-samples/sample068.ttl (valid)

Duty with a consequence whose action has a refinement

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Every Agreement rule must identify assigner and assignee" | – | 2 |
| agentodrl-shacl | – | – | 0 |
| odrl-engine-shacl | – | – | 0 |

## odrlapi-samples/sample069.ttl (invalid)

The refinement of the compensate action has no rightOperand

Expected errors: "Constraint without rightOperand"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "A Constraint must have one of odrl:rightOperand or odrl:rightOperandReference (neither both nor none)." + "An action with refinement must have a valid refinement." | 1 of 1 | 1 |
| odrlapi | "Constraints must have exactly one leftoperand, operator and rightoperand (or rightoperandreference) and rightoperandrefrence must be a uri" | 1 of 1 | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Every Agreement rule must identify assigner and assignee" | 0 of 1 (missing: Constraint without rightOperand) | 2 |
| agentodrl-shacl | – | 0 of 1 (missing: Constraint without rightOperand) | 0 |
| odrl-engine-shacl | "A constraint must have exactly one Right Operand which is either a literal, an IRI or an RDF List." | 1 of 1 | 0 |

## odrlapi-samples/sample070.ttl (invalid)

'.' is missing at the end of the file, so the file is not valid Turtle

Expected errors: "Turtle syntax error"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Expected entity but got eof on line 15." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Turtle syntax error) | 0 |
| odrl-multi-agent-shacl | "at line 15 of <>: Bad syntax (EOF found after object) at ^ in: "b'@prefix odrl: <http://www.w3.org/ns/odrl/2/> .\n@prefix rdf: <http://www.w3.org/1999/02/22-rdf-syntax-ns#> .\n@prefix dct: <http://purl.org/dc/terms/> .\n\n#valid. Example 27 in the IM\n<http://odrlapi.appspot.com/samples/sample070>\n a odrl:Policy ;\n dct:source <http://w3c.github.io/poe/model/> ;\n odrl:profile <http://example.com/odrl:profile:20> ;\n odrl:permission [\n odrl:target <http://example.com/music/1999.mp3>, <http://example.com/music/PurpleRain.mp3> ;\n odrl:assigner <http://example.com/org/sony-music> ;\n odrl:action odrl:play, odrl:stream\n ]'^b''..."" | 1 of 1 | 0 |
| agentodrl-shacl | "at line 15 of <>: Bad syntax (EOF found after object) at ^ in: "b'@prefix odrl: <http://www.w3.org/ns/odrl/2/> .\n@prefix rdf: <http://www.w3.org/1999/02/22-rdf-syntax-ns#> .\n@prefix dct: <http://purl.org/dc/terms/> .\n\n#valid. Example 27 in the IM\n<http://odrlapi.appspot.com/samples/sample070>\n a odrl:Policy ;\n dct:source <http://w3c.github.io/poe/model/> ;\n odrl:profile <http://example.com/odrl:profile:20> ;\n odrl:permission [\n odrl:target <http://example.com/music/1999.mp3>, <http://example.com/music/PurpleRain.mp3> ;\n odrl:assigner <http://example.com/org/sony-music> ;\n odrl:action odrl:play, odrl:stream\n ]'^b''..."" | 1 of 1 | 0 |
| odrl-engine-shacl | "at line 15 of <>: Bad syntax (EOF found after object) at ^ in: "b'@prefix odrl: <http://www.w3.org/ns/odrl/2/> .\n@prefix rdf: <http://www.w3.org/1999/02/22-rdf-syntax-ns#> .\n@prefix dct: <http://purl.org/dc/terms/> .\n\n#valid. Example 27 in the IM\n<http://odrlapi.appspot.com/samples/sample070>\n a odrl:Policy ;\n dct:source <http://w3c.github.io/poe/model/> ;\n odrl:profile <http://example.com/odrl:profile:20> ;\n odrl:permission [\n odrl:target <http://example.com/music/1999.mp3>, <http://example.com/music/PurpleRain.mp3> ;\n odrl:assigner <http://example.com/org/sony-music> ;\n odrl:action odrl:play, odrl:stream\n ]'^b''..."" | 1 of 1 | 0 |

## odrlapi-samples/sample070-fixed.ttl (valid)

Two actions and two asset are defined in the same rule, so after normalization the rule is split into four rules, one per combination of action and asset

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample070>->dc1:description" + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample070>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | – | 6 |
| odrl-engine-shacl | – | – | 0 |

## odrlapi-samples/sample071.ttl (invalid)

'.' is missing at the end of the file, so the file is not valid Turtle

Expected errors: "Turtle syntax error"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Expected entity but got eof on line 16." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Turtle syntax error) | 0 |
| odrl-multi-agent-shacl | "at line 16 of <>: Bad syntax (EOF found after object) at ^ in: "b'@prefix odrl: <http://www.w3.org/ns/odrl/2/> .\n@prefix rdf: <http://www.w3.org/1999/02/22-rdf-syntax-ns#> .\n@prefix dct: <http://purl.org/dc/terms/> .\n\n#valid. Modified example 27 in the IM.\n<http://odrlapi.appspot.com/samples/sample071>\n a odrl:Policy ;\n dct:source "victor" ;\n odrl:profile <http://example.com/odrl:profile:20> ;\n odrl:permission [\n odrl:target <http://example.com/music/1999.mp3>, <http://example.com/music/PurpleRain.mp3> ;\n odrl:assigner <http://example.com/org/sony-music> ;\n odrl:action odrl:play, odrl:stream, odrl:print\n ]\n'^b''..."" | 1 of 1 | 0 |
| agentodrl-shacl | "at line 16 of <>: Bad syntax (EOF found after object) at ^ in: "b'@prefix odrl: <http://www.w3.org/ns/odrl/2/> .\n@prefix rdf: <http://www.w3.org/1999/02/22-rdf-syntax-ns#> .\n@prefix dct: <http://purl.org/dc/terms/> .\n\n#valid. Modified example 27 in the IM.\n<http://odrlapi.appspot.com/samples/sample071>\n a odrl:Policy ;\n dct:source "victor" ;\n odrl:profile <http://example.com/odrl:profile:20> ;\n odrl:permission [\n odrl:target <http://example.com/music/1999.mp3>, <http://example.com/music/PurpleRain.mp3> ;\n odrl:assigner <http://example.com/org/sony-music> ;\n odrl:action odrl:play, odrl:stream, odrl:print\n ]\n'^b''..."" | 1 of 1 | 0 |
| odrl-engine-shacl | "at line 16 of <>: Bad syntax (EOF found after object) at ^ in: "b'@prefix odrl: <http://www.w3.org/ns/odrl/2/> .\n@prefix rdf: <http://www.w3.org/1999/02/22-rdf-syntax-ns#> .\n@prefix dct: <http://purl.org/dc/terms/> .\n\n#valid. Modified example 27 in the IM.\n<http://odrlapi.appspot.com/samples/sample071>\n a odrl:Policy ;\n dct:source "victor" ;\n odrl:profile <http://example.com/odrl:profile:20> ;\n odrl:permission [\n odrl:target <http://example.com/music/1999.mp3>, <http://example.com/music/PurpleRain.mp3> ;\n odrl:assigner <http://example.com/org/sony-music> ;\n odrl:action odrl:play, odrl:stream, odrl:print\n ]\n'^b''..."" | 1 of 1 | 0 |

## odrlapi-samples/sample071-fixed.ttl (valid)

Three actions and two asset are defined in the same rule, so after normalization the rule is split into six rules, one per combination of action and asset

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample071>->dc1:description" + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample071>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | – | 6 |
| odrl-engine-shacl | – | – | 0 |

## odrlapi-samples/sample072.ttl (valid)

Prohibition with a remedy

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | – | – | 0 |
| odrl-engine-shacl | – | – | 0 |

## odrlapi-samples/sample073.ttl (invalid)

The remedy has a consequence, which is not allowed. Also, odrl:trakingParty is not an ODRL property and the rightOperand of odrl:dateTime is a plain string

Expected errors: "Remedy with consequence", "Unknown property in a rule", "Wrong rightOperand datatype for odrl:dateTime"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "A remedy must not have a consequence." + "Predicate is not allowed (closed shape)" + "The rightOperand of odrl:dateTime must be an xsd:date or xsd:dateTime." | 3 of 3 | 0 |
| odrlapi | "A remedy must not refer to a Duty that includes a consequence Duty." | 1 of 3 (missing: Unknown property in a rule, Wrong rightOperand datatype for odrl:dateTime) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "A prohibition remedy must not have a consequence" | 1 of 3 (missing: Unknown property in a rule, Wrong rightOperand datatype for odrl:dateTime) | 1 |
| agentodrl-shacl | – | 0 of 3 (missing: Remedy with consequence, Unknown property in a rule, Wrong rightOperand datatype for odrl:dateTime) | 0 |
| odrl-engine-shacl | "A consequence or remedy must not have an outgoing odrl:consequence relation." | 1 of 3 (missing: Unknown property in a rule, Wrong rightOperand datatype for odrl:dateTime) | 0 |

## odrlapi-samples/sample074.ttl (invalid)

The assignee is a literal, not a Party

Expected errors: "Party is a literal"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Assignee should be a supported party or a blank node with rdf:value." + "A party must be an IRI or a blank node." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Party is a literal) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Party is a literal) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample074>->dc1:description" + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample074>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on [ odrl:action odrl:play, odrl:reproduce ; odrl:target <http://odrlapi.appspot.com/samples/asset000> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:assigner" + "Less than 1 values on [ odrl:action odrl:play, odrl:reproduce ; odrl:target <http://odrlapi.appspot.com/samples/asset000> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:assignee" + "Less than 1 values on [ odrl:action odrl:play, odrl:reproduce ; odrl:target <http://odrlapi.appspot.com/samples/asset000> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:constraint" | 0 of 1 (missing: Party is a literal) | 9 |
| odrl-engine-shacl | – | 0 of 1 (missing: Party is a literal) | 0 |

## odrlapi-samples/sample075.ttl (valid)

Permission and prohibition on the same asset with different actions, so there is no conflict

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <http://example.com/policy:1010>->dc1:description" + "Less than 1 values on <http://example.com/policy:1010>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | – | 7 |
| odrl-engine-shacl | – | – | 0 |

## odrlapi-samples/sample076.ttl (invalid)

The rdfs @prefix line has no '.' at the end, so the file is not valid Turtle

Expected errors: "Turtle syntax error"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Expected declaration to end with a dot on line 6." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Turtle syntax error) | 0 |
| odrl-multi-agent-shacl | "at line 6 of <>: Bad syntax (expected '.' or '}' or ']' at end of statement) at ^ in: "...b'000/01/rdf-schema#>\n\n#invalid. rightOperand is a blank node\n'^b'<http://odrlapi.appspot.com/samples/sample076>\n dct:sourc'..."" | 1 of 1 | 0 |
| agentodrl-shacl | "at line 6 of <>: Bad syntax (expected '.' or '}' or ']' at end of statement) at ^ in: "...b'000/01/rdf-schema#>\n\n#invalid. rightOperand is a blank node\n'^b'<http://odrlapi.appspot.com/samples/sample076>\n dct:sourc'..."" | 1 of 1 | 0 |
| odrl-engine-shacl | "at line 6 of <>: Bad syntax (expected '.' or '}' or ']' at end of statement) at ^ in: "...b'000/01/rdf-schema#>\n\n#invalid. rightOperand is a blank node\n'^b'<http://odrlapi.appspot.com/samples/sample076>\n dct:sourc'..."" | 1 of 1 | 0 |

## odrlapi-samples/sample076-fixed.ttl (invalid)

The rightOperand is a blank node, but it must be a literal, IRI, odrl:RightOperand instance, or a list of these

Expected errors: "rightOperand is a blank node without value", "Wrong rightOperand datatype for odrl:dateTime"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Each constraint must conform to ODRL constraint or ODRL logical constraint." + "A Constraint must declare exactly one odrl:rightOperand, given as a literal, an IRI, an odrl:RightOperand instance, or a list of these." + "The rightOperand of odrl:dateTime must be an xsd:date or xsd:dateTime." | 2 of 2 | 0 |
| odrlapi | – | 0 of 2 (missing: rightOperand is a blank node without value, Wrong rightOperand datatype for odrl:dateTime) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 2 (missing: rightOperand is a blank node without value, Wrong rightOperand datatype for odrl:dateTime) | 1 |
| agentodrl-shacl | – | 0 of 2 (missing: rightOperand is a blank node without value, Wrong rightOperand datatype for odrl:dateTime) | 0 |
| odrl-engine-shacl | – | 0 of 2 (missing: rightOperand is a blank node without value, Wrong rightOperand datatype for odrl:dateTime) | 0 |

## odrlapi-samples/sample077.ttl (invalid)

The leftOperand of the AssetCollection refinement is not in the ODRL vocabulary and the profile is not loaded

Expected errors: "Unknown leftOperand"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "The constraint leftOperand should be part of the ODRL vocabulary or typed as odrl:LeftOperand in a profile." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Unknown leftOperand) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Unknown leftOperand) | 1 |
| agentodrl-shacl | – | 0 of 1 (missing: Unknown leftOperand) | 0 |
| odrl-engine-shacl | – | 0 of 1 (missing: Unknown leftOperand) | 0 |

## odrlapi-samples/sample078.ttl (valid)

Actions declared with odrl:includedIn. The permission and the prohibition have different targets, so there is no conflict

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample078>->dc1:description" + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample078>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on [ odrl:action odrl:use ; odrl:assignee ex:Bob ; odrl:target ex:PartA ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:assigner" + "Less than 1 values on [ odrl:action odrl:use ; odrl:assignee ex:Bob ; odrl:target ex:PartA ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:constraint" + "Less than 1 values on [ odrl:action odrl:print ; odrl:assignee ex:Bob ; odrl:target ex:PartB ; rdf:type odrl:Prohibition, rdfs:Resource ]->odrl:assigner" + "Less than 1 values on [ odrl:action odrl:print ; odrl:assignee ex:Bob ; odrl:target ex:PartB ; rdf:type odrl:Prohibition, rdfs:Resource ]->odrl:constraint" | – | 10 |
| odrl-engine-shacl | – | – | 0 |

## odrlapi-samples/sample079.ttl (valid)

Actions declared with odrl:implies. The permission and the prohibition have different targets, so there is no conflict

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | "Undefined action while the policy does not use a profile." | – | 1 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample079>->dc1:description" + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample079>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on [ odrl:action odrl:share ; odrl:assignee ex:Bob ; odrl:target ex:PartA ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:assigner" + "Less than 1 values on [ odrl:action odrl:share ; odrl:assignee ex:Bob ; odrl:target ex:PartA ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:constraint" + "Less than 1 values on [ odrl:action odrl:move ; odrl:assignee ex:Bob ; odrl:target ex:PartB ; rdf:type odrl:Prohibition, rdfs:Resource ]->odrl:assigner" + "Less than 1 values on [ odrl:action odrl:move ; odrl:assignee ex:Bob ; odrl:target ex:PartB ; rdf:type odrl:Prohibition, rdfs:Resource ]->odrl:constraint" | – | 10 |
| odrl-engine-shacl | – | – | 0 |

## odrlapi-samples/sample080.ttl (valid)

Parts of the target declared with odrl:partOf outside the policy

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample080>->dc1:description" + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample080>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on [ odrl:action odrl:use ; odrl:assignee ex:Bob ; odrl:target ex:Dataset ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:assigner" + "Less than 1 values on [ odrl:action odrl:use ; odrl:assignee ex:Bob ; odrl:target ex:Dataset ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:constraint" | – | 8 |
| odrl-engine-shacl | – | – | 0 |

## odrlapi-samples/sample081.ttl (valid)

Members of the assignee declared with odrl:partOf outside the policy

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample081>->dc1:description" + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample081>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on [ odrl:action odrl:use ; odrl:assignee ex:Team ; odrl:target ex:Dataset ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:assigner" + "Less than 1 values on [ odrl:action odrl:use ; odrl:assignee ex:Team ; odrl:target ex:Dataset ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:constraint" | – | 8 |
| odrl-engine-shacl | – | – | 0 |

## odrlapi-samples/sample082.ttl (invalid)

The policy is replaced (dct:isReplacedBy) by sample005, which is not in the document

Expected errors: "Replacing policy not available"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Normalization step failed. Error: Policy <http://odrlapi.appspot.com/samples/sample082> is replaced by <http://odrlapi.appspot.com/samples/sample005>, which is not defined in the input. Replacing by external policies is not supported." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Replacing policy not available) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Replacing policy not available) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample082>->dc1:description" + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample082>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | 0 of 1 (missing: Replacing policy not available) | 7 |
| odrl-engine-shacl | – | 0 of 1 (missing: Replacing policy not available) | 0 |

## tosl/tosl-elsevier/API_Service_Agreement_2017.ttl (invalid)

The whole agreement. It uses TOSL actions, TOSL leftOperands and TOSL properties on the policy (tosl:onDispute) and on a permission (tosl:trigger). The ODRL profile mechanism (Information Model, Section 3.3) does not include new properties on a policy or a rule, so the policy is invalid

Expected errors: "Profile property in a policy or rule"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Policies must be identified by an IRI." + "Predicate is not allowed (closed shape)" | 1 of 1 | 1 |
| odrlapi | "Agreements must have an assigner and an assignee" + "Agreement must have an assigner and an assignee, either directly or on its rules" + "Permissions must have at least one target" | 0 of 1 (missing: Profile property in a policy or rule) | 3 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Permission must have at least one IRI action" + "Every Agreement rule must identify assigner and assignee" + "Duty must have at least one IRI action" | 0 of 1 (missing: Profile property in a policy or rule) | 4 |
| agentodrl-shacl | "Less than 1 values on :permission05->odrl:assigner" + "Less than 1 values on :permission09->odrl:assigner" + "Less than 1 values on :permission10->odrl:assigner" + "Less than 1 values on :permission07->odrl:assigner" + "Less than 1 values on :permission12->odrl:assigner" + "Less than 1 values on :permission06->odrl:assigner" + "Less than 1 values on :permission02->odrl:assigner" + "Less than 1 values on :permission04->odrl:assigner" + "Less than 1 values on :permission08->odrl:assigner" + "Less than 1 values on :permission01->odrl:assigner" + "Less than 1 values on :permission03->odrl:assigner" + "Less than 1 values on :permission13->odrl:assigner" + "Less than 1 values on :permission11->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :permission09->odrl:constraint" + "Less than 1 values on :permission10->odrl:constraint" + "Less than 1 values on :permission07->odrl:constraint" + "Less than 1 values on :permission12->odrl:constraint" + "Less than 1 values on :permission02->odrl:constraint" + "The Constraint must have at least one 'odrl:leftOperand' of type 'odrl:Operand'." + "The Constraint must have at least one 'odrl:operator' of type 'odrl:Operator'." + "The Constraint must have at least one 'odrl:rightOperand' of type 'rdfs:Literal'." + "Less than 1 values on :permission01->odrl:constraint" + "Less than 1 values on :permission03->odrl:constraint" + "Less than 1 values on :permission13->odrl:constraint" + "Less than 1 values on :permission11->odrl:constraint" + "Less than 1 values on :advertising->odrl:uid" + "Less than 1 values on :asset02->odrl:uid" + "Less than 1 values on :agreement01->odrl:uid" + "Less than 1 values on :asset03->odrl:uid" + "Less than 1 values on :asset01->odrl:uid" + "Less than 1 values on :apiNewAgreement->odrl:uid" + "Less than 1 values on :modificationsInAgreement->odrl:uid" + "Less than 1 values on :prohibition02->odrl:assigner" + "Less than 1 values on :prohibition01->odrl:assigner" + "Less than 1 values on :prohibition02->odrl:constraint" + "Less than 1 values on :prohibition01->odrl:constraint" | 0 of 1 (missing: Profile property in a policy or rule) | 37 |
| odrl-engine-shacl | "A policy of type Agreement should have at least one permission, prohibition or obligation rule with an assigner and assignee." + "Node :service01 must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | 0 of 1 (missing: Profile property in a policy or rule) | 2 |

## tosl/tosl-elsevier/elsevier_01_permission01.ttl (valid)

Clause 1.1. Permission to use the service with a duty to consent (tosl:consent, tosl:consentType)

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Every Agreement rule must identify assigner and assignee" | – | 2 |
| agentodrl-shacl | "Less than 1 values on :permission01->odrl:assigner" + "Less than 1 values on :permission01->odrl:constraint" + "Less than 1 values on :agreement01->odrl:uid" + "The Constraint's 'odrl:uid' property is missing or not an IRI." | – | 4 |
| odrl-engine-shacl | "A policy of type Agreement should have at least one permission, prohibition or obligation rule with an assigner and assignee." + "Node :service01 must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | – | 2 |

## tosl/tosl-elsevier/elsevier_02_permission02.ttl (invalid)

Clause 1.2. Permission to modify the agreement with a duty to inform and two duties linked with tosl:trigger, a property of the TOSL profile. The ODRL profile mechanism (Information Model, Section 3.3) does not include new properties on a policy or a rule, so the policy is invalid

Expected errors: "Profile property in a policy or rule"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Predicate is not allowed (closed shape)" | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Profile property in a policy or rule) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Every Agreement rule must identify assigner and assignee" | 0 of 1 (missing: Profile property in a policy or rule) | 2 |
| agentodrl-shacl | "Less than 1 values on :permission02->odrl:assigner" + "Less than 1 values on :permission02->odrl:constraint" + "Less than 1 values on :apiNewAgreement->odrl:uid" + "Less than 1 values on :modificationsInAgreement->odrl:uid" + "Less than 1 values on :agreement01->odrl:uid" + "The Constraint's 'odrl:uid' property is missing or not an IRI." | 0 of 1 (missing: Profile property in a policy or rule) | 6 |
| odrl-engine-shacl | "A policy of type Agreement should have at least one permission, prohibition or obligation rule with an assigner and assignee." + "Node :service01 must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | 0 of 1 (missing: Profile property in a policy or rule) | 2 |

## tosl/tosl-elsevier/elsevier_03_permission03.ttl (valid)

Clause 1.3. Permission to use with a refinement on tosl:compliance and a duty to inform by email

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Permission must have at least one IRI action" + "Every Agreement rule must identify assigner and assignee" | – | 3 |
| agentodrl-shacl | "Less than 1 values on :permission03->odrl:assigner" + "Less than 1 values on :permission03->odrl:constraint" + "Less than 1 values on :agreement01->odrl:uid" + "The Constraint's 'odrl:uid' property is missing or not an IRI." | – | 4 |
| odrl-engine-shacl | "A policy of type Agreement should have at least one permission, prohibition or obligation rule with an assigner and assignee." + "Node :service01 must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | – | 2 |

## tosl/tosl-elsevier/elsevier_04_permission04.ttl (valid)

Clause 2.1. Permission with the TOSL action tosl:terminate and constraints on tosl:justification

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Every Agreement rule must identify assigner and assignee" | – | 2 |
| agentodrl-shacl | "Less than 1 values on :permission04->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "The Constraint must have at least one 'odrl:leftOperand' of type 'odrl:Operand'." + "The Constraint must have at least one 'odrl:operator' of type 'odrl:Operator'." + "The Constraint must have at least one 'odrl:rightOperand' of type 'rdfs:Literal'." + "Less than 1 values on :agreement01->odrl:uid" | – | 6 |
| odrl-engine-shacl | "A policy of type Agreement should have at least one permission, prohibition or obligation rule with an assigner and assignee." + "Node :service01 must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | – | 2 |

## tosl/tosl-elsevier/elsevier_05_permission05.ttl (valid)

Clause 2.2. Permission with three actions (odrl:modify, tosl:terminate, tosl:remove), it is split into one rule for each action

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | "Agreements must have an assigner and an assignee" + "Agreement must have an assigner and an assignee, either directly or on its rules" + "Permissions must have at least one target" | – | 3 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Every Agreement rule must identify assigner and assignee" | – | 2 |
| agentodrl-shacl | "Less than 1 values on :permission05->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :agreement01->odrl:uid" | – | 3 |
| odrl-engine-shacl | "A policy of type Agreement should have at least one permission, prohibition or obligation rule with an assigner and assignee." + "Node :service01 must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | – | 2 |

## tosl/tosl-elsevier/elsevier_06_permission06.ttl (valid)

Clause 2.3. Permission with the TOSL action tosl:terminate and a constraint on tosl:inactivityPeriod

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Every Agreement rule must identify assigner and assignee" | – | 2 |
| agentodrl-shacl | "Less than 1 values on :permission06->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :agreement01->odrl:uid" | – | 3 |
| odrl-engine-shacl | "A policy of type Agreement should have at least one permission, prohibition or obligation rule with an assigner and assignee." + "Node :service01 must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | – | 2 |

## tosl/tosl-elsevier/elsevier_07_permission07.ttl (valid)

Clause 3.1.1. Permission to use with a refinement on tosl:compliance

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Permission must have at least one IRI action" + "Every Agreement rule must identify assigner and assignee" | – | 3 |
| agentodrl-shacl | "Less than 1 values on :permission07->odrl:assigner" + "Less than 1 values on :permission07->odrl:constraint" + "Less than 1 values on :agreement01->odrl:uid" + "The Constraint's 'odrl:uid' property is missing or not an IRI." | – | 4 |
| odrl-engine-shacl | "A policy of type Agreement should have at least one permission, prohibition or obligation rule with an assigner and assignee." + "Node :service01 must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | – | 2 |

## tosl/tosl-elsevier/elsevier_08_permission08.ttl (valid)

Clause 3.1.2. Permission to use with a constraint on odrl:recipient

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Every Agreement rule must identify assigner and assignee" | – | 2 |
| agentodrl-shacl | "Less than 1 values on :permission08->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :agreement01->odrl:uid" | – | 3 |
| odrl-engine-shacl | "A policy of type Agreement should have at least one permission, prohibition or obligation rule with an assigner and assignee." + "Node :service01 must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | – | 2 |

## tosl/tosl-elsevier/elsevier_09_permission09.ttl (valid)

Clause 3.1.3. Permission to use with a refinement on the TOSL leftOperand tosl:effect

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Permission must have at least one IRI action" + "Every Agreement rule must identify assigner and assignee" | – | 3 |
| agentodrl-shacl | "Less than 1 values on :permission09->odrl:assigner" + "Less than 1 values on :permission09->odrl:constraint" + "Less than 1 values on :agreement01->odrl:uid" + "The Constraint's 'odrl:uid' property is missing or not an IRI." | – | 4 |
| odrl-engine-shacl | "A policy of type Agreement should have at least one permission, prohibition or obligation rule with an assigner and assignee." + "Node :service01 must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | – | 2 |

## tosl/tosl-elsevier/elsevier_10_prohibition01.ttl (valid)

Clause 3.1.4. Prohibition to distribute the service

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Every Agreement rule must identify assigner and assignee" | – | 2 |
| agentodrl-shacl | "Less than 1 values on :agreement01->odrl:uid" + "Less than 1 values on :prohibition01->odrl:assigner" + "Less than 1 values on :prohibition01->odrl:constraint" | – | 3 |
| odrl-engine-shacl | "A policy of type Agreement should have at least one permission, prohibition or obligation rule with an assigner and assignee." + "Node :service01 must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | – | 2 |

## tosl/tosl-elsevier/elsevier_11_liability01.ttl (valid)

Clause 3.2. Permission to use with a duty to consent. The asset uses tosl:limitationOfLiability, a property of the TOSL profile

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Every Agreement rule must identify assigner and assignee" | – | 2 |
| agentodrl-shacl | "Less than 1 values on :permission01->odrl:assigner" + "Less than 1 values on :permission01->odrl:constraint" + "Less than 1 values on :agreement01->odrl:uid" + "The Constraint's 'odrl:uid' property is missing or not an IRI." | – | 4 |
| odrl-engine-shacl | "A policy of type Agreement should have at least one permission, prohibition or obligation rule with an assigner and assignee." + "Node :service01 must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | – | 2 |

## tosl/tosl-elsevier/elsevier_12_permission10.ttl (valid)

Clause 3.3. Permission and duty with three targets, they are split into one rule for each target

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Every Agreement rule must identify assigner and assignee" + "Duty must have at least one IRI action" | – | 3 |
| agentodrl-shacl | "Less than 1 values on :permission10->odrl:assigner" + "Less than 1 values on :permission10->odrl:constraint" + "Less than 1 values on :asset02->odrl:uid" + "Less than 1 values on :agreement01->odrl:uid" + "Less than 1 values on :asset01->odrl:uid" + "Less than 1 values on :asset03->odrl:uid" + "The Constraint's 'odrl:uid' property is missing or not an IRI." | – | 7 |
| odrl-engine-shacl | "A policy of type Agreement should have at least one permission, prohibition or obligation rule with an assigner and assignee." + "Node :service01 must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | – | 2 |

## tosl/tosl-elsevier/elsevier_13_permission11.ttl (valid)

Clause 3.4. Permission to display with a refinement on odrl:media and a duty with a refinement on tosl:licensingType

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Permission must have at least one IRI action" + "Every Agreement rule must identify assigner and assignee" + "Duty must have at least one IRI action" | – | 4 |
| agentodrl-shacl | "Less than 1 values on :permission11->odrl:assigner" + "Less than 1 values on :permission11->odrl:constraint" + "Less than 1 values on :advertising->odrl:uid" + "Less than 1 values on :agreement01->odrl:uid" + "The Constraint's 'odrl:uid' property is missing or not an IRI." | – | 5 |
| odrl-engine-shacl | "A policy of type Agreement should have at least one permission, prohibition or obligation rule with an assigner and assignee." + "Node :service01 must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | – | 2 |

## tosl/tosl-elsevier/elsevier_14_prohibition02.ttl (valid)

Clause 4. Prohibition with the TOSL action tosl:procedure. The asset uses tosl:limitationOfLiability, a property of the TOSL profile

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Every Agreement rule must identify assigner and assignee" | – | 2 |
| agentodrl-shacl | "Less than 1 values on :agreement01->odrl:uid" + "Less than 1 values on :prohibition02->odrl:assigner" + "Less than 1 values on :prohibition02->odrl:constraint" | – | 3 |
| odrl-engine-shacl | "A policy of type Agreement should have at least one permission, prohibition or obligation rule with an assigner and assignee." + "Node :service01 must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | – | 2 |

## tosl/tosl-elsevier/elsevier_15_permission12.ttl (valid)

Clause 5. Two permissions with the TOSL action tosl:terminate and duties to inform

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Every Agreement rule must identify assigner and assignee" | – | 2 |
| agentodrl-shacl | "Less than 1 values on :permission13->odrl:assigner" + "Less than 1 values on :permission12->odrl:assigner" + "Less than 1 values on :permission13->odrl:constraint" + "Less than 1 values on :permission12->odrl:constraint" + "Less than 1 values on :agreement01->odrl:uid" + "The Constraint's 'odrl:uid' property is missing or not an IRI." | – | 6 |
| odrl-engine-shacl | "A policy of type Agreement should have at least one permission, prohibition or obligation rule with an assigner and assignee." + "Node :service01 must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | – | 2 |

## tosl/tosl-elsevier/elsevier_16_litigation01.ttl (invalid)

Clause 6. Permission to use with a duty to consent. The policy uses tosl:onDispute, a property of the TOSL profile. The ODRL profile mechanism (Information Model, Section 3.3) does not include new properties on a policy or a rule, so the policy is invalid

Expected errors: "Profile property in a policy or rule"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Policies must be identified by an IRI." | 0 of 1 (missing: Profile property in a policy or rule) | 1 |
| odrlapi | – | 0 of 1 (missing: Profile property in a policy or rule) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Every Agreement rule must identify assigner and assignee" | 0 of 1 (missing: Profile property in a policy or rule) | 2 |
| agentodrl-shacl | "Less than 1 values on :permission01->odrl:assigner" + "Less than 1 values on :permission01->odrl:constraint" + "Less than 1 values on :agreement01->odrl:uid" + "The Constraint's 'odrl:uid' property is missing or not an IRI." | 0 of 1 (missing: Profile property in a policy or rule) | 4 |
| odrl-engine-shacl | "A policy of type Agreement should have at least one permission, prohibition or obligation rule with an assigner and assignee." + "Node :service01 must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | 0 of 1 (missing: Profile property in a policy or rule) | 2 |

## tosl/tosl-openai/Europe_terms_of_use_2024.ttl (invalid)

The whole terms. The rightOperand of odrl:spatial is a list of strings, not IRIs, and :hasPaidAccount is a leftOperand that is not in the TOSL profile

Expected errors: "Unknown leftOperand", "rightOperand of odrl:spatial is not an IRI"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Policies must be identified by an IRI." + "The rightOperand of odrl:spatial must be an IRI or a list of IRIs." + "The constraint leftOperand should be part of the ODRL vocabulary or typed as odrl:LeftOperand in a profile." | 2 of 2 | 1 |
| odrlapi | – | 0 of 2 (missing: Unknown leftOperand, rightOperand of odrl:spatial is not an IRI) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Permission must have at least one IRI action" + "Every Agreement rule must identify assigner and assignee" | 0 of 2 (missing: Unknown leftOperand, rightOperand of odrl:spatial is not an IRI) | 3 |
| agentodrl-shacl | "Less than 1 values on :permission20->odrl:assigner" + "Less than 1 values on :permission15->odrl:assigner" + "Less than 1 values on :permission19->odrl:assigner" + "Less than 1 values on :permission26->odrl:assigner" + "Less than 1 values on :permission05->odrl:assigner" + "Less than 1 values on :permission18->odrl:assigner" + "Less than 1 values on :permission12->odrl:assigner" + "Less than 1 values on :permission06->odrl:assigner" + "Less than 1 values on :permission07->odrl:assigner" + "Less than 1 values on :permission08->odrl:assigner" + "Less than 1 values on :permission02->odrl:assigner" + "Less than 1 values on :permission25->odrl:assigner" + "Less than 1 values on :permission23->odrl:assigner" + "Less than 1 values on :permission13->odrl:assigner" + "Less than 1 values on :permission11->odrl:assigner" + "Less than 1 values on :permission24->odrl:assigner" + "Less than 1 values on :permission14->odrl:assigner" + "Less than 1 values on :permission09->odrl:assigner" + "Less than 1 values on :permission10->odrl:assigner" + "Less than 1 values on :permission01->odrl:assigner" + "Less than 1 values on :permission22->odrl:assigner" + "Less than 1 values on :permission21->odrl:assigner" + "Less than 1 values on :permission04->odrl:assigner" + "Less than 1 values on :permission03->odrl:assigner" + "Less than 1 values on :permission17->odrl:assigner" + "Less than 1 values on :permission16->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "The Constraint must have at least one 'odrl:leftOperand' of type 'odrl:Operand'." + "The Constraint must have at least one 'odrl:operator' of type 'odrl:Operator'." + "The Constraint must have at least one 'odrl:rightOperand' of type 'rdfs:Literal'." + "Less than 1 values on :permission15->odrl:constraint" + "Less than 1 values on :permission05->odrl:constraint" + "Less than 1 values on :permission06->odrl:constraint" + "Less than 1 values on :permission07->odrl:constraint" + "Less than 1 values on :permission08->odrl:constraint" + "Less than 1 values on :permission02->odrl:constraint" + "Less than 1 values on :permission25->odrl:constraint" + "Less than 1 values on :permission13->odrl:constraint" + "Less than 1 values on :permission09->odrl:constraint" + "Less than 1 values on :permission10->odrl:constraint" + "Less than 1 values on :permission01->odrl:constraint" + "Less than 1 values on :permission22->odrl:constraint" + "Less than 1 values on :permission04->odrl:constraint" + "Less than 1 values on :permission03->odrl:constraint" + "Less than 1 values on :serviceCredits->odrl:uid" + "Less than 1 values on :disputeResolution->odrl:uid" + "Less than 1 values on :agreement01->odrl:uid" + "Less than 1 values on :infringIPRight->odrl:uid" + "Less than 1 values on :prohibition02->odrl:assigner" + "Less than 1 values on :prohibition01->odrl:assigner" + "Less than 1 values on :prohibition03->odrl:assigner" + "Less than 1 values on :prohibition02->odrl:constraint" + "Less than 1 values on :prohibition01->odrl:constraint" | 0 of 2 (missing: Unknown leftOperand, rightOperand of odrl:spatial is not an IRI) | 53 |
| odrl-engine-shacl | "A policy of type Agreement should have at least one permission, prohibition or obligation rule with an assigner and assignee." + "Node :services must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" + "Node <https://openai.com/policies/eu-terms-of-use/> must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | 0 of 2 (missing: Unknown leftOperand, rightOperand of odrl:spatial is not an IRI) | 3 |

## tosl/tosl-openai/openai_01_obligation01.ttl (valid)

Obligation with the TOSL action tosl:consent and the TOSL leftOperand tosl:consentType

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Every Agreement rule must identify assigner and assignee" | – | 2 |
| agentodrl-shacl | "Less than 1 values on :agreement01->odrl:uid" + "The Constraint's 'odrl:uid' property is missing or not an IRI." | – | 2 |
| odrl-engine-shacl | "A policy of type Agreement should have at least one permission, prohibition or obligation rule with an assigner and assignee." + "Node :services must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" + "Node <https://openai.com/policies/eu-terms-of-use/> must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | – | 3 |

## tosl/tosl-openai/openai_02_permission01.ttl (valid)

Permission with a refinement on foaf:age, which is a leftOperand of the TOSL profile

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Permission must have at least one IRI action" + "Every Agreement rule must identify assigner and assignee" | – | 3 |
| agentodrl-shacl | "Less than 1 values on :permission01->odrl:assigner" + "Less than 1 values on :permission01->odrl:constraint" + "Less than 1 values on :agreement01->odrl:uid" + "The Constraint's 'odrl:uid' property is missing or not an IRI." | – | 4 |
| odrl-engine-shacl | "A policy of type Agreement should have at least one permission, prohibition or obligation rule with an assigner and assignee." + "Node :services must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" + "Node <https://openai.com/policies/eu-terms-of-use/> must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | – | 3 |

## tosl/tosl-openai/openai_03_prohibition01.ttl (valid)

Prohibition with eight actions, it is split into one rule for each action

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Every Agreement rule must identify assigner and assignee" | – | 2 |
| agentodrl-shacl | "Less than 1 values on :agreement01->odrl:uid" + "Less than 1 values on :prohibition01->odrl:assigner" + "Less than 1 values on :prohibition01->odrl:constraint" | – | 3 |
| odrl-engine-shacl | "A policy of type Agreement should have at least one permission, prohibition or obligation rule with an assigner and assignee." + "Node :services must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" + "Node <https://openai.com/policies/eu-terms-of-use/> must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | – | 3 |

## tosl/tosl-openai/openai_04_permission02.ttl (valid)

Permission with two actions, one of them from TOSL (tosl:allowDownload)

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | "Permissions must have at least one target" | – | 1 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Every Agreement rule must identify assigner and assignee" | – | 2 |
| agentodrl-shacl | "Less than 1 values on :permission02->odrl:assigner" + "Less than 1 values on :permission02->odrl:constraint" + "Less than 1 values on :agreement01->odrl:uid" | – | 3 |
| odrl-engine-shacl | "A policy of type Agreement should have at least one permission, prohibition or obligation rule with an assigner and assignee." + "Node :services must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" + "Node <https://openai.com/policies/eu-terms-of-use/> must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | – | 3 |

## tosl/tosl-openai/openai_05_permission03.ttl (valid)

Permission with only ODRL Core terms and TOSL party and asset types

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Every Agreement rule must identify assigner and assignee" | – | 2 |
| agentodrl-shacl | "Less than 1 values on :permission03->odrl:assigner" + "Less than 1 values on :permission03->odrl:constraint" + "Less than 1 values on :agreement01->odrl:uid" | – | 3 |
| odrl-engine-shacl | "A policy of type Agreement should have at least one permission, prohibition or obligation rule with an assigner and assignee." + "Node :services must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" + "Node <https://openai.com/policies/eu-terms-of-use/> must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | – | 3 |

## tosl/tosl-openai/openai_06_permission04.ttl (valid)

Permission with only ODRL Core terms and TOSL party and asset types

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Every Agreement rule must identify assigner and assignee" | – | 2 |
| agentodrl-shacl | "Less than 1 values on :permission04->odrl:assigner" + "Less than 1 values on :permission04->odrl:constraint" + "Less than 1 values on :agreement01->odrl:uid" | – | 3 |
| odrl-engine-shacl | "A policy of type Agreement should have at least one permission, prohibition or obligation rule with an assigner and assignee." + "Node :services must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" + "Node <https://openai.com/policies/eu-terms-of-use/> must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | – | 3 |

## tosl/tosl-openai/openai_07_liability01.ttl (valid)

Obligation with the TOSL action tosl:consent and the TOSL leftOperand tosl:consentType

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Every Agreement rule must identify assigner and assignee" | – | 2 |
| agentodrl-shacl | "Less than 1 values on :agreement01->odrl:uid" + "The Constraint's 'odrl:uid' property is missing or not an IRI." | – | 2 |
| odrl-engine-shacl | "A policy of type Agreement should have at least one permission, prohibition or obligation rule with an assigner and assignee." + "Node :services must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" + "Node <https://openai.com/policies/eu-terms-of-use/> must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | – | 3 |

## tosl/tosl-openai/openai_08_permission05.ttl (valid)

Permission with a refinement on odrl:payAmount

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Permission must have at least one IRI action" + "Every Agreement rule must identify assigner and assignee" | – | 3 |
| agentodrl-shacl | "Less than 1 values on :permission05->odrl:assigner" + "Less than 1 values on :permission05->odrl:constraint" + "Less than 1 values on :agreement01->odrl:uid" + "The Constraint's 'odrl:uid' property is missing or not an IRI." | – | 4 |
| odrl-engine-shacl | "A policy of type Agreement should have at least one permission, prohibition or obligation rule with an assigner and assignee." + "Node :services must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" + "Node <https://openai.com/policies/eu-terms-of-use/> must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | – | 3 |

## tosl/tosl-openai/openai_09_permission06.ttl (valid)

Permission with a refinement on the TOSL leftOperand tosl:compliance

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Permission must have at least one IRI action" + "Every Agreement rule must identify assigner and assignee" | – | 3 |
| agentodrl-shacl | "Less than 1 values on :permission06->odrl:assigner" + "Less than 1 values on :permission06->odrl:constraint" + "Less than 1 values on :agreement01->odrl:uid" + "The Constraint's 'odrl:uid' property is missing or not an IRI." | – | 4 |
| odrl-engine-shacl | "A policy of type Agreement should have at least one permission, prohibition or obligation rule with an assigner and assignee." + "Node :services must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" + "Node <https://openai.com/policies/eu-terms-of-use/> must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | – | 3 |

## tosl/tosl-openai/openai_10_permission07.ttl (valid)

Permission with a refinement on the TOSL leftOperand tosl:justification

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Permission must have at least one IRI action" + "Every Agreement rule must identify assigner and assignee" | – | 3 |
| agentodrl-shacl | "Less than 1 values on :permission07->odrl:assigner" + "Less than 1 values on :permission07->odrl:constraint" + "Less than 1 values on :agreement01->odrl:uid" + "The Constraint's 'odrl:uid' property is missing or not an IRI." | – | 4 |
| odrl-engine-shacl | "A policy of type Agreement should have at least one permission, prohibition or obligation rule with an assigner and assignee." + "Node :services must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" + "Node <https://openai.com/policies/eu-terms-of-use/> must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | – | 3 |

## tosl/tosl-openai/openai_11_liability02.ttl (valid)

Obligation with the TOSL action tosl:consent and the TOSL leftOperand tosl:consentType

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Every Agreement rule must identify assigner and assignee" | – | 2 |
| agentodrl-shacl | "Less than 1 values on :agreement01->odrl:uid" + "The Constraint's 'odrl:uid' property is missing or not an IRI." | – | 2 |
| odrl-engine-shacl | "A policy of type Agreement should have at least one permission, prohibition or obligation rule with an assigner and assignee." + "Node :services must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" + "Node <https://openai.com/policies/eu-terms-of-use/> must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | – | 3 |

## tosl/tosl-openai/openai_12_permission08.ttl (valid)

Permission with a refinement on odrl:purpose and a duty with the TOSL action tosl:evaluate

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Permission must have at least one IRI action" + "Every Agreement rule must identify assigner and assignee" | – | 3 |
| agentodrl-shacl | "Less than 1 values on :permission08->odrl:assigner" + "Less than 1 values on :permission08->odrl:constraint" + "Less than 1 values on :agreement01->odrl:uid" + "The Constraint's 'odrl:uid' property is missing or not an IRI." | – | 4 |
| odrl-engine-shacl | "A policy of type Agreement should have at least one permission, prohibition or obligation rule with an assigner and assignee." + "Node :services must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" + "Node <https://openai.com/policies/eu-terms-of-use/> must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | – | 3 |

## tosl/tosl-openai/openai_13_permission09.ttl (valid)

Permission with a refinement on the TOSL leftOperand tosl:compliance

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Permission must have at least one IRI action" + "Every Agreement rule must identify assigner and assignee" | – | 3 |
| agentodrl-shacl | "Less than 1 values on :permission09->odrl:assigner" + "Less than 1 values on :permission09->odrl:constraint" + "Less than 1 values on :agreement01->odrl:uid" + "The Constraint's 'odrl:uid' property is missing or not an IRI." | – | 4 |
| odrl-engine-shacl | "A policy of type Agreement should have at least one permission, prohibition or obligation rule with an assigner and assignee." + "Node :services must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" + "Node <https://openai.com/policies/eu-terms-of-use/> must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | – | 3 |

## tosl/tosl-openai/openai_14_permission10.ttl (valid)

Permission with a constraint on odrl:event and duties to inform and compensate

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Every Agreement rule must identify assigner and assignee" | – | 2 |
| agentodrl-shacl | "Less than 1 values on :permission10->odrl:assigner" + "Less than 1 values on :permission10->odrl:constraint" + "Less than 1 values on :agreement01->odrl:uid" + "The Constraint's 'odrl:uid' property is missing or not an IRI." | – | 4 |
| odrl-engine-shacl | "A policy of type Agreement should have at least one permission, prohibition or obligation rule with an assigner and assignee." + "Node :services must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" + "Node <https://openai.com/policies/eu-terms-of-use/> must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | – | 3 |

## tosl/tosl-openai/openai_15_permission11.ttl (valid)

Permission with a constraint on the TOSL leftOperand tosl:compliance

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Every Agreement rule must identify assigner and assignee" | – | 2 |
| agentodrl-shacl | "Less than 1 values on :permission11->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :serviceCredits->odrl:uid" + "Less than 1 values on :agreement01->odrl:uid" | – | 4 |
| odrl-engine-shacl | "A policy of type Agreement should have at least one permission, prohibition or obligation rule with an assigner and assignee." + "Node :services must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" + "Node <https://openai.com/policies/eu-terms-of-use/> must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | – | 3 |

## tosl/tosl-openai/openai_16_permission12.ttl (valid)

Permission with the TOSL action tosl:terminate and a constraint on odrl:elapsedTime

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Every Agreement rule must identify assigner and assignee" | – | 2 |
| agentodrl-shacl | "Less than 1 values on :permission12->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :agreement01->odrl:uid" | – | 3 |
| odrl-engine-shacl | "A policy of type Agreement should have at least one permission, prohibition or obligation rule with an assigner and assignee." + "Node :services must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" + "Node <https://openai.com/policies/eu-terms-of-use/> must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | – | 3 |

## tosl/tosl-openai/openai_17_permission13.ttl (valid)

Permission with the TOSL action tosl:terminate

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Every Agreement rule must identify assigner and assignee" | – | 2 |
| agentodrl-shacl | "Less than 1 values on :permission13->odrl:assigner" + "Less than 1 values on :permission13->odrl:constraint" + "Less than 1 values on :agreement01->odrl:uid" | – | 3 |
| odrl-engine-shacl | "A policy of type Agreement should have at least one permission, prohibition or obligation rule with an assigner and assignee." + "Node :services must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" + "Node <https://openai.com/policies/eu-terms-of-use/> must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | – | 3 |

## tosl/tosl-openai/openai_18_permission14.ttl (valid)

Permission to modify with a constraint on odrl:delayPeriod and a duty to inform

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Every Agreement rule must identify assigner and assignee" | – | 2 |
| agentodrl-shacl | "Less than 1 values on :permission14->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :agreement01->odrl:uid" | – | 3 |
| odrl-engine-shacl | "A policy of type Agreement should have at least one permission, prohibition or obligation rule with an assigner and assignee." + "Node :services must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" + "Node <https://openai.com/policies/eu-terms-of-use/> must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | – | 3 |

## tosl/tosl-openai/openai_19_permission15.ttl (valid)

Permission with the TOSL action tosl:terminate

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Every Agreement rule must identify assigner and assignee" | – | 2 |
| agentodrl-shacl | "Less than 1 values on :permission15->odrl:assigner" + "Less than 1 values on :permission15->odrl:constraint" + "Less than 1 values on :agreement01->odrl:uid" | – | 3 |
| odrl-engine-shacl | "A policy of type Agreement should have at least one permission, prohibition or obligation rule with an assigner and assignee." + "Node :services must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" + "Node <https://openai.com/policies/eu-terms-of-use/> must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | – | 3 |

## tosl/tosl-openai/openai_20_permission16.ttl (valid)

Permission with the TOSL action tosl:terminate and constraints on odrl:elapsedTime and tosl:consumerResidentCountry

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Every Agreement rule must identify assigner and assignee" | – | 2 |
| agentodrl-shacl | "Less than 1 values on :permission16->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "The Constraint must have at least one 'odrl:leftOperand' of type 'odrl:Operand'." + "The Constraint must have at least one 'odrl:operator' of type 'odrl:Operator'." + "The Constraint must have at least one 'odrl:rightOperand' of type 'rdfs:Literal'." + "Less than 1 values on :agreement01->odrl:uid" | – | 6 |
| odrl-engine-shacl | "A policy of type Agreement should have at least one permission, prohibition or obligation rule with an assigner and assignee." + "Node :services must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" + "Node <https://openai.com/policies/eu-terms-of-use/> must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | – | 3 |

## tosl/tosl-openai/openai_21_permission17.ttl (valid)

Permission with the TOSL action tosl:terminate and a constraint on tosl:justification

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Every Agreement rule must identify assigner and assignee" | – | 2 |
| agentodrl-shacl | "Less than 1 values on :permission17->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :agreement01->odrl:uid" | – | 3 |
| odrl-engine-shacl | "A policy of type Agreement should have at least one permission, prohibition or obligation rule with an assigner and assignee." + "Node :services must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" + "Node <https://openai.com/policies/eu-terms-of-use/> must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | – | 3 |

## tosl/tosl-openai/openai_22_permission18.ttl (valid)

Permission with the TOSL action tosl:terminate and a constraint on tosl:justification. The rightOperand :legalRequirement is defined in the policy, which is allowed

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Every Agreement rule must identify assigner and assignee" | – | 2 |
| agentodrl-shacl | "Less than 1 values on :permission18->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :agreement01->odrl:uid" | – | 3 |
| odrl-engine-shacl | "A policy of type Agreement should have at least one permission, prohibition or obligation rule with an assigner and assignee." + "Node :services must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" + "Node <https://openai.com/policies/eu-terms-of-use/> must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | – | 3 |

## tosl/tosl-openai/openai_23_permission19.ttl (valid)

Permission with the TOSL action tosl:terminate and a constraint on tosl:justification. The rightOperand :riskOrHarm is defined in the policy, which is allowed

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Every Agreement rule must identify assigner and assignee" | – | 2 |
| agentodrl-shacl | "Less than 1 values on :permission19->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :agreement01->odrl:uid" | – | 3 |
| odrl-engine-shacl | "A policy of type Agreement should have at least one permission, prohibition or obligation rule with an assigner and assignee." + "Node :services must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" + "Node <https://openai.com/policies/eu-terms-of-use/> must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | – | 3 |

## tosl/tosl-openai/openai_24_permission20.ttl (valid)

Termination clause. The policy declares :hasPaidAccount as odrl:LeftOperand itself; it is not in the TOSL profile. The ODRL Information Model does not forbid a local declaration, so the policy is valid

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Every Agreement rule must identify assigner and assignee" | – | 2 |
| agentodrl-shacl | "Less than 1 values on :permission20->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "The Constraint must have at least one 'odrl:leftOperand' of type 'odrl:Operand'." + "The Constraint must have at least one 'odrl:operator' of type 'odrl:Operator'." + "The Constraint must have at least one 'odrl:rightOperand' of type 'rdfs:Literal'." + "Less than 1 values on :agreement01->odrl:uid" | – | 6 |
| odrl-engine-shacl | "A policy of type Agreement should have at least one permission, prohibition or obligation rule with an assigner and assignee." + "Node :services must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" + "Node <https://openai.com/policies/eu-terms-of-use/> must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | – | 3 |

## tosl/tosl-openai/openai_25_permission21.ttl (valid)

Permission with the TOSL action tosl:remove and a constraint on tosl:justification. The rightOperand :riskOrHarm is defined in the policy, which is allowed

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Every Agreement rule must identify assigner and assignee" | – | 2 |
| agentodrl-shacl | "Less than 1 values on :permission21->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :agreement01->odrl:uid" | – | 3 |
| odrl-engine-shacl | "A policy of type Agreement should have at least one permission, prohibition or obligation rule with an assigner and assignee." + "Node :services must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" + "Node <https://openai.com/policies/eu-terms-of-use/> must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | – | 3 |

## tosl/tosl-openai/openai_26_permission22.ttl (valid)

Permission with the TOSL action tosl:appeal

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Every Agreement rule must identify assigner and assignee" | – | 2 |
| agentodrl-shacl | "Less than 1 values on :permission22->odrl:assigner" + "Less than 1 values on :permission22->odrl:constraint" + "Less than 1 values on :agreement01->odrl:uid" | – | 3 |
| odrl-engine-shacl | "A policy of type Agreement should have at least one permission, prohibition or obligation rule with an assigner and assignee." + "Node :services must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" + "Node <https://openai.com/policies/eu-terms-of-use/> must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | – | 3 |

## tosl/tosl-openai/openai_27_liability03.ttl (valid)

Obligation with the TOSL action tosl:consent and the TOSL leftOperand tosl:consentType

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Every Agreement rule must identify assigner and assignee" | – | 2 |
| agentodrl-shacl | "Less than 1 values on :agreement01->odrl:uid" + "The Constraint's 'odrl:uid' property is missing or not an IRI." | – | 2 |
| odrl-engine-shacl | "A policy of type Agreement should have at least one permission, prohibition or obligation rule with an assigner and assignee." + "Node :services must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" + "Node <https://openai.com/policies/eu-terms-of-use/> must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | – | 3 |

## tosl/tosl-openai/openai_28_liability04.ttl (invalid)

Obligation with the TOSL action tosl:consent and the TOSL leftOperand tosl:consentType. The policy uses tosl:limitationOfLiability, a property of the TOSL profile. The ODRL profile mechanism (Information Model, Section 3.3) does not include new properties on a policy or a rule, so the policy is invalid

Expected errors: "Profile property in a policy or rule"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Policies must be identified by an IRI." | 0 of 1 (missing: Profile property in a policy or rule) | 1 |
| odrlapi | – | 0 of 1 (missing: Profile property in a policy or rule) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Every Agreement rule must identify assigner and assignee" | 0 of 1 (missing: Profile property in a policy or rule) | 2 |
| agentodrl-shacl | "Less than 1 values on :agreement01->odrl:uid" + "The Constraint's 'odrl:uid' property is missing or not an IRI." | 0 of 1 (missing: Profile property in a policy or rule) | 2 |
| odrl-engine-shacl | "A policy of type Agreement should have at least one permission, prohibition or obligation rule with an assigner and assignee." + "Node :services must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" + "Node <https://openai.com/policies/eu-terms-of-use/> must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | 0 of 1 (missing: Profile property in a policy or rule) | 3 |

## tosl/tosl-openai/openai_29_liability05.ttl (invalid)

Obligation with the TOSL action tosl:consent and the TOSL leftOperand tosl:consentType. The policy uses tosl:liability, a property of the TOSL profile. The ODRL profile mechanism (Information Model, Section 3.3) does not include new properties on a policy or a rule, so the policy is invalid

Expected errors: "Profile property in a policy or rule"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Policies must be identified by an IRI." | 0 of 1 (missing: Profile property in a policy or rule) | 1 |
| odrlapi | – | 0 of 1 (missing: Profile property in a policy or rule) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Every Agreement rule must identify assigner and assignee" | 0 of 1 (missing: Profile property in a policy or rule) | 2 |
| agentodrl-shacl | "Less than 1 values on :agreement01->odrl:uid" + "The Constraint's 'odrl:uid' property is missing or not an IRI." | 0 of 1 (missing: Profile property in a policy or rule) | 2 |
| odrl-engine-shacl | "A policy of type Agreement should have at least one permission, prohibition or obligation rule with an assigner and assignee." + "Node :services must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" + "Node <https://openai.com/policies/eu-terms-of-use/> must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | 0 of 1 (missing: Profile property in a policy or rule) | 3 |

## tosl/tosl-openai/openai_30_permission23.ttl (valid)

Permission to inform with a constraint on odrl:deliveryChannel

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Every Agreement rule must identify assigner and assignee" | – | 2 |
| agentodrl-shacl | "Less than 1 values on :permission23->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :disputeResolution->odrl:uid" + "Less than 1 values on :agreement01->odrl:uid" | – | 4 |
| odrl-engine-shacl | "A policy of type Agreement should have at least one permission, prohibition or obligation rule with an assigner and assignee." + "Node :services must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" + "Node <https://openai.com/policies/eu-terms-of-use/> must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | – | 3 |

## tosl/tosl-openai/openai_31_litigation01.ttl (invalid)

Obligation with the TOSL action tosl:consent and the TOSL leftOperand tosl:consentType. The policy uses tosl:onDispute, a property of the TOSL profile. The ODRL profile mechanism (Information Model, Section 3.3) does not include new properties on a policy or a rule, so the policy is invalid

Expected errors: "Profile property in a policy or rule"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Policies must be identified by an IRI." | 0 of 1 (missing: Profile property in a policy or rule) | 1 |
| odrlapi | – | 0 of 1 (missing: Profile property in a policy or rule) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Every Agreement rule must identify assigner and assignee" | 0 of 1 (missing: Profile property in a policy or rule) | 2 |
| agentodrl-shacl | "Less than 1 values on :agreement01->odrl:uid" + "The Constraint's 'odrl:uid' property is missing or not an IRI." | 0 of 1 (missing: Profile property in a policy or rule) | 2 |
| odrl-engine-shacl | "A policy of type Agreement should have at least one permission, prohibition or obligation rule with an assigner and assignee." + "Node :services must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" + "Node <https://openai.com/policies/eu-terms-of-use/> must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | 0 of 1 (missing: Profile property in a policy or rule) | 3 |

## tosl/tosl-openai/openai_32_litigation02.ttl (invalid)

Obligation with the TOSL action tosl:consent and the TOSL leftOperand tosl:consentType. The policy uses tosl:onDispute, a property of the TOSL profile. The ODRL profile mechanism (Information Model, Section 3.3) does not include new properties on a policy or a rule, so the policy is invalid

Expected errors: "Profile property in a policy or rule"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Policies must be identified by an IRI." | 0 of 1 (missing: Profile property in a policy or rule) | 1 |
| odrlapi | – | 0 of 1 (missing: Profile property in a policy or rule) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Every Agreement rule must identify assigner and assignee" | 0 of 1 (missing: Profile property in a policy or rule) | 2 |
| agentodrl-shacl | "Less than 1 values on :agreement01->odrl:uid" + "The Constraint's 'odrl:uid' property is missing or not an IRI." | 0 of 1 (missing: Profile property in a policy or rule) | 2 |
| odrl-engine-shacl | "A policy of type Agreement should have at least one permission, prohibition or obligation rule with an assigner and assignee." + "Node :services must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" + "Node <https://openai.com/policies/eu-terms-of-use/> must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | 0 of 1 (missing: Profile property in a policy or rule) | 3 |

## tosl/tosl-openai/openai_33_permission24.ttl (valid)

Permission with the TOSL action tosl:claim and a constraint on odrl:deliveryChannel

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Every Agreement rule must identify assigner and assignee" | – | 2 |
| agentodrl-shacl | "Less than 1 values on :permission24->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :agreement01->odrl:uid" + "Less than 1 values on :infringIPRight->odrl:uid" | – | 4 |
| odrl-engine-shacl | "A policy of type Agreement should have at least one permission, prohibition or obligation rule with an assigner and assignee." + "Node :services must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" + "Node <https://openai.com/policies/eu-terms-of-use/> must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | – | 3 |

## tosl/tosl-openai/openai_34_prohibition02.ttl (valid)

Prohibition with the TOSL action tosl:assign

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Every Agreement rule must identify assigner and assignee" | – | 2 |
| agentodrl-shacl | "Less than 1 values on :agreement01->odrl:uid" + "Less than 1 values on :prohibition02->odrl:assigner" + "Less than 1 values on :prohibition02->odrl:constraint" | – | 3 |
| odrl-engine-shacl | "A policy of type Agreement should have at least one permission, prohibition or obligation rule with an assigner and assignee." + "Node :services must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" + "Node <https://openai.com/policies/eu-terms-of-use/> must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | – | 3 |

## tosl/tosl-openai/openai_35_permission25.ttl (valid)

Permission with the TOSL action tosl:assign

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Every Agreement rule must identify assigner and assignee" | – | 2 |
| agentodrl-shacl | "Less than 1 values on :permission25->odrl:assigner" + "Less than 1 values on :permission25->odrl:constraint" + "Less than 1 values on :agreement01->odrl:uid" | – | 3 |
| odrl-engine-shacl | "A policy of type Agreement should have at least one permission, prohibition or obligation rule with an assigner and assignee." + "Node :services must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" + "Node <https://openai.com/policies/eu-terms-of-use/> must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | – | 3 |

## tosl/tosl-openai/openai_36_permission26.ttl (valid)

Permission with two targets, it is split into one rule for each target

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | "Agreements must have an assigner and an assignee" + "Agreement must have an assigner and an assignee, either directly or on its rules" | – | 2 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Every Agreement rule must identify assigner and assignee" | – | 2 |
| agentodrl-shacl | "Less than 1 values on :permission26->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :agreement01->odrl:uid" | – | 3 |
| odrl-engine-shacl | "A policy of type Agreement should have at least one permission, prohibition or obligation rule with an assigner and assignee." + "Node :services must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" + "Node <https://openai.com/policies/eu-terms-of-use/> must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | – | 3 |

## tosl/tosl-openai/openai_37_prohibition03.ttl (invalid)

The rightOperand of odrl:spatial is a list of strings ("CU", "IR", ...), not IRIs

Expected errors: "rightOperand of odrl:spatial is not an IRI"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "The rightOperand of odrl:spatial must be an IRI or a list of IRIs." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: rightOperand of odrl:spatial is not an IRI) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Every Agreement rule must identify assigner and assignee" | 0 of 1 (missing: rightOperand of odrl:spatial is not an IRI) | 2 |
| agentodrl-shacl | "Less than 1 values on :agreement01->odrl:uid" + "Less than 1 values on :prohibition03->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "The Constraint must have at least one 'odrl:leftOperand' of type 'odrl:Operand'." + "The Constraint must have at least one 'odrl:operator' of type 'odrl:Operator'." + "The Constraint must have at least one 'odrl:rightOperand' of type 'rdfs:Literal'." | 0 of 1 (missing: rightOperand of odrl:spatial is not an IRI) | 6 |
| odrl-engine-shacl | "A policy of type Agreement should have at least one permission, prohibition or obligation rule with an assigner and assignee." + "Node :services must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" + "Node <https://openai.com/policies/eu-terms-of-use/> must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | 0 of 1 (missing: rightOperand of odrl:spatial is not an IRI) | 3 |

## tosl/tosl-openai/openai_38_liability06.ttl (invalid)

Obligation with the TOSL action tosl:consent and the TOSL leftOperand tosl:consentType. The policy uses tosl:liability, a property of the TOSL profile. The ODRL profile mechanism (Information Model, Section 3.3) does not include new properties on a policy or a rule, so the policy is invalid

Expected errors: "Profile property in a policy or rule"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Policies must be identified by an IRI." | 0 of 1 (missing: Profile property in a policy or rule) | 1 |
| odrlapi | – | 0 of 1 (missing: Profile property in a policy or rule) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Every Agreement rule must identify assigner and assignee" | 0 of 1 (missing: Profile property in a policy or rule) | 2 |
| agentodrl-shacl | "Less than 1 values on :agreement01->odrl:uid" + "The Constraint's 'odrl:uid' property is missing or not an IRI." | 0 of 1 (missing: Profile property in a policy or rule) | 2 |
| odrl-engine-shacl | "A policy of type Agreement should have at least one permission, prohibition or obligation rule with an assigner and assignee." + "Node :services must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" + "Node <https://openai.com/policies/eu-terms-of-use/> must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | 0 of 1 (missing: Profile property in a policy or rule) | 3 |

## tosl/tosl-openai/openai_39_obligation02.ttl (valid)

Obligation to compensate with a constraint on tosl:justification

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Every Agreement rule must identify assigner and assignee" | – | 2 |
| agentodrl-shacl | "Less than 1 values on :agreement01->odrl:uid" + "The Constraint's 'odrl:uid' property is missing or not an IRI." | – | 2 |
| odrl-engine-shacl | "A policy of type Agreement should have at least one permission, prohibition or obligation rule with an assigner and assignee." + "Node :services must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" + "Node <https://openai.com/policies/eu-terms-of-use/> must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | – | 3 |

## tosl/tosl-openai/openai_40_litigation03.ttl (invalid)

Obligation with the TOSL action tosl:consent and the TOSL leftOperand tosl:consentType. The policy uses tosl:onDispute, a property of the TOSL profile. The ODRL profile mechanism (Information Model, Section 3.3) does not include new properties on a policy or a rule, so the policy is invalid

Expected errors: "Profile property in a policy or rule"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Policies must be identified by an IRI." | 0 of 1 (missing: Profile property in a policy or rule) | 1 |
| odrlapi | – | 0 of 1 (missing: Profile property in a policy or rule) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Every Agreement rule must identify assigner and assignee" | 0 of 1 (missing: Profile property in a policy or rule) | 2 |
| agentodrl-shacl | "Less than 1 values on :agreement01->odrl:uid" + "The Constraint's 'odrl:uid' property is missing or not an IRI." | 0 of 1 (missing: Profile property in a policy or rule) | 2 |
| odrl-engine-shacl | "A policy of type Agreement should have at least one permission, prohibition or obligation rule with an assigner and assignee." + "Node :services must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" + "Node <https://openai.com/policies/eu-terms-of-use/> must conform to one or more shapes in [ sh:node pe:odrlMaterialisedPolicy ] , [ sh:node pe:odrlInheritedPolicy ]" | 0 of 1 (missing: Profile property in a policy or rule) | 3 |

