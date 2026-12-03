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

## odrl-dpv/data-data-source.ttl (valid)

Permission with a constraint on dpv-odrl:DataSource

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | – | – | 0 |
| agentodrl-shacl | "Less than 1 values on ex:policy-datasource->dc1:description" + "Less than 1 values on ex:policy-datasource->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | – | 5 |

## odrl-dpv/data-data.ttl (valid)

Permission with the DPV action dpv-odrl:Use, the target is typed with a term of the profile

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | – | – | 0 |
| agentodrl-shacl | "Less than 1 values on ex:policy-data->dc1:description" + "Less than 1 values on ex:policy-data->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | – | 5 |

## odrl-dpv/data-gender.ttl (valid)

Permission whose assignee is a PartyCollection with a refinement on dpv-odrl:Gender

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | – | – | 0 |
| agentodrl-shacl | "Less than 1 values on ex:policy-gender->dc1:description" + "Less than 1 values on ex:policy-gender->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | – | 5 |

## odrl-dpv/data-nationality.ttl (valid)

Permission whose assignee is a PartyCollection with a refinement on dpv-odrl:Nationality

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | – | – | 0 |
| agentodrl-shacl | "Less than 1 values on ex:policy-nationality->dc1:description" + "Less than 1 values on ex:policy-nationality->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | – | 5 |

## odrl-dpv/data-personal-data.ttl (valid)

Permission whose target is an AssetCollection with a refinement on dpv-odrl:PersonalData, and a constraint on dpv-odrl:Purpose

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | – | – | 0 |
| agentodrl-shacl | "Less than 1 values on ex:policy-personaldata->dc1:description" + "Less than 1 values on ex:policy-personaldata->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | – | 5 |

## odrl-dpv/entities-actor.ttl (valid)

Permission whose assignee is a PartyCollection with a refinement on dpv-odrl:Actor, and a constraint on dpv-odrl:HumanInvolvement

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | – | – | 0 |
| agentodrl-shacl | "Less than 1 values on ex:policy-actor->dc1:description" + "Less than 1 values on ex:policy-actor->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | – | 5 |

## odrl-dpv/entities-agent.ttl (valid)

Permission whose assignee is a PartyCollection with a refinement on dpv-odrl:Agent

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | – | – | 0 |
| agentodrl-shacl | "Less than 1 values on ex:policy-agent->dc1:description" + "Less than 1 values on ex:policy-agent->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | – | 5 |

## odrl-dpv/entities-entity.ttl (valid)

Permission with a constraint on dpv-odrl:Purpose

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | – | – | 0 |
| agentodrl-shacl | "Less than 1 values on ex:policy-entity->dc1:description" + "Less than 1 values on ex:policy-entity->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | – | 5 |

## odrl-dpv/entities-human-subject.ttl (valid)

Permission whose assignee is a PartyCollection with a refinement on dpv-odrl:HumanSubject

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | – | – | 0 |
| agentodrl-shacl | "Less than 1 values on ex:policy-humansubject->dc1:description" + "Less than 1 values on ex:policy-humansubject->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | – | 5 |

## odrl-dpv/entities-legal-entity.ttl (valid)

Permission whose assignee is a PartyCollection with a refinement on dpv-odrl:LegalEntity

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | – | – | 0 |
| agentodrl-shacl | "Less than 1 values on ex:policy-legalentity->dc1:description" + "Less than 1 values on ex:policy-legalentity->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | – | 5 |

## odrl-dpv/entities-organisation.ttl (valid)

Permission whose assignee is a PartyCollection with a refinement on dpv-odrl:Organisation

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | – | – | 0 |
| agentodrl-shacl | "Less than 1 values on ex:policy-organisation->dc1:description" + "Less than 1 values on ex:policy-organisation->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | – | 5 |

## odrl-dpv/entities-party-collection.ttl (valid)

Permission whose assignee is a PartyCollection with a refinement on dpv-odrl:Entity, and a constraint on dpv-odrl:Purpose

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | – | – | 0 |
| agentodrl-shacl | "Less than 1 values on ex:policy-partycollection->dc1:description" + "Less than 1 values on ex:policy-partycollection->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | – | 5 |

## odrl-dpv/entities-recipient.ttl (valid)

Permission with the DPV action dpv-odrl:Transfer and a constraint on dpv-odrl:Recipient

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | – | – | 0 |
| agentodrl-shacl | "Less than 1 values on ex:policy-recipient->dc1:description" + "Less than 1 values on ex:policy-recipient->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | – | 5 |

## odrl-dpv/legal-gdpr-consent.ttl (valid)

Permission with constraints on dpv-odrl:Law and dpv-odrl:LegalBasis

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | – | – | 0 |
| agentodrl-shacl | "Less than 1 values on ex:policy-legal->dc1:description" + "Less than 1 values on ex:policy-legal->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | – | 5 |

## odrl-dpv/location-location.ttl (valid)

Permission with a constraint on dpv-odrl:Location

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | – | – | 0 |
| agentodrl-shacl | "Less than 1 values on ex:policy-location->dc1:description" + "Less than 1 values on ex:policy-location->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | – | 5 |

## odrl-dpv/processing-action-refinement.ttl (valid)

Permission with the DPV action dpv-odrl:Use refined on dpv-odrl:Location

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | – | – | 0 |
| agentodrl-shacl | "Less than 1 values on ex:policy-actionrefinement->dc1:description" + "Less than 1 values on ex:policy-actionrefinement->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | – | 5 |

## odrl-dpv/processing-processing.ttl (valid)

Permission with the DPV action dpv-odrl:Anonymise

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | – | – | 0 |
| agentodrl-shacl | "Less than 1 values on ex:policy-processing->dc1:description" + "Less than 1 values on ex:policy-processing->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | – | 5 |

## odrl-dpv/purpose-purpose.ttl (valid)

Permission with a constraint on dpv-odrl:Purpose

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | – | – | 0 |
| agentodrl-shacl | "Less than 1 values on ex:policy-purpose->dc1:description" + "Less than 1 values on ex:policy-purpose->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | – | 5 |

## odrl-dpv/rights-justifications-rights-justifications.ttl (valid)

Agreement with an obligation to delete (dpv-odrl:Delete) and constraints on dpv-odrl:Right and dpv-odrl:Justification

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | – | – | 0 |
| agentodrl-shacl | – | – | 0 |

## odrl-dpv/risk-risk.ttl (valid)

Prohibition with a constraint on dpv-odrl:Risk

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | – | – | 0 |
| agentodrl-shacl | "Less than 1 values on ex:policy-risk->dc1:description" + "Less than 1 values on ex:policy-risk->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | – | 5 |

## odrl-dpv/risk-severity.ttl (valid)

Prohibition with a constraint on dpv-odrl:Severity

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | – | – | 0 |
| agentodrl-shacl | "Less than 1 values on ex:policy-severity->dc1:description" + "Less than 1 values on ex:policy-severity->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | – | 5 |

## odrl-dpv/sector-sector.ttl (valid)

Permission with a constraint on dpv-odrl:Sector

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | – | – | 0 |
| agentodrl-shacl | "Less than 1 values on ex:policy-sector->dc1:description" + "Less than 1 values on ex:policy-sector->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | – | 5 |

## odrl-dpv/status-status.ttl (valid)

Permission with a constraint on dpv-odrl:Status

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | – | – | 0 |
| agentodrl-shacl | "Less than 1 values on ex:policy-status->dc1:description" + "Less than 1 values on ex:policy-status->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | – | 5 |

## odrl-dpv/tech-tech-constraint.ttl (valid)

Permission with a constraint on dpv-odrl:Technology

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | – | – | 0 |
| agentodrl-shacl | "Less than 1 values on ex:policy-techconstraint->dc1:description" + "Less than 1 values on ex:policy-techconstraint->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | – | 5 |

## odrl-dpv/tech-tech.ttl (valid)

Permission with the DPV action dpv-odrl:Use, the target is typed with a term of the profile

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | – | – | 0 |
| agentodrl-shacl | "Less than 1 values on ex:policy-tech->dc1:description" + "Less than 1 values on ex:policy-tech->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | – | 5 |

## odrl-dpv/temporal-duration.ttl (valid)

Permission with a constraint on dpv-odrl:Duration

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | – | – | 0 |
| agentodrl-shacl | "Less than 1 values on ex:policy-duration->dc1:description" + "Less than 1 values on ex:policy-duration->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | – | 5 |

## odrl-dpv/temporal-frequency.ttl (valid)

Permission with a constraint on dpv-odrl:Frequency

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | – | – | 0 |
| agentodrl-shacl | "Less than 1 values on ex:policy-frequency->dc1:description" + "Less than 1 values on ex:policy-frequency->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | – | 5 |

## odrl-dpv/tom-tom.ttl (valid)

Permission with a constraint on dpv-odrl:TechnicalOrganisationalMeasure

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | – | – | 0 |
| agentodrl-shacl | "Less than 1 values on ex:policy-tom->dc1:description" + "Less than 1 values on ex:policy-tom->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | – | 5 |

## odrl-evaluator-test-suite/policy-1.ttl (invalid)

Empty permission without action and target

Expected errors: "Rule without action", "Permission without target"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "A Permission must have one odrl:target." + "A Rule must have one action." | 2 of 2 | 0 |
| odrlapi | "Permissions must have at least one target" | 1 of 2 (missing: Rule without action) | 0 |
| odrl-multi-agent-shacl | "Permission must have at least one IRI action" + "Permission must have at least one IRI target" | 2 of 2 | 0 |
| agentodrl-shacl | "Less than 1 values on <urn:uuid:72e248bf-5f4f-472f-af76-8beca297415c>->odrl:action" + "Less than 1 values on <urn:uuid:72e248bf-5f4f-472f-af76-8beca297415c>->odrl:assigner" + "Less than 1 values on <urn:uuid:72e248bf-5f4f-472f-af76-8beca297415c>->odrl:assignee" + "Less than 1 values on <urn:uuid:72e248bf-5f4f-472f-af76-8beca297415c>->odrl:target" + "Less than 1 values on <urn:uuid:72e248bf-5f4f-472f-af76-8beca297415c>->odrl:constraint" + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <urn:uuid:4cbd8f38-348b-4b09-8e1a-04b47c97ad78>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." | 2 of 2 | 7 |

## odrl-evaluator-test-suite/policy-2.ttl (invalid)

Empty prohibition without action and target

Expected errors: "Rule without action", "Prohibition without target"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "A Prohibition must have one odrl:target." + "A Rule must have one action." | 2 of 2 | 0 |
| odrlapi | – | 0 of 2 (missing: Rule without action, Prohibition without target) | 0 |
| odrl-multi-agent-shacl | "Prohibition must have at least one IRI action" + "Prohibition must have at least one IRI target" | 2 of 2 | 0 |
| agentodrl-shacl | "Less than 1 values on <urn:uuid:f3bdc260-5194-4a8a-a99e-91f9b3b710ee>->odrl:action" + "Less than 1 values on <urn:uuid:f3bdc260-5194-4a8a-a99e-91f9b3b710ee>->odrl:assigner" + "Less than 1 values on <urn:uuid:f3bdc260-5194-4a8a-a99e-91f9b3b710ee>->odrl:assignee" + "Less than 1 values on <urn:uuid:f3bdc260-5194-4a8a-a99e-91f9b3b710ee>->odrl:target" + "Less than 1 values on <urn:uuid:f3bdc260-5194-4a8a-a99e-91f9b3b710ee>->odrl:constraint" + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <urn:uuid:fe737228-8ead-4771-af2c-d6c9de1bdc05>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." | 2 of 2 | 7 |

## odrl-evaluator-test-suite/policy-3.ttl (invalid)

Permission without target

Expected errors: "Permission without target"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "A Permission must have one odrl:target." | 1 of 1 | 0 |
| odrlapi | "Permissions must have at least one target" | 1 of 1 | 0 |
| odrl-multi-agent-shacl | "Permission must have at least one IRI target" | 1 of 1 | 0 |
| agentodrl-shacl | "Less than 1 values on <urn:uuid:a40b1d34-02ae-4af6-b31f-2296443a726b>->odrl:assigner" + "Less than 1 values on <urn:uuid:a40b1d34-02ae-4af6-b31f-2296443a726b>->odrl:assignee" + "Less than 1 values on <urn:uuid:a40b1d34-02ae-4af6-b31f-2296443a726b>->odrl:target" + "Less than 1 values on <urn:uuid:a40b1d34-02ae-4af6-b31f-2296443a726b>->odrl:constraint" + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <urn:uuid:a2ada399-48a3-4860-b44d-fa35516fdac2>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." | 1 of 1 | 7 |

## odrl-evaluator-test-suite/policy-4.ttl (invalid)

Prohibition without target

Expected errors: "Prohibition without target"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "A Prohibition must have one odrl:target." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Prohibition without target) | 0 |
| odrl-multi-agent-shacl | "Prohibition must have at least one IRI target" | 1 of 1 | 0 |
| agentodrl-shacl | "Less than 1 values on <urn:uuid:bdc2727b-d28d-4d8b-a9df-bff9546242fe>->odrl:assigner" + "Less than 1 values on <urn:uuid:bdc2727b-d28d-4d8b-a9df-bff9546242fe>->odrl:assignee" + "Less than 1 values on <urn:uuid:bdc2727b-d28d-4d8b-a9df-bff9546242fe>->odrl:target" + "Less than 1 values on <urn:uuid:bdc2727b-d28d-4d8b-a9df-bff9546242fe>->odrl:constraint" + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <urn:uuid:b0d32e25-f642-4afa-9098-0e23750f7ad6>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." | 1 of 1 | 7 |

## odrl-evaluator-test-suite/policy-5.ttl (invalid)

Permission without target

Expected errors: "Permission without target"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "A Permission must have one odrl:target." | 1 of 1 | 0 |
| odrlapi | "Permissions must have at least one target" | 1 of 1 | 0 |
| odrl-multi-agent-shacl | "Permission must have at least one IRI target" | 1 of 1 | 0 |
| agentodrl-shacl | "Less than 1 values on <urn:uuid:cb04c08b-e956-4f74-b89a-f87b6f658a90>->odrl:assigner" + "Less than 1 values on <urn:uuid:cb04c08b-e956-4f74-b89a-f87b6f658a90>->odrl:target" + "Less than 1 values on <urn:uuid:cb04c08b-e956-4f74-b89a-f87b6f658a90>->odrl:constraint" + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <urn:uuid:715d33b9-5222-4a73-a2ad-9899066b4fd7>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." | 1 of 1 | 6 |

## odrl-evaluator-test-suite/policy-6.ttl (invalid)

Prohibition without target

Expected errors: "Prohibition without target"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "A Prohibition must have one odrl:target." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Prohibition without target) | 0 |
| odrl-multi-agent-shacl | "Prohibition must have at least one IRI target" | 1 of 1 | 0 |
| agentodrl-shacl | "Less than 1 values on <urn:uuid:9477c997-adc1-4d64-a12c-fa9e0f6b80f0>->odrl:assigner" + "Less than 1 values on <urn:uuid:9477c997-adc1-4d64-a12c-fa9e0f6b80f0>->odrl:target" + "Less than 1 values on <urn:uuid:9477c997-adc1-4d64-a12c-fa9e0f6b80f0>->odrl:constraint" + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <urn:uuid:e4b538e6-2613-4de4-8930-48fee524aa40>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." | 1 of 1 | 6 |

## odrl-evaluator-test-suite/policy-7.ttl (invalid)

Permission without target

Expected errors: "Permission without target"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "A Permission must have one odrl:target." | 1 of 1 | 0 |
| odrlapi | "Permissions must have at least one target" | 1 of 1 | 0 |
| odrl-multi-agent-shacl | "Permission must have at least one IRI target" | 1 of 1 | 0 |
| agentodrl-shacl | "Less than 1 values on <urn:uuid:8d6927a2-6c5b-4df7-9aa8-4cba7387db61>->odrl:assigner" + "Less than 1 values on <urn:uuid:8d6927a2-6c5b-4df7-9aa8-4cba7387db61>->odrl:target" + "Less than 1 values on <urn:uuid:8d6927a2-6c5b-4df7-9aa8-4cba7387db61>->odrl:constraint" + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <urn:uuid:d30381e3-2c24-4197-a5b4-1e9767575141>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." | 1 of 1 | 6 |

## odrl-evaluator-test-suite/policy-8.ttl (valid)

Valid permission with action and asset

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | – | – | 0 |
| agentodrl-shacl | "Less than 1 values on <urn:uuid:69d57d36-74e5-443c-bae5-30159b0cbd3e>->odrl:assigner" + "Less than 1 values on <urn:uuid:69d57d36-74e5-443c-bae5-30159b0cbd3e>->odrl:constraint" + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <urn:uuid:f42a700b-3314-4cf0-8b8d-1581f203cfa1>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." | – | 6 |

## odrl-evaluator-test-suite/policy-9.ttl (valid)

Valid constraint with correct datetime operator and right operand

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | – | – | 0 |
| agentodrl-shacl | "Less than 1 values on <urn:uuid:6ed7ed9d-b9be-4756-9b44-1d2372ae943c>->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <urn:uuid:aa146278-f812-4957-9e25-318a83998cc4>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." | – | 6 |

## odrl-evaluator-test-suite/policy-10.ttl (valid)

Valid constraint with correct datetime operator and right operand

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | – | – | 0 |
| agentodrl-shacl | "Less than 1 values on <urn:uuid:512ad75a-22da-4142-ba42-0a39a217ba29>->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <urn:uuid:16aa64e3-1495-486d-a5ad-81211961e915>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." | – | 6 |

## odrl-evaluator-test-suite/policy-11.ttl (valid)

Valid constraint with correct datetime operator and right operand

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | – | – | 0 |
| agentodrl-shacl | "Less than 1 values on <urn:uuid:d6ab4a38-68fb-418e-8af5-e77649a2187a>->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <urn:uuid:32127a3f-5296-4cc6-b9d6-ef6c647a721d>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." | – | 6 |

## odrl-evaluator-test-suite/policy-12.ttl (valid)

Valid constraint with correct datetime operator and right operand

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | – | – | 0 |
| agentodrl-shacl | "Less than 1 values on <urn:uuid:b3222ad2-60b5-4aef-b928-fdef873717cd>->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <urn:uuid:55214ab0-2e30-46c4-be13-c63997fa4272>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." | – | 6 |

## odrl-evaluator-test-suite/policy-13.ttl (valid)

Valid constraint with correct datetime operator and right operand

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | – | – | 0 |
| agentodrl-shacl | "Less than 1 values on <urn:uuid:641a79e0-0633-46c5-afe8-616e36701404>->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <urn:uuid:9fcff55b-33bd-4c8f-bcd7-9e206e4dbbbe>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." | – | 6 |

## odrl-evaluator-test-suite/policy-14.ttl (valid)

Valid constraint with correct datetime operator and right operand

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | – | – | 0 |
| agentodrl-shacl | "Less than 1 values on <urn:uuid:8e8bdcbd-3b76-485a-a279-fb3df060aa06>->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <urn:uuid:dfd89db7-7a03-4457-80ae-2f4b92c8e1ad>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." | – | 6 |

## odrl-evaluator-test-suite/policy-15.ttl (invalid)

The operands of the logical constraint are not an RDF list

Expected errors: "Logical constraint operands are not a list"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "A LogicalConstraint must contain one of odrl:and, odrl:or, odrl:xone, or odrl:andSequence." + "Value does not have shape <http://example.com/RdfListNodeShape>" | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Logical constraint operands are not a list) | 0 |
| odrl-multi-agent-shacl | "LogicalConstraint needs an and/or/xone/andSequence operand list" | 1 of 1 | 0 |
| agentodrl-shacl | "Less than 1 values on <urn:uuid:0a12c9d5-8f0d-40bd-88f2-baa456117a22>->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "The Constraint must have at least one 'odrl:leftOperand' of type 'odrl:Operand'." + "The Constraint must have at least one 'odrl:operator' of type 'odrl:Operator'." + "The Constraint must have at least one 'odrl:rightOperand' of type 'rdfs:Literal'." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <urn:uuid:3d48cff7-9266-4c6c-9069-418e8d8775da>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." | 0 of 1 (missing: Logical constraint operands are not a list) | 9 |

## odrl-evaluator-test-suite/policy-16.ttl (valid)

The assignee is a PartyCollection with an IRI as source

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | – | – | 0 |
| agentodrl-shacl | "Less than 1 values on <urn:uuid:b2b7acd4-496c-4f47-ae2d-50e2a5e3be08>->odrl:assigner" + "Less than 1 values on <urn:uuid:b2b7acd4-496c-4f47-ae2d-50e2a5e3be08>->odrl:constraint" + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <urn:uuid:7c0f8805-384b-4306-9736-382dfe89c0cd>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." | – | 6 |

## odrl-evaluator-test-suite/policy-17.ttl (valid)

The target is an AssetCollection with an IRI as source

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | – | – | 0 |
| agentodrl-shacl | "Less than 1 values on <urn:uuid:f4cb5007-e834-4a9c-a62a-091891350c04>->odrl:assigner" + "Less than 1 values on <urn:uuid:f4cb5007-e834-4a9c-a62a-091891350c04>->odrl:constraint" + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <urn:uuid:e30bcd34-0d5c-43d1-b229-bf68afcae5ae>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." | – | 6 |

## odrl-evaluator-test-suite/policy-18.ttl (valid)

The assignee is a PartyCollection and the target is an AssetCollection, both with an IRI as source

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | – | – | 0 |
| agentodrl-shacl | "Less than 1 values on <urn:uuid:f5d8113b-dd1b-44bd-b95d-76198f346609>->odrl:assigner" + "Less than 1 values on <urn:uuid:f5d8113b-dd1b-44bd-b95d-76198f346609>->odrl:constraint" + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <urn:uuid:2dd7d09e-aff1-49bf-bdc5-d50f2a3b5013>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." | – | 6 |

## odrl-evaluator-test-suite/policy-19.ttl (valid)

Permission with a duty to compensate

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | – | – | 0 |
| agentodrl-shacl | "Less than 1 values on <urn:uuid:f21be2f2-5efd-46ca-ac4c-0b37d9b9a526>->odrl:assigner" + "Less than 1 values on <urn:uuid:f21be2f2-5efd-46ca-ac4c-0b37d9b9a526>->odrl:constraint" + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <urn:uuid:5aa7f98c-65e0-4ff2-9846-40203203a58a>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." | – | 6 |

## odrl-evaluator-test-suite/policy-20.ttl (invalid)

The operands of the nested odrl:or and odrl:and are not RDF lists

Expected errors: "Logical constraint operands are not a list"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "A LogicalConstraint must contain one of odrl:and, odrl:or, odrl:xone, or odrl:andSequence." + "Value does not have shape <http://example.com/RdfListNodeShape>" | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Logical constraint operands are not a list) | 0 |
| odrl-multi-agent-shacl | "LogicalConstraint needs an and/or/xone/andSequence operand list" | 1 of 1 | 0 |
| agentodrl-shacl | "Less than 1 values on <urn:uuid:f5d5f6d7-ef4b-43bc-9838-b79aef793883>->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "The Constraint must have at least one 'odrl:leftOperand' of type 'odrl:Operand'." + "The Constraint must have at least one 'odrl:operator' of type 'odrl:Operator'." + "The Constraint must have at least one 'odrl:rightOperand' of type 'rdfs:Literal'." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <urn:uuid:29b08c0a-97ea-41b1-b8e9-88400b1230cf>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." | 0 of 1 (missing: Logical constraint operands are not a list) | 9 |

## odrl-evaluator-test-suite/policy-21.ttl (invalid)

The operands of the logical constraint are not an RDF list

Expected errors: "Logical constraint operands are not a list"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "A LogicalConstraint must contain one of odrl:and, odrl:or, odrl:xone, or odrl:andSequence." + "Value does not have shape <http://example.com/RdfListNodeShape>" | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Logical constraint operands are not a list) | 0 |
| odrl-multi-agent-shacl | "LogicalConstraint needs an and/or/xone/andSequence operand list" | 1 of 1 | 0 |
| agentodrl-shacl | "Less than 1 values on <urn:uuid:38578227-70b7-4649-980d-661a57e91b72>->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "The Constraint must have at least one 'odrl:leftOperand' of type 'odrl:Operand'." + "The Constraint must have at least one 'odrl:operator' of type 'odrl:Operator'." + "The Constraint must have at least one 'odrl:rightOperand' of type 'rdfs:Literal'." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <urn:uuid:cc4995de-9c5e-4e12-9039-698506f6ab1c>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." | 0 of 1 (missing: Logical constraint operands are not a list) | 9 |

## odrl-evaluator-test-suite/policy-22.ttl (valid)

The rightOperand of odrl:dateTime can be an xsd:date

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | – | – | 0 |
| agentodrl-shacl | "Less than 1 values on <urn:uuid:a6a16de7-7975-45f9-a15d-5e1f474de7b7>->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <urn:uuid:7e7a4e8a-e389-41ac-94fc-78e266cec31b>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." | – | 6 |

## odrl-evaluator-test-suite/policy-23.ttl (valid)

odrl:purpose with eq and an IRI as rightOperand

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | – | – | 0 |
| agentodrl-shacl | "Less than 1 values on <urn:uuid:1c63f3af-7c09-4748-9002-1868f6816b16>->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <urn:uuid:18a5175e-33e4-4f66-895d-97bcbd4e427b>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." | – | 6 |

## odrl-evaluator-test-suite/policy-24.ttl (invalid)

isAnyOf with two odrl:rightOperand values instead of one list

Expected errors: "Several rightOperands instead of a list"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "A Constraint must declare exactly one odrl:rightOperand, given as a literal, an IRI, an odrl:RightOperand instance, or a list of these." | 1 of 1 | 0 |
| odrlapi | "Constraints must have exactly one leftoperand, operator and rightoperand (or rightoperandreference) and rightoperandrefrence must be a uri" | 1 of 1 | 0 |
| odrl-multi-agent-shacl | "Constraint needs exactly one rightOperand or rightOperandReference" | 1 of 1 | 0 |
| agentodrl-shacl | "Less than 1 values on <urn:uuid:79b34c79-b550-4ccf-9331-ef83c27f390f>->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <urn:uuid:b791d8a7-8e49-4428-be77-d4bb5aeffc20>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." | 0 of 1 (missing: Several rightOperands instead of a list) | 6 |

## odrl-evaluator-test-suite/policy-25.ttl (valid)

odrl:purpose with isA and an IRI as rightOperand

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | – | – | 0 |
| agentodrl-shacl | "Less than 1 values on <urn:uuid:f0ce2b23-d35c-483c-909a-17c986db5e68>->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <urn:uuid:6a1153c1-aca7-496a-aba1-0b2561d4555e>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." | – | 6 |

## odrl-evaluator-test-suite/policy-26.ttl (invalid)

isNoneOf with two odrl:rightOperand values instead of one list

Expected errors: "Several rightOperands instead of a list"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "A Constraint must declare exactly one odrl:rightOperand, given as a literal, an IRI, an odrl:RightOperand instance, or a list of these." | 1 of 1 | 0 |
| odrlapi | "Constraints must have exactly one leftoperand, operator and rightoperand (or rightoperandreference) and rightoperandrefrence must be a uri" | 1 of 1 | 0 |
| odrl-multi-agent-shacl | "Constraint needs exactly one rightOperand or rightOperandReference" | 1 of 1 | 0 |
| agentodrl-shacl | "Less than 1 values on <urn:uuid:8b64ba6c-015b-41cf-9f06-2f942edcf1db>->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <urn:uuid:5ee1a7dd-ccba-49a4-92e8-6cc375509efd>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." | 0 of 1 (missing: Several rightOperands instead of a list) | 6 |

## odrl-evaluator-test-suite/policy-27.ttl (valid)

odrl:deliveryChannel with eq and an IRI as rightOperand

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | – | – | 0 |
| agentodrl-shacl | "Less than 1 values on <urn:uuid:e51a43e4-616f-4f32-906b-2359955228e5>->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <urn:uuid:0bfcef9d-c0a0-4834-945d-99058b763e5b>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." | – | 6 |

## odrl-evaluator-test-suite/policy-28.ttl (valid)

A rule with two actions is split into two rules, one for each action

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "Less than 1 values on <urn:uuid:5422211b-0456-4fb7-8ab9-deff4dceaaea>->odrl:assigner" + "Less than 1 values on <urn:uuid:5422211b-0456-4fb7-8ab9-deff4dceaaea>->odrl:constraint" + "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <urn:uuid:9c78fffb-81dc-45d0-a6ed-fa016cf480f5>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." | – | 7 |

## odrl-evaluator-test-suite/policy-29.ttl (valid)

Compact policy: the action is at policy level and it is copied to the rule

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Permission must have at least one IRI action" + "Policy must have exactly one IRI uid" | – | 2 |
| agentodrl-shacl | "Less than 1 values on <urn:uuid:dccfa253-1a01-4ed6-926f-1f2f75d4df9d>->odrl:action" + "Less than 1 values on <urn:uuid:dccfa253-1a01-4ed6-926f-1f2f75d4df9d>->odrl:assigner" + "Less than 1 values on <urn:uuid:dccfa253-1a01-4ed6-926f-1f2f75d4df9d>->odrl:constraint" + "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <urn:uuid:e2dac584-cdb6-4160-a1c1-6ef368d19f8d>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." | – | 8 |

## odrl-validator-test-suite/core/R02-invalid-policy-without-rules.ttl (invalid)

The policy has no permission, prohibition or obligation

Expected errors: "Policy without rules"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Policies must have at least one permission, obligation or prohibition." | 1 of 1 | 0 |
| odrlapi | "Policies must have at least one permission, obligation or prohibition." | 1 of 1 | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Policy must contain at least one rule" | 1 of 1 | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | 1 of 1 | 6 |

## odrl-validator-test-suite/core/R108-invalid-permission-typed-as-duty.ttl (invalid)

The permission is typed as odrl:Duty, not as odrl:Permission

Expected errors: "Permission is not typed as Permission"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "A permission must be an odrl:Permission, not a Prohibition or Duty." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Permission is not typed as Permission) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Permission is not typed as Permission) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." + "Less than 1 values on :alice->odrl:uid" + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: Permission is not typed as Permission) | 9 |

## odrl-validator-test-suite/core/R109-invalid-obligation-typed-as-permission.ttl (invalid)

The obligation is typed as odrl:Permission, not as odrl:Duty

Expected errors: "Obligation is not typed as Duty"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "An obligation must be an odrl:Duty, not a Permission or Prohibition." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Obligation is not typed as Duty) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Obligation is not typed as Duty) | 1 |
| agentodrl-shacl | "Less than 1 values on :obl1->odrl:assigner" + "Less than 1 values on :obl1->odrl:constraint" + "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." + "Less than 1 values on :alice->odrl:uid" + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: Obligation is not typed as Duty) | 11 |

## odrl-validator-test-suite/core/R11-invalid-rules-without-action-and-target.ttl (invalid)

A permission and a prohibition without action and without target

Expected errors: "Rule without action", "Permission without target", "Prohibition without target"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "A Permission must have one odrl:target." + "A Rule must have one action." + "A Prohibition must have one odrl:target." | 3 of 3 | 0 |
| odrlapi | "Permissions must have at least one target" | 1 of 3 (missing: Rule without action, Prohibition without target) | 0 |
| odrl-multi-agent-shacl | "Permission must have at least one IRI action" + "Permission must have at least one IRI target" + "Policy must have exactly one IRI uid" + "Prohibition must have at least one IRI action" + "Prohibition must have at least one IRI target" | 3 of 3 | 1 |
| agentodrl-shacl | "Less than 1 values on :perm1->odrl:action" + "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:assignee" + "Less than 1 values on :perm1->odrl:target" + "Less than 1 values on :perm1->odrl:constraint" + "Less than 1 values on :proh1->odrl:action" + "Less than 1 values on :proh1->odrl:assigner" + "Less than 1 values on :proh1->odrl:assignee" + "Less than 1 values on :proh1->odrl:target" + "Less than 1 values on :proh1->odrl:constraint" + "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." | 2 of 3 (missing: Prohibition without target) | 12 |

## odrl-validator-test-suite/core/R11-valid-rules-with-action-and-target.ttl (valid)

A permission and a prohibition, each one with one action and one target

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:assignee" + "Less than 1 values on :perm1->odrl:constraint" + "Less than 1 values on :proh1->odrl:assigner" + "Less than 1 values on :proh1->odrl:assignee" + "Less than 1 values on :proh1->odrl:constraint" + "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :file2->odrl:uid" + "Less than 1 values on :file1->odrl:uid" | – | 14 |

## odrl-validator-test-suite/core/R110-invalid-prohibition-typed-as-duty.ttl (invalid)

The prohibition is typed as odrl:Duty, not as odrl:Prohibition

Expected errors: "Prohibition is not typed as Prohibition"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "A prohibition must be an odrl:Prohibition, not a Permission or Duty." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Prohibition is not typed as Prohibition) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Prohibition is not typed as Prohibition) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." + "Less than 1 values on :alice->odrl:uid" + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: Prohibition is not typed as Prohibition) | 9 |

## odrl-validator-test-suite/core/R16-valid-untyped-asset-and-party.ttl (valid)

The target and the assignee are not typed as odrl:Asset and odrl:Party. This only gives warnings, so the policy is valid

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:constraint" + "Less than 1 values on :proh1->odrl:assigner" + "Less than 1 values on :proh1->odrl:constraint" + "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." | – | 10 |

## odrl-validator-test-suite/constraints/R45-invalid-absoluteposition-with-ispartof.ttl (invalid)

odrl:absolutePosition only allows eq, gt, gteq, lt, lteq and neq, and here it is odrl:isPartOf

Expected errors: "Operator not allowed for odrl:absolutePosition"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "odrl:absolutePosition is only compatible with comparison operators odrl:eq, odrl:gt, odrl:gteq, odrl:lt, odrl:lteq or odrl:neq." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Operator not allowed for odrl:absolutePosition) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Operator not allowed for odrl:absolutePosition) | 1 |
| agentodrl-shacl | "Less than 1 values on :perm1->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :alice->odrl:uid" + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: Operator not allowed for odrl:absolutePosition) | 10 |

## odrl-validator-test-suite/constraints/R46-invalid-absolutespatialposition-with-haspart.ttl (invalid)

odrl:absoluteSpatialPosition only allows comparison operators, and here it is odrl:hasPart

Expected errors: "Operator not allowed for odrl:absoluteSpatialPosition"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "odrl:absoluteSpatialPosition is only compatible with comparison operators odrl:eq, odrl:gt, odrl:gteq, odrl:lt, odrl:lteq or odrl:neq." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Operator not allowed for odrl:absoluteSpatialPosition) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Operator not allowed for odrl:absoluteSpatialPosition) | 1 |
| agentodrl-shacl | "Less than 1 values on :perm1->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :alice->odrl:uid" + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: Operator not allowed for odrl:absoluteSpatialPosition) | 10 |

## odrl-validator-test-suite/constraints/R47-invalid-absolutetemporalposition-with-isanyof.ttl (invalid)

odrl:absoluteTemporalPosition only allows comparison operators, and here it is odrl:isAnyOf

Expected errors: "Operator not allowed for odrl:absoluteTemporalPosition"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "odrl:absoluteTemporalPosition is only compatible with comparison operators odrl:eq, odrl:gt, odrl:gteq, odrl:lt, odrl:lteq or odrl:neq." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Operator not allowed for odrl:absoluteTemporalPosition) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Operator not allowed for odrl:absoluteTemporalPosition) | 1 |
| agentodrl-shacl | "Less than 1 values on :perm1->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :alice->odrl:uid" + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: Operator not allowed for odrl:absoluteTemporalPosition) | 10 |

## odrl-validator-test-suite/constraints/R48-invalid-absolutesize-with-isnoneof.ttl (invalid)

odrl:absoluteSize only allows comparison operators, and here it is odrl:isNoneOf

Expected errors: "Operator not allowed for odrl:absoluteSize"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "odrl:absoluteSize is only compatible with comparison operators odrl:eq, odrl:gt, odrl:gteq, odrl:lt, odrl:lteq or odrl:neq." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Operator not allowed for odrl:absoluteSize) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Operator not allowed for odrl:absoluteSize) | 1 |
| agentodrl-shacl | "Less than 1 values on :perm1->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :alice->odrl:uid" + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: Operator not allowed for odrl:absoluteSize) | 10 |

## odrl-validator-test-suite/constraints/R49-invalid-count-with-isallof.ttl (invalid)

odrl:count only allows comparison operators, and here it is odrl:isAllOf

Expected errors: "Operator not allowed for odrl:count"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "odrl:count is only compatible with comparison operators odrl:eq, odrl:gt, odrl:gteq, odrl:lt, odrl:lteq or odrl:neq." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Operator not allowed for odrl:count) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Operator not allowed for odrl:count) | 1 |
| agentodrl-shacl | "Less than 1 values on :perm1->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :alice->odrl:uid" + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: Operator not allowed for odrl:count) | 10 |

## odrl-validator-test-suite/constraints/R51-invalid-datetime-with-isa.ttl (invalid)

odrl:dateTime can only be used with comparison operators, and here it is odrl:isA

Expected errors: "Operator not allowed for odrl:dateTime"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "odrl:dateTime must only be used with comparison operators odrl:eq, odrl:gt, odrl:gteq, odrl:lt, odrl:lteq or odrl:neq." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Operator not allowed for odrl:dateTime) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Operator not allowed for odrl:dateTime) | 1 |
| agentodrl-shacl | "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:assignee" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: Operator not allowed for odrl:dateTime) | 10 |

## odrl-validator-test-suite/constraints/R51-valid-datetime-with-lt.ttl (valid)

odrl:dateTime with lt and an xsd:date

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:assignee" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :file1->odrl:uid" | – | 10 |

## odrl-validator-test-suite/constraints/R52-invalid-datetime-not-a-date.ttl (invalid)

The rightOperand of odrl:dateTime is the string "tomorrow", not an xsd:date or xsd:dateTime

Expected errors: "Wrong rightOperand datatype for odrl:dateTime"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "The rightOperand of odrl:dateTime must be an xsd:date or xsd:dateTime." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Wrong rightOperand datatype for odrl:dateTime) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Wrong rightOperand datatype for odrl:dateTime) | 1 |
| agentodrl-shacl | "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:assignee" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: Wrong rightOperand datatype for odrl:dateTime) | 10 |

## odrl-validator-test-suite/constraints/R59-invalid-event-with-isa.ttl (invalid)

odrl:event only allows comparison operators, and here it is odrl:isA

Expected errors: "Operator not allowed for odrl:event"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "odrl:event must only be used with comparison operators odrl:eq, odrl:gt, odrl:gteq, odrl:lt, odrl:lteq or odrl:neq." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Operator not allowed for odrl:event) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Operator not allowed for odrl:event) | 1 |
| agentodrl-shacl | "Less than 1 values on :perm1->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :alice->odrl:uid" + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: Operator not allowed for odrl:event) | 10 |

## odrl-validator-test-suite/constraints/R61-invalid-fileformat-with-isallof.ttl (invalid)

odrl:fileFormat only allows eq, neq, isA, isAnyOf and isNoneOf, and here it is odrl:isAllOf

Expected errors: "Operator not allowed for odrl:fileFormat"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "odrl:fileFormat must only be used with odrl:eq, odrl:neq, odrl:isA, odrl:isAnyOf or odrl:isNoneOf." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Operator not allowed for odrl:fileFormat) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Operator not allowed for odrl:fileFormat) | 1 |
| agentodrl-shacl | "Less than 1 values on :perm1->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :alice->odrl:uid" + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: Operator not allowed for odrl:fileFormat) | 10 |

## odrl-validator-test-suite/constraints/R63-invalid-industry-with-gt.ttl (invalid)

odrl:industry only allows eq, neq, isA, isAnyOf and isNoneOf, and here it is odrl:gt

Expected errors: "Operator not allowed for odrl:industry"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "odrl:industry must only be used with odrl:eq, odrl:neq, odrl:isA, odrl:isAnyOf or odrl:isNoneOf." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Operator not allowed for odrl:industry) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Operator not allowed for odrl:industry) | 1 |
| agentodrl-shacl | "Less than 1 values on :perm1->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :alice->odrl:uid" + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: Operator not allowed for odrl:industry) | 10 |

## odrl-validator-test-suite/constraints/R65-invalid-language-with-lteq.ttl (invalid)

odrl:language only allows eq, neq, isAnyOf and isNoneOf, and here it is odrl:lteq

Expected errors: "Operator not allowed for odrl:language"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "odrl:language must only be used with odrl:eq, odrl:neq, odrl:isAnyOf or odrl:isNoneOf." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Operator not allowed for odrl:language) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Operator not allowed for odrl:language) | 1 |
| agentodrl-shacl | "Less than 1 values on :perm1->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :alice->odrl:uid" + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: Operator not allowed for odrl:language) | 10 |

## odrl-validator-test-suite/constraints/R67-invalid-media-with-isallof.ttl (invalid)

odrl:media only allows eq, neq, isAnyOf and isNoneOf, and here it is odrl:isAllOf

Expected errors: "Operator not allowed for odrl:media"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "odrl:media must only be used with odrl:eq, odrl:neq, odrl:isAnyOf or odrl:isNoneOf." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Operator not allowed for odrl:media) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Operator not allowed for odrl:media) | 1 |
| agentodrl-shacl | "Less than 1 values on :perm1->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :alice->odrl:uid" + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: Operator not allowed for odrl:media) | 10 |

## odrl-validator-test-suite/constraints/R73-invalid-percentage-with-isanyof.ttl (invalid)

odrl:percentage only allows comparison operators, and here it is odrl:isAnyOf

Expected errors: "Operator not allowed for odrl:percentage"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "odrl:percentage must only be used with comparison operators odrl:eq, odrl:gt, odrl:gteq, odrl:lt, odrl:lteq or odrl:neq." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Operator not allowed for odrl:percentage) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Operator not allowed for odrl:percentage) | 1 |
| agentodrl-shacl | "Less than 1 values on :perm1->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :alice->odrl:uid" + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: Operator not allowed for odrl:percentage) | 10 |

## odrl-validator-test-suite/constraints/R75-invalid-product-with-lt.ttl (invalid)

odrl:product only allows eq, neq, isA, isAnyOf and isNoneOf, and here it is odrl:lt

Expected errors: "Operator not allowed for odrl:product"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "odrl:product must only be used with odrl:eq, odrl:neq, odrl:isA, odrl:isAnyOf or odrl:isNoneOf." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Operator not allowed for odrl:product) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Operator not allowed for odrl:product) | 1 |
| agentodrl-shacl | "Less than 1 values on :perm1->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :alice->odrl:uid" + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: Operator not allowed for odrl:product) | 10 |

## odrl-validator-test-suite/constraints/R77-invalid-purpose-with-gt.ttl (invalid)

odrl:purpose only allows eq, neq, isA, isAnyOf and isNoneOf, and here it is odrl:gt

Expected errors: "Operator not allowed for odrl:purpose"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "odrl:purpose must only be used with odrl:eq, odrl:neq, odrl:isA, odrl:isAnyOf or odrl:isNoneOf." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Operator not allowed for odrl:purpose) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Operator not allowed for odrl:purpose) | 1 |
| agentodrl-shacl | "Less than 1 values on :perm1->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :alice->odrl:uid" + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: Operator not allowed for odrl:purpose) | 10 |

## odrl-validator-test-suite/constraints/R79-invalid-recipient-with-gteq.ttl (invalid)

odrl:recipient only allows eq, neq, isA, isAnyOf and isNoneOf, and here it is odrl:gteq

Expected errors: "Operator not allowed for odrl:recipient"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "odrl:recipient must only be used with odrl:eq, odrl:neq, odrl:isA, odrl:isAnyOf or odrl:isNoneOf." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Operator not allowed for odrl:recipient) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Operator not allowed for odrl:recipient) | 1 |
| agentodrl-shacl | "Less than 1 values on :perm1->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :alice->odrl:uid" + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: Operator not allowed for odrl:recipient) | 10 |

## odrl-validator-test-suite/constraints/R81-invalid-relativeposition-with-isa.ttl (invalid)

odrl:relativePosition only allows comparison operators, and here it is odrl:isA

Expected errors: "Operator not allowed for odrl:relativePosition"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "odrl:relativePosition must only be used with comparison operators odrl:eq, odrl:gt, odrl:gteq, odrl:lt, odrl:lteq or odrl:neq." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Operator not allowed for odrl:relativePosition) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Operator not allowed for odrl:relativePosition) | 1 |
| agentodrl-shacl | "Less than 1 values on :perm1->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :alice->odrl:uid" + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: Operator not allowed for odrl:relativePosition) | 10 |

## odrl-validator-test-suite/constraints/R82-invalid-relativespatialposition-with-isnoneof.ttl (invalid)

odrl:relativeSpatialPosition only allows comparison operators, and here it is odrl:isNoneOf

Expected errors: "Operator not allowed for odrl:relativeSpatialPosition"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "odrl:relativeSpatialPosition must only be used with comparison operators odrl:eq, odrl:gt, odrl:gteq, odrl:lt, odrl:lteq or odrl:neq." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Operator not allowed for odrl:relativeSpatialPosition) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Operator not allowed for odrl:relativeSpatialPosition) | 1 |
| agentodrl-shacl | "Less than 1 values on :perm1->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :alice->odrl:uid" + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: Operator not allowed for odrl:relativeSpatialPosition) | 10 |

## odrl-validator-test-suite/constraints/R83-invalid-relativetemporalposition-with-ispartof.ttl (invalid)

odrl:relativeTemporalPosition only allows comparison operators, and here it is odrl:isPartOf

Expected errors: "Operator not allowed for odrl:relativeTemporalPosition"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "odrl:relativeTemporalPosition must only be used with comparison operators odrl:eq, odrl:gt, odrl:gteq, odrl:lt, odrl:lteq or odrl:neq." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Operator not allowed for odrl:relativeTemporalPosition) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Operator not allowed for odrl:relativeTemporalPosition) | 1 |
| agentodrl-shacl | "Less than 1 values on :perm1->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :alice->odrl:uid" + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: Operator not allowed for odrl:relativeTemporalPosition) | 10 |

## odrl-validator-test-suite/constraints/R84-invalid-relativesize-with-haspart.ttl (invalid)

odrl:relativeSize only allows comparison operators, and here it is odrl:hasPart

Expected errors: "Operator not allowed for odrl:relativeSize"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "odrl:relativeSize must only be used with comparison operators odrl:eq, odrl:gt, odrl:gteq, odrl:lt, odrl:lteq or odrl:neq." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Operator not allowed for odrl:relativeSize) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Operator not allowed for odrl:relativeSize) | 1 |
| agentodrl-shacl | "Less than 1 values on :perm1->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :alice->odrl:uid" + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: Operator not allowed for odrl:relativeSize) | 10 |

## odrl-validator-test-suite/constraints/R85-invalid-resolution-with-isallof.ttl (invalid)

odrl:resolution only allows comparison operators, and here it is odrl:isAllOf

Expected errors: "Operator not allowed for odrl:resolution"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "odrl:resolution must only be used with comparison operators odrl:eq, odrl:gt, odrl:gteq, odrl:lt, odrl:lteq or odrl:neq." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Operator not allowed for odrl:resolution) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Operator not allowed for odrl:resolution) | 1 |
| agentodrl-shacl | "Less than 1 values on :perm1->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :alice->odrl:uid" + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: Operator not allowed for odrl:resolution) | 10 |

## odrl-validator-test-suite/constraints/R89-invalid-systemdevice-with-ispartof.ttl (invalid)

odrl:systemDevice only allows eq, neq, isAnyOf and isNoneOf, and here it is odrl:isPartOf

Expected errors: "Operator not allowed for odrl:systemDevice"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "odrl:systemDevice must only be used with odrl:eq, odrl:neq, odrl:isAnyOf or odrl:isNoneOf." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Operator not allowed for odrl:systemDevice) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Operator not allowed for odrl:systemDevice) | 1 |
| agentodrl-shacl | "Less than 1 values on :perm1->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :alice->odrl:uid" + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: Operator not allowed for odrl:systemDevice) | 10 |

## odrl-validator-test-suite/constraints/R93-invalid-unitofcount-with-isanyof.ttl (invalid)

odrl:unitOfCount only allows eq and neq, and here it is odrl:isAnyOf

Expected errors: "Operator not allowed for odrl:unitOfCount"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "odrl:unitOfCount must only be used with odrl:eq or odrl:neq." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Operator not allowed for odrl:unitOfCount) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Operator not allowed for odrl:unitOfCount) | 1 |
| agentodrl-shacl | "Less than 1 values on :perm1->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :alice->odrl:uid" + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: Operator not allowed for odrl:unitOfCount) | 10 |

## odrl-validator-test-suite/constraints/R95-invalid-version-with-lt.ttl (invalid)

odrl:version only allows eq, neq, isAnyOf and isNoneOf, and here it is odrl:lt

Expected errors: "Operator not allowed for odrl:version"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "odrl:version must only be used with odrl:eq, odrl:neq, odrl:isAnyOf or odrl:isNoneOf." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Operator not allowed for odrl:version) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Operator not allowed for odrl:version) | 1 |
| agentodrl-shacl | "Less than 1 values on :perm1->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :alice->odrl:uid" + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: Operator not allowed for odrl:version) | 10 |

## odrl-validator-test-suite/constraints/R97-invalid-virtuallocation-with-haspart.ttl (invalid)

odrl:virtualLocation only allows eq, neq, isAnyOf and isNoneOf, and here it is odrl:hasPart

Expected errors: "Operator not allowed for odrl:virtualLocation"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "odrl:virtualLocation must only be used with odrl:eq, odrl:neq, odrl:isAnyOf or odrl:isNoneOf." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Operator not allowed for odrl:virtualLocation) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Operator not allowed for odrl:virtualLocation) | 1 |
| agentodrl-shacl | "Less than 1 values on :perm1->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :alice->odrl:uid" + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: Operator not allowed for odrl:virtualLocation) | 10 |

## odrl-validator-test-suite/profiles/R13-invalid-action-not-in-profile.ttl (invalid)

The policy declares the TOSL profile, but tosl:fly is not an action of TOSL

Expected errors: "Unknown action"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Action is neither part of the ODRL Vocabulary nor typed as odrl:Action in a profile." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Unknown action) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Unknown action) | 1 |
| agentodrl-shacl | "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:constraint" + "The 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :alice->odrl:uid" + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: Unknown action) | 9 |

## odrl-validator-test-suite/profiles/R32-invalid-tosl-action-without-profile.ttl (invalid)

tosl:terminate is a TOSL action, but the policy does not declare the TOSL profile

Expected errors: "Unknown action"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Action is neither part of the ODRL Vocabulary nor typed as odrl:Action in a profile." + "An action outside the ODRL vocabulary requires a declared odrl:profile." | 1 of 1 | 0 |
| odrlapi | "Undefined action while the policy does not use a profile." | 1 of 1 | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Unknown action) | 1 |
| agentodrl-shacl | "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:constraint" + "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :alice->odrl:uid" + "Less than 1 values on :agreement->odrl:uid" | 0 of 1 (missing: Unknown action) | 10 |

## odrl-validator-test-suite/profiles/R33-invalid-dpv-leftoperand-without-profile.ttl (invalid)

dpv-odrl:Purpose is a DPV-ODRL leftOperand, but the policy does not declare the DPV-ODRL profile

Expected errors: "Unknown leftOperand"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "The constraint leftOperand should be part of the ODRL vocabulary or typed as odrl:LeftOperand in a profile." + "A constraint term (leftOperand/operator) outside the ODRL vocabulary requires a declared odrl:profile." | 1 of 1 | 0 |
| odrlapi | "Undefined left operand while the policy does not use a profile." | 1 of 1 | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Unknown leftOperand) | 1 |
| agentodrl-shacl | "Less than 1 values on :perm1->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :alice->odrl:uid" + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: Unknown leftOperand) | 10 |

## odrl-validator-test-suite/profiles/R33-valid-tosl-leftoperand-with-profile.ttl (valid)

tosl:compliance is a TOSL leftOperand, and the policy declares the TOSL profile

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "Less than 1 values on :perm1->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "The 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :alice->odrl:uid" + "Less than 1 values on :file1->odrl:uid" | – | 9 |

## odrl-validator-test-suite/profiles/R41-invalid-leftoperand-not-in-profile.ttl (invalid)

The policy declares the TOSL profile, but tosl:shoeSize is not a leftOperand of TOSL

Expected errors: "Unknown leftOperand"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "The constraint leftOperand should be part of the ODRL vocabulary or typed as odrl:LeftOperand in a profile." + "A constraint term (leftOperand/operator) outside the ODRL vocabulary requires a declared odrl:profile." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Unknown leftOperand) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Unknown leftOperand) | 1 |
| agentodrl-shacl | "Less than 1 values on :perm1->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :alice->odrl:uid" + "Less than 1 values on :file1->odrl:uid" | 0 of 1 (missing: Unknown leftOperand) | 10 |

## odrl-validator-test-suite/conflicts/I1-conflict-duty-and-prohibition.ttl (valid)

Alice must use file1 (obligation), may use it (permission) and must not use it (prohibition)

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:constraint" + "Less than 1 values on :proh1->odrl:assigner" + "Less than 1 values on :proh1->odrl:constraint" + "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :alice->odrl:uid" + "Less than 1 values on :file1->odrl:uid" | – | 12 |

## odrl-validator-test-suite/conflicts/I2-conflict-permission-and-prohibition.ttl (valid)

Alice may use file1 and must not use it

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:constraint" + "Less than 1 values on :proh1->odrl:assigner" + "Less than 1 values on :proh1->odrl:constraint" + "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :alice->odrl:uid" + "Less than 1 values on :file1->odrl:uid" | – | 12 |

## odrl-validator-test-suite/conflicts/I2-no-conflict-different-assignee.ttl (valid)

Alice may use file1 and Bob must not use it, so there is no conflict

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "Less than 1 values on :perm1->odrl:assigner" + "Less than 1 values on :perm1->odrl:constraint" + "Less than 1 values on :proh1->odrl:assigner" + "Less than 1 values on :proh1->odrl:constraint" + "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on :policy1->dc1:description" + "Less than 1 values on :policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "Less than 1 values on :bob->odrl:uid" + "Less than 1 values on :alice->odrl:uid" + "Less than 1 values on :file1->odrl:uid" | – | 13 |

## odrl-validator-test-suite/conflicts/I3-conflict-purpose-with-two-values.ttl (valid)

The purpose must be both dpv:Advertising and dpv:NonCommercialResearch, so the permission can never be used

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "Less than 1 values on ex:permission1->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "The 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on ex:policy1->dc1:description" + "Less than 1 values on ex:policy1->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." | – | 7 |

## odrlapi-samples/sample000.ttl (invalid)

The file contains only a comment, so there are no triples and no Policy

Expected errors: "No policy"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "No valid policy provided" | 1 of 1 | 0 |
| odrlapi | "There is no policy, aggrement, offer or set" | 1 of 1 | 0 |
| odrl-multi-agent-shacl | – | 0 of 1 (missing: No policy) | 0 |
| agentodrl-shacl | – | 0 of 1 (missing: No policy) | 0 |

## odrlapi-samples/sample001.ttl (valid)

Minimal valid policy: one permission with action and target

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "Less than 1 values on [ odrl:action odrl:reproduce ; odrl:target <http://odrlapi.appspot.com/samples/asset000> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:assigner" + "Less than 1 values on [ odrl:action odrl:reproduce ; odrl:target <http://odrlapi.appspot.com/samples/asset000> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:assignee" + "Less than 1 values on [ odrl:action odrl:reproduce ; odrl:target <http://odrlapi.appspot.com/samples/asset000> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:constraint" + "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample001>->dc1:description" + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample001>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." | – | 9 |

## odrlapi-samples/sample002.ttl (invalid)

A Policy must have at least one permission, prohibition or obligation

Expected errors: "Policy without rules"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Policies must have at least one permission, obligation or prohibition." | 1 of 1 | 0 |
| odrlapi | "Policies must have at least one permission, obligation or prohibition." | 1 of 1 | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Policy must contain at least one rule" | 1 of 1 | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample002>->dc1:description" + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample002>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | 1 of 1 | 6 |

## odrlapi-samples/sample003.ttl (invalid)

Typed as both Offer and Agreement. A policy class must be disjoint

Expected errors: "Policy typed as both Offer and Agreement"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | 0 of 1 (missing: Policy typed as both Offer and Agreement) | 0 |
| odrlapi | – | 0 of 1 (missing: Policy typed as both Offer and Agreement) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Policy typed as both Offer and Agreement) | 1 |
| agentodrl-shacl | "Less than 1 values on [ odrl:action odrl:reproduce ; odrl:assignee <http://example.com/user:314> ; odrl:assigner <http://example.com/user:711> ; odrl:target <http://example.com/asset:9898> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:constraint" | 0 of 1 (missing: Policy typed as both Offer and Agreement) | 1 |

## odrlapi-samples/sample004.ttl (invalid)

The policy is a blank node, but a Policy must be identified by an IRI

Expected errors: "Policy without IRI"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Policies must be identified by an IRI." | 1 of 1 | 0 |
| odrlapi | "Policies must have an identificative URI" | 1 of 1 | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 1 of 1 | 0 |
| agentodrl-shacl | "Less than 1 values on [ odrl:action odrl:reproduce ; odrl:target <http://example.com/asset:9898> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:assigner" + "Less than 1 values on [ odrl:action odrl:reproduce ; odrl:target <http://example.com/asset:9898> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:assignee" + "Less than 1 values on [ odrl:action odrl:reproduce ; odrl:target <http://example.com/asset:9898> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:constraint" + "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on [ dct:source <https://github.com/simonstey/ODRL-SHACL-Shapes/wiki/3.1-Policy> ; odrl:permission [ odrl:action odrl:reproduce ; odrl:target <http://example.com/asset:9898> ; rdf:type odrl:Permission, rdfs:Resource ] ; rdf:type odrl:Policy, rdfs:Resource ]->dc1:description" + "Less than 1 values on [ dct:source <https://github.com/simonstey/ODRL-SHACL-Shapes/wiki/3.1-Policy> ; odrl:permission [ odrl:action odrl:reproduce ; odrl:target <http://example.com/asset:9898> ; rdf:type odrl:Permission, rdfs:Resource ] ; rdf:type odrl:Policy, rdfs:Resource ]->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." | 1 of 1 | 8 |

## odrlapi-samples/sample005.ttl (invalid)

The target is a literal instead of an Asset

Expected errors: "Target is a literal"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Target should be a supported asset or a blank node with rdf:value." + "An asset must be an IRI or a blank node." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Target is a literal) | 0 |
| odrl-multi-agent-shacl | "Permission must have at least one IRI target" + "Policy must have exactly one IRI uid" | 1 of 1 | 1 |
| agentodrl-shacl | "Less than 1 values on [ odrl:action odrl:reproduce ; odrl:target Literal("asset9898") ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:assigner" + "Less than 1 values on [ odrl:action odrl:reproduce ; odrl:target Literal("asset9898") ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:assignee" + "Less than 1 values on [ odrl:action odrl:reproduce ; odrl:target Literal("asset9898") ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:constraint" + "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample005>->dc1:description" + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample005>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." | 0 of 1 (missing: Target is a literal) | 9 |

## odrlapi-samples/sample006.ttl (invalid)

Every rule in an Offer must have one assigner

Expected errors: "Offer rule without assigner"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "An Offer rule must have one assigner." | 1 of 1 | 0 |
| odrlapi | "Rule in offer without assigner" | 1 of 1 | 0 |
| odrl-multi-agent-shacl | "Every Offer rule must identify an assigner" + "Policy must have exactly one IRI uid" | 1 of 1 | 1 |
| agentodrl-shacl | "Less than 1 values on [ odrl:action odrl:reproduce ; odrl:target <http://example.com/asset:9898> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:assigner" + "Less than 1 values on [ odrl:action odrl:reproduce ; odrl:target <http://example.com/asset:9898> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:assignee" + "Less than 1 values on [ odrl:action odrl:reproduce ; odrl:target <http://example.com/asset:9898> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:constraint" | 1 of 1 | 2 |

## odrlapi-samples/sample007.ttl (valid)

Agreement with assigner and assignee in the rule

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "Less than 1 values on [ odrl:action odrl:reproduce ; odrl:assignee ex:Alice ; odrl:assigner ex:Bob ; odrl:target <http://example.com/asset:9898> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:constraint" | – | 1 |

## odrlapi-samples/sample008.ttl (valid)

Assigner and assignee are on the policy (compact policy)

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Every Agreement rule must identify assigner and assignee" + "Policy must have exactly one IRI uid" | – | 2 |
| agentodrl-shacl | "Less than 1 values on [ odrl:action odrl:reproduce ; odrl:target <http://example.com/asset:9898> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:assigner" + "Less than 1 values on [ odrl:action odrl:reproduce ; odrl:target <http://example.com/asset:9898> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:assignee" + "Less than 1 values on [ odrl:action odrl:reproduce ; odrl:target <http://example.com/asset:9898> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:constraint" | – | 3 |

## odrlapi-samples/sample009.ttl (valid)

Assigner in the rule and assignee on the policy (compact policy)

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Every Agreement rule must identify assigner and assignee" + "Policy must have exactly one IRI uid" | – | 2 |
| agentodrl-shacl | "Less than 1 values on [ odrl:action odrl:reproduce ; odrl:assigner ex:Bob ; odrl:target <http://example.com/asset:9898> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:assignee" + "Less than 1 values on [ odrl:action odrl:reproduce ; odrl:assigner ex:Bob ; odrl:target <http://example.com/asset:9898> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:constraint" | – | 2 |

## odrlapi-samples/sample010.ttl (valid)

Assigner on the policy and assignee in the rule (compact policy)

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Every Agreement rule must identify assigner and assignee" + "Policy must have exactly one IRI uid" | – | 2 |
| agentodrl-shacl | "Less than 1 values on [ odrl:action odrl:reproduce ; odrl:assignee [ rdf:type rdfs:Resource ] ; odrl:target <http://example.com/asset:9898> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:assigner" + "Less than 1 values on [ odrl:action odrl:reproduce ; odrl:assignee [ rdf:type rdfs:Resource ] ; odrl:target <http://example.com/asset:9898> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:constraint" | – | 2 |

## odrlapi-samples/sample011.ttl (invalid)

Agreement rule without assigner

Expected errors: "Agreement rule without assigner"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "An Agreement rule must have one assigner." | 1 of 1 | 0 |
| odrlapi | "Agreements must have an assigner and an assignee" + "Agreement must have an assigner and an assignee, either directly or on its rules" | 1 of 1 | 0 |
| odrl-multi-agent-shacl | "Every Agreement rule must identify assigner and assignee" + "Policy must have exactly one IRI uid" | 1 of 1 | 1 |
| agentodrl-shacl | "Less than 1 values on [ odrl:action odrl:reproduce ; odrl:assignee ex:Alice ; odrl:target <http://example.com/asset:9898> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:assigner" + "Less than 1 values on [ odrl:action odrl:reproduce ; odrl:assignee ex:Alice ; odrl:target <http://example.com/asset:9898> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:constraint" | 1 of 1 | 1 |

## odrlapi-samples/sample012.ttl (valid)

Assigner specified externally

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Every Agreement rule must identify assigner and assignee" + "Policy must have exactly one IRI uid" | – | 2 |
| agentodrl-shacl | "Less than 1 values on [ odrl:action odrl:reproduce ; odrl:assignee [ rdf:type rdfs:Resource ] ; odrl:target <http://example.com/asset:9898> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:assigner" + "Less than 1 values on [ odrl:action odrl:reproduce ; odrl:assignee [ rdf:type rdfs:Resource ] ; odrl:target <http://example.com/asset:9898> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:constraint" + "Less than 1 values on <http://odrlapi.appspot.com/samples/party000>->odrl:uid" | – | 3 |

## odrlapi-samples/sample013.ttl (valid)

Assignee specified externally

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Every Agreement rule must identify assigner and assignee" + "Policy must have exactly one IRI uid" | – | 2 |
| agentodrl-shacl | "Less than 1 values on [ odrl:action odrl:reproduce ; odrl:assigner ex:Alice ; odrl:target <http://example.com/asset:9898> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:assignee" + "Less than 1 values on [ odrl:action odrl:reproduce ; odrl:assigner ex:Alice ; odrl:target <http://example.com/asset:9898> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:constraint" + "Less than 1 values on <http://odrlapi.appspot.com/samples/party000>->odrl:uid" | – | 3 |

## odrlapi-samples/sample014.ttl (invalid)

Agreement rule without assignee

Expected errors: "Agreement rule without assignee"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "An Agreement rule must have one assignee." | 1 of 1 | 0 |
| odrlapi | "Agreements must have an assigner and an assignee" + "Agreement must have an assigner and an assignee, either directly or on its rules" | 1 of 1 | 0 |
| odrl-multi-agent-shacl | "Every Agreement rule must identify assigner and assignee" + "Policy must have exactly one IRI uid" | 1 of 1 | 1 |
| agentodrl-shacl | "Less than 1 values on [ odrl:action odrl:reproduce ; odrl:assigner ex:Bob ; odrl:target <http://example.com/asset:9898> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:assignee" + "Less than 1 values on [ odrl:action odrl:reproduce ; odrl:assigner ex:Bob ; odrl:target <http://example.com/asset:9898> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:constraint" | 1 of 1 | 1 |

## odrlapi-samples/sample015.ttl (valid)

Permission with two assignees (Compound rule)

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "Less than 1 values on [ odrl:action odrl:reproduce ; odrl:assignee ex:Bob, ex:Carlos ; odrl:assigner ex:Alice ; odrl:target <http://example.com/asset:9898> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:constraint" + "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample015>->dc1:description" + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample015>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." | – | 7 |

## odrlapi-samples/sample016.ttl (valid)

Permission and prohibition over the same asset, but different actions

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "Less than 1 values on [ odrl:action odrl:reproduce ; odrl:target <http://example.com/asset:9898> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:assigner" + "Less than 1 values on [ odrl:action odrl:reproduce ; odrl:target <http://example.com/asset:9898> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:assignee" + "Less than 1 values on [ odrl:action odrl:reproduce ; odrl:target <http://example.com/asset:9898> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:constraint" + "Less than 1 values on [ odrl:action odrl:modify ; odrl:target <http://example.com/asset:9898> ; rdf:type odrl:Prohibition, rdfs:Resource ]->odrl:assigner" + "Less than 1 values on [ odrl:action odrl:modify ; odrl:target <http://example.com/asset:9898> ; rdf:type odrl:Prohibition, rdfs:Resource ]->odrl:assignee" + "Less than 1 values on [ odrl:action odrl:modify ; odrl:target <http://example.com/asset:9898> ; rdf:type odrl:Prohibition, rdfs:Resource ]->odrl:constraint" + "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample016>->dc1:description" + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample016>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." | – | 12 |

## odrlapi-samples/sample017.ttl (valid)

Every rule in an Offer must have exactly one assigner

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "Less than 1 values on [ odrl:action odrl:reproduce ; odrl:assigner ex:Bob ; odrl:target <http://example.com/asset:9898> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:assignee" + "Less than 1 values on [ odrl:action odrl:reproduce ; odrl:assigner ex:Bob ; odrl:target <http://example.com/asset:9898> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:constraint" | – | 2 |

## odrlapi-samples/sample018.ttl (valid)

Assigner specified in the policy

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Every Offer rule must identify an assigner" + "Policy must have exactly one IRI uid" | – | 2 |
| agentodrl-shacl | "Less than 1 values on [ odrl:action odrl:reproduce ; odrl:target <http://example.com/asset:9898> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:assigner" + "Less than 1 values on [ odrl:action odrl:reproduce ; odrl:target <http://example.com/asset:9898> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:assignee" + "Less than 1 values on [ odrl:action odrl:reproduce ; odrl:target <http://example.com/asset:9898> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:constraint" | – | 3 |

## odrlapi-samples/sample019.ttl (invalid)

Agreement rule prohibition without assignee

Expected errors: "Agreement rule without assignee"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "An Agreement rule must have one assignee." | 1 of 1 | 0 |
| odrlapi | "Agreements must have an assigner and an assignee" + "Agreement must have an assigner and an assignee, either directly or on its rules" | 1 of 1 | 0 |
| odrl-multi-agent-shacl | "Every Agreement rule must identify assigner and assignee" + "Policy must have exactly one IRI uid" | 1 of 1 | 1 |
| agentodrl-shacl | "Less than 1 values on [ odrl:action odrl:reproduce ; odrl:assignee [ rdf:type rdfs:Resource ] ; odrl:target <http://example.com/asset:9898> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:assigner" + "Less than 1 values on [ odrl:action odrl:reproduce ; odrl:assignee [ rdf:type rdfs:Resource ] ; odrl:target <http://example.com/asset:9898> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:constraint" + "Less than 1 values on [ odrl:action odrl:modify ; odrl:target <http://example.com/asset:9898> ; rdf:type odrl:Prohibition, rdfs:Resource ]->odrl:assigner" + "Less than 1 values on [ odrl:action odrl:modify ; odrl:target <http://example.com/asset:9898> ; rdf:type odrl:Prohibition, rdfs:Resource ]->odrl:assignee" + "Less than 1 values on [ odrl:action odrl:modify ; odrl:target <http://example.com/asset:9898> ; rdf:type odrl:Prohibition, rdfs:Resource ]->odrl:constraint" | 1 of 1 | 4 |

## odrlapi-samples/sample020.ttl (invalid)

The vocabulary specifies that the rightOperand for odrl:dateTime must be xsd:date or xsd:dateTime, but the policy uses xsd:string

Expected errors: "Wrong rightOperand datatype for odrl:dateTime"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "The rightOperand of odrl:dateTime must be an xsd:date or xsd:dateTime." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Wrong rightOperand datatype for odrl:dateTime) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Wrong rightOperand datatype for odrl:dateTime) | 1 |
| agentodrl-shacl | – | 0 of 1 (missing: Wrong rightOperand datatype for odrl:dateTime) | 0 |

## odrlapi-samples/sample021.ttl (invalid)

odrl:conflict is a property of a Policy, but it is inside a rule, which the closed rule shape does not allow

Expected errors: "odrl:conflict inside a rule"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "A rule must be typed as odrl:Permission, odrl:Prohibition or odrl:Duty." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: odrl:conflict inside a rule) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: odrl:conflict inside a rule) | 1 |
| agentodrl-shacl | – | 0 of 1 (missing: odrl:conflict inside a rule) | 0 |

## odrlapi-samples/sample021-fixed.ttl (valid)

The permission and prohibition have the same assignee, target and action, so they are in conflict

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | – | – | 0 |

## odrlapi-samples/sample022.ttl (valid)

Action with a refinement correctly specified

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | – | – | 0 |

## odrlapi-samples/sample023.ttl (valid)

Action with a refinement correctly specified

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | – | – | 0 |

## odrlapi-samples/sample024.ttl (invalid)

Action with a refinement incorrectly specified

Expected errors: "leftOperand is a literal", "Logical constraint operands are not a list"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "The constraint leftOperand should be part of the ODRL vocabulary or typed as odrl:LeftOperand in a profile." + "A LogicalConstraint must contain one of odrl:and, odrl:or, odrl:xone, or odrl:andSequence." + "Value does not have shape <http://example.com/RdfListNodeShape>" | 2 of 2 | 0 |
| odrlapi | – | 0 of 2 (missing: leftOperand is a literal, Logical constraint operands are not a list) | 0 |
| odrl-multi-agent-shacl | "Constraint needs one IRI leftOperand" + "Policy must have exactly one IRI uid" | 1 of 2 (missing: Logical constraint operands are not a list) | 1 |
| agentodrl-shacl | "The Constraint's 'odrl:uid' property is missing or not an IRI." | 0 of 2 (missing: leftOperand is a literal, Logical constraint operands are not a list) | 1 |

## odrlapi-samples/sample025.ttl (invalid)

Duty parties are not correctly specified

Expected errors: "Party is a literal", "Unknown property in a rule"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "A rule must be typed as odrl:Permission, odrl:Prohibition or odrl:Duty." + "A party must be an IRI or a blank node." | 2 of 2 | 0 |
| odrlapi | – | 0 of 2 (missing: Party is a literal, Unknown property in a rule) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 2 (missing: Party is a literal, Unknown property in a rule) | 1 |
| agentodrl-shacl | – | 0 of 2 (missing: Party is a literal, Unknown property in a rule) | 0 |

## odrlapi-samples/sample026.ttl (invalid)

The vocabulary specifies that the rightOperand for odrl:dateTime must be xsd:date or xsd:dateTime, but the policy uses xsd:string

Expected errors: "Wrong rightOperand datatype for odrl:dateTime"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "The rightOperand of odrl:dateTime must be an xsd:date or xsd:dateTime." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Wrong rightOperand datatype for odrl:dateTime) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Wrong rightOperand datatype for odrl:dateTime) | 1 |
| agentodrl-shacl | – | 0 of 1 (missing: Wrong rightOperand datatype for odrl:dateTime) | 0 |

## odrlapi-samples/sample027.ttl (invalid)

Constraint without leftOperand

Expected errors: "Constraint without leftOperand"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "A Constraint must have one odrl:leftOperand." | 1 of 1 | 0 |
| odrlapi | "Constraints must have exactly one leftoperand." | 1 of 1 | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Constraint without leftOperand) | 1 |
| agentodrl-shacl | – | 0 of 1 (missing: Constraint without leftOperand) | 0 |

## odrlapi-samples/sample028.ttl (invalid)

Constraint without leftOperand

Expected errors: "Constraint without leftOperand"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "A Constraint must have one odrl:leftOperand." | 1 of 1 | 0 |
| odrlapi | "Constraints must have exactly one leftoperand." | 1 of 1 | 0 |
| odrl-multi-agent-shacl | "Constraint needs one IRI leftOperand" + "Policy must have exactly one IRI uid" | 1 of 1 | 1 |
| agentodrl-shacl | "The Constraint's 'odrl:uid' property is missing or not an IRI." + "The Constraint must have at least one 'odrl:leftOperand' of type 'odrl:Operand'." | 1 of 1 | 1 |

## odrlapi-samples/sample029.ttl (invalid)

Constraint with two leftOperands

Expected errors: "Constraint with two leftOperands", "Unknown leftOperand", "Wrong rightOperand datatype for odrl:dateTime"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "The constraint leftOperand should be part of the ODRL vocabulary or typed as odrl:LeftOperand in a profile." + "A Constraint must have one odrl:leftOperand." + "The rightOperand of odrl:dateTime must be an xsd:date or xsd:dateTime." | 3 of 3 | 0 |
| odrlapi | "Constraints must have exactly one leftoperand." | 1 of 3 (missing: Unknown leftOperand, Wrong rightOperand datatype for odrl:dateTime) | 0 |
| odrl-multi-agent-shacl | "Constraint needs one IRI leftOperand" + "Policy must have exactly one IRI uid" | 1 of 3 (missing: Unknown leftOperand, Wrong rightOperand datatype for odrl:dateTime) | 1 |
| agentodrl-shacl | "The Constraint's 'odrl:uid' property is missing or not an IRI." | 0 of 3 (missing: Constraint with two leftOperands, Unknown leftOperand, Wrong rightOperand datatype for odrl:dateTime) | 1 |

## odrlapi-samples/sample030.ttl (invalid)

Constraint without operator

Expected errors: "Constraint without operator", "Wrong rightOperand datatype for odrl:dateTime"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "A Constraint must have one odrl:operator." + "The rightOperand of odrl:dateTime must be an xsd:date or xsd:dateTime." | 2 of 2 | 0 |
| odrlapi | "Constraints must have exactly one operator." | 1 of 2 (missing: Wrong rightOperand datatype for odrl:dateTime) | 0 |
| odrl-multi-agent-shacl | "Constraint needs one IRI operator" + "Policy must have exactly one IRI uid" | 1 of 2 (missing: Wrong rightOperand datatype for odrl:dateTime) | 1 |
| agentodrl-shacl | "The Constraint's 'odrl:uid' property is missing or not an IRI." + "The Constraint must have at least one 'odrl:operator' of type 'odrl:Operator'." | 1 of 2 (missing: Wrong rightOperand datatype for odrl:dateTime) | 1 |

## odrlapi-samples/sample031.ttl (invalid)

A Permission must have one odrl:target

Expected errors: "Permission without target"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "A Permission must have one odrl:target." | 1 of 1 | 0 |
| odrlapi | "Permissions must have at least one target" | 1 of 1 | 0 |
| odrl-multi-agent-shacl | "Permission must have at least one IRI target" + "Policy must have exactly one IRI uid" | 1 of 1 | 1 |
| agentodrl-shacl | "Less than 1 values on [ odrl:action odrl:reproduce ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:assigner" + "Less than 1 values on [ odrl:action odrl:reproduce ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:assignee" + "Less than 1 values on [ odrl:action odrl:reproduce ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:target" + "Less than 1 values on [ odrl:action odrl:reproduce ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:constraint" + "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample031>->dc1:description" + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample031>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." | 1 of 1 | 9 |

## odrlapi-samples/sample032.ttl (invalid)

The file is not a valid RDF document

Expected errors: "Turtle syntax error"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Expected entity but got eof on line 16." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Turtle syntax error) | 0 |
| odrl-multi-agent-shacl | "at line 16 of <>: Bad syntax (EOF found when expected verb in property list) at ^ in: "...b'rl:hasPolicy <http://odrlapi.appspot.com/samples/sample031>;'^b'\n\n'"" | 1 of 1 | 0 |
| agentodrl-shacl | "at line 16 of <>: Bad syntax (EOF found when expected verb in property list) at ^ in: "...b'rl:hasPolicy <http://odrlapi.appspot.com/samples/sample031>;'^b'\n\n'"" | 1 of 1 | 0 |

## odrlapi-samples/sample032-fixed.ttl (valid)

Asset specified externally

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Permission must have at least one IRI target" + "Policy must have exactly one IRI uid" | – | 2 |
| agentodrl-shacl | "Less than 1 values on [ odrl:action odrl:reproduce ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:assigner" + "Less than 1 values on [ odrl:action odrl:reproduce ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:assignee" + "Less than 1 values on [ odrl:action odrl:reproduce ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:target" + "Less than 1 values on [ odrl:action odrl:reproduce ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:constraint" + "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample031>->dc1:description" + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample031>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." | – | 10 |

## odrlapi-samples/sample033.ttl (valid)

Permission and prohibition over the same asset, but not assigned to any party

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample033>->dc1:description" + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample033>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | – | 7 |

## odrlapi-samples/sample034.ttl (invalid)

An action must be part of the ODRL Vocabulary or typed as odrl:Action in a profile

Expected errors: "Action is a literal"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Action should be a supported action or a blank node with rdf:value and odrl:refinement." + "Action is neither part of the ODRL Vocabulary nor typed as odrl:Action in a profile." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Action is a literal) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Action is a literal) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample034>->dc1:description" + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample034>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | 0 of 1 (missing: Action is a literal) | 7 |

## odrlapi-samples/sample035.ttl (invalid)

The vocabulary specifies that the rightOperand for odrl:dateTime must be xsd:date or xsd:dateTime, but the policy uses xsd:string

Expected errors: "Party is a literal", "Unknown property in a rule", "Wrong rightOperand datatype for odrl:dateTime"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "A rule must be typed as odrl:Permission, odrl:Prohibition or odrl:Duty." + "A party must be an IRI or a blank node." + "The rightOperand of odrl:dateTime must be an xsd:date or xsd:dateTime." | 3 of 3 | 0 |
| odrlapi | – | 0 of 3 (missing: Party is a literal, Unknown property in a rule, Wrong rightOperand datatype for odrl:dateTime) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 3 (missing: Party is a literal, Unknown property in a rule, Wrong rightOperand datatype for odrl:dateTime) | 1 |
| agentodrl-shacl | – | 0 of 3 (missing: Party is a literal, Unknown property in a rule, Wrong rightOperand datatype for odrl:dateTime) | 0 |

## odrlapi-samples/sample036.ttl (invalid)

A remedy must point to a Duty, but the policy uses a prohibition as a remedy

Expected errors: "Remedy is not a Duty", "Rule inside another rule"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Policies must have at least one permission, obligation or prohibition." + "A rule must be typed as odrl:Permission, odrl:Prohibition or odrl:Duty." + "A Rule must have one action." + "A remedy must be an odrl:Duty, not a Permission or Prohibition." + "A Prohibition must have one odrl:target." | 2 of 2 | 3 |
| odrlapi | – | 0 of 2 (missing: Remedy is not a Duty, Rule inside another rule) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" + "Prohibition must have at least one IRI action" + "Prohibition must have at least one IRI target" | 0 of 2 (missing: Remedy is not a Duty, Rule inside another rule) | 3 |
| agentodrl-shacl | "Less than 1 values on <http://odrlapi.appspot.com/samples/proh000>->odrl:action" + "Less than 1 values on <http://odrlapi.appspot.com/samples/proh000>->odrl:assigner" + "Less than 1 values on <http://odrlapi.appspot.com/samples/proh000>->odrl:assignee" + "Less than 1 values on <http://odrlapi.appspot.com/samples/proh000>->odrl:target" + "Less than 1 values on <http://odrlapi.appspot.com/samples/proh000>->odrl:constraint" + "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample036>->dc1:description" + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample036>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." | 0 of 2 (missing: Remedy is not a Duty, Rule inside another rule) | 11 |

## odrlapi-samples/sample037.ttl (valid)

The same assigner is given in the policy, in the rule and with odrl:assignerOf. After normalization the rule has one assigner

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample037>->dc1:description" + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample037>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | – | 7 |

## odrlapi-samples/sample038.ttl (valid)

The policy and the rule have different assigners. After normalization the rule has two assigners and is split into two rules, one per assigner

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample038>->dc1:description" + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample038>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | – | 7 |

## odrlapi-samples/sample039.ttl (valid)

The policy and the rule have different assignees. After normalization the rule has two assignees and is split into two rules, one per assignee

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample039>->dc1:description" + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample039>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | – | 7 |

## odrlapi-samples/sample040.ttl (valid)

The policy and the rule have different assigners with the normalization process the rule is split into two rules, one per unique assigner

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample040>->dc1:description" + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample040>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | – | 7 |

## odrlapi-samples/sample041.ttl (valid)

Assigner and assignee are blank nodes with rdf:value

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "Less than 1 values on [ rdf:type odrl:Party, rdfs:Resource, vcard:Organization ; rdf:value <http://example.com/org/sony-books> ; vcard:fn Literal("Sony Books LCC") ; vcard:hasEmail Literal("sony-contact@example.com") ]->odrl:uid" | – | 1 |

## odrlapi-samples/sample042.ttl (invalid)

Constraint without rightOperand or rightOperandReference

Expected errors: "Constraint without rightOperand"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "A Constraint must have one of odrl:rightOperand or odrl:rightOperandReference (neither both nor none)." | 1 of 1 | 0 |
| odrlapi | "Constraints must have exactly one leftoperand, operator and rightoperand (or rightoperandreference) and rightoperandrefrence must be a uri" | 1 of 1 | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Constraint without rightOperand) | 1 |
| agentodrl-shacl | – | 0 of 1 (missing: Constraint without rightOperand) | 0 |

## odrlapi-samples/sample043.ttl (valid)

Constraint with a rightOperandReference that is an IRI

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | – | – | 0 |

## odrlapi-samples/sample044.ttl (invalid)

The rightOperandReference is a literal, but it must be an IRI

Expected errors: "rightOperandReference is a literal"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "A Constraint must declare exactly one odrl:rightOperandReference, given as an IRI or a list of IRIs." | 1 of 1 | 0 |
| odrlapi | "Constraints must have exactly one leftoperand, operator and rightoperand (or rightoperandreference) and rightoperandrefrence must be a uri" | 1 of 1 | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: rightOperandReference is a literal) | 1 |
| agentodrl-shacl | – | 0 of 1 (missing: rightOperandReference is a literal) | 0 |

## odrlapi-samples/sample045.ttl (valid)

sample045b inherits the assigner from sample045, so its rule has assigner and assignee

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Every Agreement rule must identify assigner and assignee" + "Policy must have exactly one IRI uid" | – | 2 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample045>->dc1:description" + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample045>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | – | 6 |

## odrlapi-samples/sample046.ttl (valid)

Nested inheritance (C from B, B from A) and inheritance from two policies (D from E and B)

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | "Permissions must have at least one target" | – | 1 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <http://odrlapi.appspot.com/samples/policyB>->dc1:description" + "Less than 1 values on <http://odrlapi.appspot.com/samples/policyD>->dc1:description" + "Less than 1 values on <http://odrlapi.appspot.com/samples/policyE>->dc1:description" + "Less than 1 values on <http://odrlapi.appspot.com/samples/policyA>->dc1:description" + "Less than 1 values on <http://odrlapi.appspot.com/samples/policyF>->dc1:description" + "Less than 1 values on <http://odrlapi.appspot.com/samples/policyC>->dc1:description" + "Less than 1 values on <http://odrlapi.appspot.com/samples/policyB>->dc1:creator" + "Less than 1 values on <http://odrlapi.appspot.com/samples/policyD>->dc1:creator" + "Less than 1 values on <http://odrlapi.appspot.com/samples/policyE>->dc1:creator" + "Less than 1 values on <http://odrlapi.appspot.com/samples/policyA>->dc1:creator" + "Less than 1 values on <http://odrlapi.appspot.com/samples/policyF>->dc1:creator" + "Less than 1 values on <http://odrlapi.appspot.com/samples/policyC>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | – | 17 |

## odrlapi-samples/sample047.ttl (invalid)

sample047 and sample047b inherit from each other, so the inheritance is circular

Expected errors: "Circular inheritance"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Normalization step failed. Error: V24. No policy can inherit directly or indirectly from itself" | 1 of 1 | 0 |
| odrlapi | "Policy inheritance graph cannot be cyclic!" | 1 of 1 | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Circular inheritance) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample047>->dc1:description" + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample047b>->dc1:description" + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample047>->dc1:creator" + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample047b>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | 0 of 1 (missing: Circular inheritance) | 9 |

## odrlapi-samples/sample048.ttl (invalid)

sample048, sample048b and sample048c form an inheritance cycle

Expected errors: "Circular inheritance"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Normalization step failed. Error: V24. No policy can inherit directly or indirectly from itself" | 1 of 1 | 0 |
| odrlapi | "Policy inheritance graph cannot be cyclic!" | 1 of 1 | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Circular inheritance) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample048c>->dc1:description" + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample048>->dc1:description" + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample048b>->dc1:description" + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample048c>->dc1:creator" + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample048>->dc1:creator" + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample048b>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | 0 of 1 (missing: Circular inheritance) | 11 |

## odrlapi-samples/sample049.ttl (invalid)

inheritFrom refers to a policy that is not in the document

Expected errors: "Parent policy not available"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "inheritFrom must reference an existing odrl:Policy." | 1 of 1 | 0 |
| odrlapi | "inheritsFrom must be used pointing to an existing policy" | 1 of 1 | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Parent policy not available) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample049>->dc1:description" + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample049>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | 0 of 1 (missing: Parent policy not available) | 7 |

## odrlapi-samples/sample050.ttl (invalid)

inheritFrom is a literal, not a policy

Expected errors: "Parent policy is a literal"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "inheritFrom must reference an existing odrl:Policy." | 1 of 1 | 0 |
| odrlapi | "inheritsFrom must be a URI" | 1 of 1 | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Parent policy is a literal) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample050>->dc1:description" + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample050>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | 0 of 1 (missing: Parent policy is a literal) | 7 |

## odrlapi-samples/sample051.ttl (invalid)

The permission is typed as both Permission and Prohibition, which are disjoint

Expected errors: "Rule typed as both Permission and Prohibition"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "A permission must be an odrl:Permission, not a Prohibition or Duty." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Rule typed as both Permission and Prohibition) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Rule typed as both Permission and Prohibition) | 1 |
| agentodrl-shacl | "Less than 1 values on [ odrl:action odrl:reproduce ; odrl:target <http://odrlapi.appspot.com/samples/asset000> ; rdf:type odrl:Permission, odrl:Prohibition, rdfs:Resource ]->odrl:assigner" + "Less than 1 values on [ odrl:action odrl:reproduce ; odrl:target <http://odrlapi.appspot.com/samples/asset000> ; rdf:type odrl:Permission, odrl:Prohibition, rdfs:Resource ]->odrl:assignee" + "Less than 1 values on [ odrl:action odrl:reproduce ; odrl:target <http://odrlapi.appspot.com/samples/asset000> ; rdf:type odrl:Permission, odrl:Prohibition, rdfs:Resource ]->odrl:constraint" + "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample051>->dc1:description" + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample051>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." | 0 of 1 (missing: Rule typed as both Permission and Prohibition) | 9 |

## odrlapi-samples/sample052.ttl (valid)

Action refinement with a logical constraint (odrl:xone) over a list of two constraints (example 14 in the IM)

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "The Constraint's 'odrl:uid' property is missing or not an IRI." | – | 1 |

## odrlapi-samples/sample053.ttl (invalid)

The constraint only has p1:unknown, which is not an ODRL operand, and the profile is not loaded. C1 also has a literal leftOperand

Expected errors: "Constraint without leftOperand, operator and rightOperand", "leftOperand is a literal"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "The constraint leftOperand should be part of the ODRL vocabulary or typed as odrl:LeftOperand in a profile." | 1 of 2 (missing: Constraint without leftOperand, operator and rightOperand) | 0 |
| odrlapi | – | 0 of 2 (missing: Constraint without leftOperand, operator and rightOperand, leftOperand is a literal) | 0 |
| odrl-multi-agent-shacl | "Constraint needs one IRI leftOperand" + "Policy must have exactly one IRI uid" | 1 of 2 (missing: Constraint without leftOperand, operator and rightOperand) | 1 |
| agentodrl-shacl | "The Constraint's 'odrl:uid' property is missing or not an IRI." + "The 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample053>->dc1:description" + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample053>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | 0 of 2 (missing: Constraint without leftOperand, operator and rightOperand, leftOperand is a literal) | 7 |

## odrlapi-samples/sample054.ttl (invalid)

C1 in the odrl:xone list is not a Constraint, and C2 has a literal leftOperand

Expected errors: "Logical constraint operand is not a Constraint", "leftOperand is a literal"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "The constraint leftOperand should be part of the ODRL vocabulary or typed as odrl:LeftOperand in a profile." + "A LogicalConstraint must contain one of odrl:and, odrl:or, odrl:xone, or odrl:andSequence." + "Each value in a logical constraint must be a Constraint." + "A Constraint must have one odrl:leftOperand." + "A Constraint must have one odrl:operator." + "A Constraint must have one of odrl:rightOperand or odrl:rightOperandReference (neither both nor none)." | 2 of 2 | 3 |
| odrlapi | "All of the operand values must be unique Constraint instances." | 1 of 2 (missing: leftOperand is a literal) | 0 |
| odrl-multi-agent-shacl | "Constraint needs one IRI leftOperand" + "Policy must have exactly one IRI uid" | 1 of 2 (missing: Logical constraint operand is not a Constraint) | 1 |
| agentodrl-shacl | "The Constraint's 'odrl:uid' property is missing or not an IRI." | 0 of 2 (missing: Logical constraint operand is not a Constraint, leftOperand is a literal) | 1 |

## odrlapi-samples/sample055.ttl (invalid)

The action is inside the target (AssetCollection), not in the rule, so the rule has no action. odrl:runningTime is not in the ODRL vocabulary and the profile is not loaded

Expected errors: "Rule without action", "Unknown leftOperand"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "A Rule must have one action." + "The constraint leftOperand should be part of the ODRL vocabulary or typed as odrl:LeftOperand in a profile." | 2 of 2 | 0 |
| odrlapi | – | 0 of 2 (missing: Rule without action, Unknown leftOperand) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 2 (missing: Rule without action, Unknown leftOperand) | 1 |
| agentodrl-shacl | – | 0 of 2 (missing: Rule without action, Unknown leftOperand) | 0 |

## odrlapi-samples/sample056.ttl (invalid)

Unknown action. The profile is declared but not loaded, so the action cannot be checked

Expected errors: "Unknown action"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Action is neither part of the ODRL Vocabulary nor typed as odrl:Action in a profile." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Unknown action) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Unknown action) | 1 |
| agentodrl-shacl | "Less than 1 values on [ odrl:action <http://odrlapi.appspot.com/profilesupercalifragilisticoespialidoso> ; odrl:target <http://odrlapi.appspot.com/samples/asset000> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:assigner" + "Less than 1 values on [ odrl:action <http://odrlapi.appspot.com/profilesupercalifragilisticoespialidoso> ; odrl:target <http://odrlapi.appspot.com/samples/asset000> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:assignee" + "Less than 1 values on [ odrl:action <http://odrlapi.appspot.com/profilesupercalifragilisticoespialidoso> ; odrl:target <http://odrlapi.appspot.com/samples/asset000> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:constraint" + "The 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample056>->dc1:description" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." | 0 of 1 (missing: Unknown action) | 7 |

## odrlapi-samples/sample057.ttl (invalid)

Unknown action and no profile declared

Expected errors: "Unknown action"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Action is neither part of the ODRL Vocabulary nor typed as odrl:Action in a profile." + "An action outside the ODRL vocabulary requires a declared odrl:profile." | 1 of 1 | 0 |
| odrlapi | "Undefined action while the policy does not use a profile." | 1 of 1 | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Unknown action) | 1 |
| agentodrl-shacl | "Less than 1 values on [ odrl:action p1:supercalifragilisticoespialidoso ; odrl:target <http://odrlapi.appspot.com/samples/asset000> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:assigner" + "Less than 1 values on [ odrl:action p1:supercalifragilisticoespialidoso ; odrl:target <http://odrlapi.appspot.com/samples/asset000> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:assignee" + "Less than 1 values on [ odrl:action p1:supercalifragilisticoespialidoso ; odrl:target <http://odrlapi.appspot.com/samples/asset000> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:constraint" + "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample057>->dc1:description" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." | 0 of 1 (missing: Unknown action) | 8 |

## odrlapi-samples/sample058.ttl (invalid)

';' is missing after the action, so the file is not valid Turtle

Expected errors: "Turtle syntax error"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Expected punctuation to follow "http://www.w3.org/ns/odrl/2/play" on line 13." | 1 of 1 | 0 |
| odrlapi | "The input could not be parsed as RDF Turtle, JSON-LD, RDF/XML or NTRIPLES..." | 1 of 1 | 0 |
| odrl-multi-agent-shacl | "at line 13 of <>: Bad syntax (']' expected) at ^ in: "...b'm/samples/asset000> ;\n odrl:action odrl:play\n '^b'odrl:constraint [\n odrl:leftOperand p1:abracadabr'..."" | 1 of 1 | 0 |
| agentodrl-shacl | "at line 13 of <>: Bad syntax (']' expected) at ^ in: "...b'm/samples/asset000> ;\n odrl:action odrl:play\n '^b'odrl:constraint [\n odrl:leftOperand p1:abracadabr'..."" | 1 of 1 | 0 |

## odrlapi-samples/sample058-fixed.ttl (invalid)

Unknown leftOperand. The profile is not declared and loaded, so the leftOperand cannot be checked

Expected errors: "Unknown leftOperand"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "The constraint leftOperand should be part of the ODRL vocabulary or typed as odrl:LeftOperand in a profile." + "A constraint term (leftOperand/operator) outside the ODRL vocabulary requires a declared odrl:profile." | 1 of 1 | 0 |
| odrlapi | "Undefined left operand while the policy does not use a profile." | 1 of 1 | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Unknown leftOperand) | 1 |
| agentodrl-shacl | "Less than 1 values on [ odrl:action odrl:play ; odrl:constraint [ odrl:leftOperand p1:abracadabra ; odrl:operator odrl:lteq ; odrl:rightOperand Literal("2017-12-31") ; rdf:type rdfs:Resource ] ; odrl:target <http://odrlapi.appspot.com/samples/asset000> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:assigner" + "Less than 1 values on [ odrl:action odrl:play ; odrl:constraint [ odrl:leftOperand p1:abracadabra ; odrl:operator odrl:lteq ; odrl:rightOperand Literal("2017-12-31") ; rdf:type rdfs:Resource ] ; odrl:target <http://odrlapi.appspot.com/samples/asset000> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:assignee" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample058>->dc1:description" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." | 0 of 1 (missing: Unknown leftOperand) | 8 |

## odrlapi-samples/sample059.ttl (invalid)

Unknown leftOperand. The profile is declared but not loaded, so the leftOperand cannot be checked

Expected errors: "Unknown leftOperand"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "The constraint leftOperand should be part of the ODRL vocabulary or typed as odrl:LeftOperand in a profile." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Unknown leftOperand) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Unknown leftOperand) | 1 |
| agentodrl-shacl | "Less than 1 values on [ odrl:action odrl:play ; odrl:constraint [ odrl:leftOperand p1:abracadabra ; odrl:operator odrl:lteq ; odrl:rightOperand Literal("2017-12-31") ; rdf:type rdfs:Resource ] ; odrl:target <http://odrlapi.appspot.com/samples/asset000> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:assigner" + "Less than 1 values on [ odrl:action odrl:play ; odrl:constraint [ odrl:leftOperand p1:abracadabra ; odrl:operator odrl:lteq ; odrl:rightOperand Literal("2017-12-31") ; rdf:type rdfs:Resource ] ; odrl:target <http://odrlapi.appspot.com/samples/asset000> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:assignee" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "The 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample058>->dc1:description" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." | 0 of 1 (missing: Unknown leftOperand) | 7 |

## odrlapi-samples/sample060.ttl (invalid)

';' is missing after the action, so the file is not valid Turtle

Expected errors: "Turtle syntax error"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Expected punctuation to follow "http://www.w3.org/ns/odrl/2/play" on line 13." | 1 of 1 | 0 |
| odrlapi | "The input could not be parsed as RDF Turtle, JSON-LD, RDF/XML or NTRIPLES..." | 1 of 1 | 0 |
| odrl-multi-agent-shacl | "at line 13 of <>: Bad syntax (']' expected) at ^ in: "...b'm/samples/asset000> ;\n odrl:action odrl:play\n '^b'odrl:constraint [\n odrl:leftOperand odrl:dateTime'..."" | 1 of 1 | 0 |
| agentodrl-shacl | "at line 13 of <>: Bad syntax (']' expected) at ^ in: "...b'm/samples/asset000> ;\n odrl:action odrl:play\n '^b'odrl:constraint [\n odrl:leftOperand odrl:dateTime'..."" | 1 of 1 | 0 |

## odrlapi-samples/sample060-fixed.ttl (invalid)

Unknown operator. The profile is not declared and loaded, so the operator cannot be checked

Expected errors: "Unknown operator", "Operator not allowed for odrl:dateTime", "Wrong rightOperand datatype for odrl:dateTime"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "The operator should be a standard ODRL operators or typed as odrl:Operator in a profile." + "A constraint term (leftOperand/operator) outside the ODRL vocabulary requires a declared odrl:profile." + "odrl:dateTime must only be used with comparison operators odrl:eq, odrl:gt, odrl:gteq, odrl:lt, odrl:lteq or odrl:neq." + "The rightOperand of odrl:dateTime must be an xsd:date or xsd:dateTime." | 3 of 3 | 0 |
| odrlapi | "Undefined operator while the policy does not use a profile." | 1 of 3 (missing: Operator not allowed for odrl:dateTime, Wrong rightOperand datatype for odrl:dateTime) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 3 (missing: Unknown operator, Operator not allowed for odrl:dateTime, Wrong rightOperand datatype for odrl:dateTime) | 1 |
| agentodrl-shacl | "Less than 1 values on [ odrl:action odrl:play ; odrl:constraint [ odrl:leftOperand odrl:dateTime ; odrl:operator p1:mystery ; odrl:rightOperand Literal("2017-12-31") ; rdf:type rdfs:Resource ] ; odrl:target <http://odrlapi.appspot.com/samples/asset000> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:assigner" + "Less than 1 values on [ odrl:action odrl:play ; odrl:constraint [ odrl:leftOperand odrl:dateTime ; odrl:operator p1:mystery ; odrl:rightOperand Literal("2017-12-31") ; rdf:type rdfs:Resource ] ; odrl:target <http://odrlapi.appspot.com/samples/asset000> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:assignee" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample060>->dc1:description" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." | 0 of 3 (missing: Unknown operator, Operator not allowed for odrl:dateTime, Wrong rightOperand datatype for odrl:dateTime) | 8 |

## odrlapi-samples/sample061.ttl (invalid)

Unknown operator. The profile is declared but not loaded, so the operator cannot be checked

Expected errors: "Unknown operator", "Operator not allowed for odrl:dateTime", "Wrong rightOperand datatype for odrl:dateTime"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "The operator should be a standard ODRL operators or typed as odrl:Operator in a profile." + "odrl:dateTime must only be used with comparison operators odrl:eq, odrl:gt, odrl:gteq, odrl:lt, odrl:lteq or odrl:neq." + "The rightOperand of odrl:dateTime must be an xsd:date or xsd:dateTime." | 3 of 3 | 0 |
| odrlapi | – | 0 of 3 (missing: Unknown operator, Operator not allowed for odrl:dateTime, Wrong rightOperand datatype for odrl:dateTime) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 3 (missing: Unknown operator, Operator not allowed for odrl:dateTime, Wrong rightOperand datatype for odrl:dateTime) | 1 |
| agentodrl-shacl | "Less than 1 values on [ odrl:action odrl:play ; odrl:constraint [ odrl:leftOperand odrl:dateTime ; odrl:operator p1:mystery ; odrl:rightOperand Literal("2017-12-31") ; rdf:type rdfs:Resource ] ; odrl:target <http://odrlapi.appspot.com/samples/asset000> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:assigner" + "Less than 1 values on [ odrl:action odrl:play ; odrl:constraint [ odrl:leftOperand odrl:dateTime ; odrl:operator p1:mystery ; odrl:rightOperand Literal("2017-12-31") ; rdf:type rdfs:Resource ] ; odrl:target <http://odrlapi.appspot.com/samples/asset000> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:assignee" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "The 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample061>->dc1:description" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." | 0 of 3 (missing: Unknown operator, Operator not allowed for odrl:dateTime, Wrong rightOperand datatype for odrl:dateTime) | 7 |

## odrlapi-samples/sample062.ttl (valid)

Conflict strategy odrl:perm on the policy

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "Less than 1 values on [ odrl:action odrl:use ; odrl:assigner <http://example.com/owner:181> ; odrl:target <http://example.com/asset:1212> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:assignee" + "Less than 1 values on [ odrl:action odrl:use ; odrl:assigner <http://example.com/owner:181> ; odrl:target <http://example.com/asset:1212> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:constraint" + "The 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample062>->dc1:description" + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample062>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." | – | 7 |

## odrlapi-samples/sample063.ttl (invalid)

Unknown conflict strategy. The profile is declared but not loaded, so the strategy cannot be checked

Expected errors: "Unknown conflict strategy"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "The conflict strategy must be odrl:perm, odrl:prohibit or odrl:invalid, or a conflict term defined in a loaded profile." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Unknown conflict strategy) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Unknown conflict strategy) | 1 |
| agentodrl-shacl | "Less than 1 values on [ odrl:action odrl:use ; odrl:assigner <http://example.com/owner:181> ; odrl:target <http://example.com/asset:1212> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:assignee" + "Less than 1 values on [ odrl:action odrl:use ; odrl:assigner <http://example.com/owner:181> ; odrl:target <http://example.com/asset:1212> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:constraint" + "The 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample063>->dc1:description" + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample063>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." | 0 of 1 (missing: Unknown conflict strategy) | 7 |

## odrlapi-samples/sample064.ttl (invalid)

Unknown conflict strategy and no profile declared

Expected errors: "Unknown conflict strategy"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "The conflict strategy must be odrl:perm, odrl:prohibit or odrl:invalid, or a conflict term defined in a loaded profile." | 1 of 1 | 0 |
| odrlapi | "Undefined conflict strategy while the policy does not use a profile." | 1 of 1 | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Unknown conflict strategy) | 1 |
| agentodrl-shacl | "Less than 1 values on [ odrl:action odrl:use ; odrl:assigner <http://example.com/owner:181> ; odrl:target <http://example.com/asset:1212> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:assignee" + "Less than 1 values on [ odrl:action odrl:use ; odrl:assigner <http://example.com/owner:181> ; odrl:target <http://example.com/asset:1212> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:constraint" + "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample064>->dc1:description" + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample064>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." | 0 of 1 (missing: Unknown conflict strategy) | 8 |

## odrlapi-samples/sample065.ttl (invalid)

The AssetCollection with refinement has no source. Also, the action is inside the target, so the rule has no action, and odrl:runningTime is not in the ODRL vocabulary

Expected errors: "Collection with refinement without source", "Rule without action", "Unknown leftOperand"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "A Rule must have one action." + "The constraint leftOperand should be part of the ODRL vocabulary or typed as odrl:LeftOperand in a profile." + "A collection with refinement must have one source." | 3 of 3 | 0 |
| odrlapi | "The AssetCollection must have a odrl:source if using a refine." | 1 of 3 (missing: Rule without action, Unknown leftOperand) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 3 (missing: Collection with refinement without source, Rule without action, Unknown leftOperand) | 1 |
| agentodrl-shacl | – | 0 of 3 (missing: Collection with refinement without source, Rule without action, Unknown leftOperand) | 0 |

## odrlapi-samples/sample066.ttl (invalid)

The PartyCollection with refinement has no source. Also, the action is inside the assignee, so the rule has no action, and foaf:age is not in the ODRL vocabulary

Expected errors: "Collection with refinement without source", "Rule without action", "Unknown leftOperand"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "A Rule must have one action." + "The constraint leftOperand should be part of the ODRL vocabulary or typed as odrl:LeftOperand in a profile." + "A collection with refinement must have one source." | 3 of 3 | 0 |
| odrlapi | "The PartyCollection must have a odrl:source if using a refine." | 1 of 3 (missing: Rule without action, Unknown leftOperand) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 3 (missing: Collection with refinement without source, Rule without action, Unknown leftOperand) | 1 |
| agentodrl-shacl | – | 0 of 3 (missing: Collection with refinement without source, Rule without action, Unknown leftOperand) | 0 |

## odrlapi-samples/sample067.ttl (invalid)

The action is inside the assignee (PartyCollection), not in the rule, so the rule has no action. foaf:age is not in the ODRL vocabulary and the profile is not loaded

Expected errors: "Rule without action", "Unknown leftOperand"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "A Rule must have one action." + "The constraint leftOperand should be part of the ODRL vocabulary or typed as odrl:LeftOperand in a profile." | 2 of 2 | 0 |
| odrlapi | – | 0 of 2 (missing: Rule without action, Unknown leftOperand) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 2 (missing: Rule without action, Unknown leftOperand) | 1 |
| agentodrl-shacl | – | 0 of 2 (missing: Rule without action, Unknown leftOperand) | 0 |

## odrlapi-samples/sample068.ttl (valid)

Duty with a consequence whose action has a refinement

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Every Agreement rule must identify assigner and assignee" + "Policy must have exactly one IRI uid" | – | 2 |
| agentodrl-shacl | – | – | 0 |

## odrlapi-samples/sample069.ttl (invalid)

The refinement of the compensate action has no rightOperand

Expected errors: "Constraint without rightOperand"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "A Constraint must have one of odrl:rightOperand or odrl:rightOperandReference (neither both nor none)." | 1 of 1 | 0 |
| odrlapi | "Constraints must have exactly one leftoperand, operator and rightoperand (or rightoperandreference) and rightoperandrefrence must be a uri" | 1 of 1 | 0 |
| odrl-multi-agent-shacl | "Every Agreement rule must identify assigner and assignee" + "Policy must have exactly one IRI uid" | 0 of 1 (missing: Constraint without rightOperand) | 2 |
| agentodrl-shacl | – | 0 of 1 (missing: Constraint without rightOperand) | 0 |

## odrlapi-samples/sample070.ttl (invalid)

'.' is missing at the end of the file, so the file is not valid Turtle

Expected errors: "Turtle syntax error"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Expected entity but got eof on line 15." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Turtle syntax error) | 0 |
| odrl-multi-agent-shacl | "at line 15 of <>: Bad syntax (EOF found after object) at ^ in: "b'@prefix odrl: <http://www.w3.org/ns/odrl/2/> .\n@prefix rdf: <http://www.w3.org/1999/02/22-rdf-syntax-ns#> .\n@prefix dct: <http://purl.org/dc/terms/> .\n\n#valid. Example 27 in the IM\n<http://odrlapi.appspot.com/samples/sample070>\n a odrl:Policy ;\n dct:source <http://w3c.github.io/poe/model/> ;\n odrl:profile <http://example.com/odrl:profile:20> ;\n odrl:permission [\n odrl:target <http://example.com/music/1999.mp3>, <http://example.com/music/PurpleRain.mp3> ;\n odrl:assigner <http://example.com/org/sony-music> ;\n odrl:action odrl:play, odrl:stream\n ]'^b''..."" | 1 of 1 | 0 |
| agentodrl-shacl | "at line 15 of <>: Bad syntax (EOF found after object) at ^ in: "b'@prefix odrl: <http://www.w3.org/ns/odrl/2/> .\n@prefix rdf: <http://www.w3.org/1999/02/22-rdf-syntax-ns#> .\n@prefix dct: <http://purl.org/dc/terms/> .\n\n#valid. Example 27 in the IM\n<http://odrlapi.appspot.com/samples/sample070>\n a odrl:Policy ;\n dct:source <http://w3c.github.io/poe/model/> ;\n odrl:profile <http://example.com/odrl:profile:20> ;\n odrl:permission [\n odrl:target <http://example.com/music/1999.mp3>, <http://example.com/music/PurpleRain.mp3> ;\n odrl:assigner <http://example.com/org/sony-music> ;\n odrl:action odrl:play, odrl:stream\n ]'^b''..."" | 1 of 1 | 0 |

## odrlapi-samples/sample070-fixed.ttl (valid)

Two actions and two asset are defined in the same rule, so after normalization the rule is split into four rules, one per combination of action and asset

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample070>->dc1:description" + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample070>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | – | 6 |

## odrlapi-samples/sample071.ttl (invalid)

'.' is missing at the end of the file, so the file is not valid Turtle

Expected errors: "Turtle syntax error"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Expected entity but got eof on line 16." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Turtle syntax error) | 0 |
| odrl-multi-agent-shacl | "at line 16 of <>: Bad syntax (EOF found after object) at ^ in: "b'@prefix odrl: <http://www.w3.org/ns/odrl/2/> .\n@prefix rdf: <http://www.w3.org/1999/02/22-rdf-syntax-ns#> .\n@prefix dct: <http://purl.org/dc/terms/> .\n\n#valid. Modified example 27 in the IM.\n<http://odrlapi.appspot.com/samples/sample071>\n a odrl:Policy ;\n dct:source "victor" ;\n odrl:profile <http://example.com/odrl:profile:20> ;\n odrl:permission [\n odrl:target <http://example.com/music/1999.mp3>, <http://example.com/music/PurpleRain.mp3> ;\n odrl:assigner <http://example.com/org/sony-music> ;\n odrl:action odrl:play, odrl:stream, odrl:print\n ]\n'^b''..."" | 1 of 1 | 0 |
| agentodrl-shacl | "at line 16 of <>: Bad syntax (EOF found after object) at ^ in: "b'@prefix odrl: <http://www.w3.org/ns/odrl/2/> .\n@prefix rdf: <http://www.w3.org/1999/02/22-rdf-syntax-ns#> .\n@prefix dct: <http://purl.org/dc/terms/> .\n\n#valid. Modified example 27 in the IM.\n<http://odrlapi.appspot.com/samples/sample071>\n a odrl:Policy ;\n dct:source "victor" ;\n odrl:profile <http://example.com/odrl:profile:20> ;\n odrl:permission [\n odrl:target <http://example.com/music/1999.mp3>, <http://example.com/music/PurpleRain.mp3> ;\n odrl:assigner <http://example.com/org/sony-music> ;\n odrl:action odrl:play, odrl:stream, odrl:print\n ]\n'^b''..."" | 1 of 1 | 0 |

## odrlapi-samples/sample071-fixed.ttl (valid)

Three actions and two asset are defined in the same rule, so after normalization the rule is split into six rules, one per combination of action and asset

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample071>->dc1:description" + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample071>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | – | 6 |

## odrlapi-samples/sample072.ttl (valid)

Prohibition with a remedy

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | – | – | 0 |

## odrlapi-samples/sample073.ttl (invalid)

The remedy has a consequence, which is not allowed. Also, odrl:trakingParty is not an ODRL property and the rightOperand of odrl:dateTime is a plain string

Expected errors: "Remedy with consequence", "Unknown property in a rule", "Wrong rightOperand datatype for odrl:dateTime"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "A remedy must not have a consequence." + "A rule must be typed as odrl:Permission, odrl:Prohibition or odrl:Duty." + "The rightOperand of odrl:dateTime must be an xsd:date or xsd:dateTime." | 3 of 3 | 0 |
| odrlapi | "A remedy must not refer to a Duty that includes a consequence Duty." | 1 of 3 (missing: Unknown property in a rule, Wrong rightOperand datatype for odrl:dateTime) | 0 |
| odrl-multi-agent-shacl | "A prohibition remedy must not have a consequence" + "Policy must have exactly one IRI uid" | 1 of 3 (missing: Unknown property in a rule, Wrong rightOperand datatype for odrl:dateTime) | 1 |
| agentodrl-shacl | – | 0 of 3 (missing: Remedy with consequence, Unknown property in a rule, Wrong rightOperand datatype for odrl:dateTime) | 0 |

## odrlapi-samples/sample074.ttl (invalid)

The assignee is a literal, not a Party

Expected errors: "Party is a literal"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Assignee should be a supported party or a blank node with rdf:value." + "A party must be an IRI or a blank node." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Party is a literal) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Party is a literal) | 1 |
| agentodrl-shacl | "Less than 1 values on [ odrl:action odrl:play, odrl:reproduce ; odrl:target <http://odrlapi.appspot.com/samples/asset000> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:assigner" + "Less than 1 values on [ odrl:action odrl:play, odrl:reproduce ; odrl:target <http://odrlapi.appspot.com/samples/asset000> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:assignee" + "Less than 1 values on [ odrl:action odrl:play, odrl:reproduce ; odrl:target <http://odrlapi.appspot.com/samples/asset000> ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:constraint" + "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample074>->dc1:description" + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample074>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." | 0 of 1 (missing: Party is a literal) | 9 |

## odrlapi-samples/sample075.ttl (valid)

Permission and prohibition on the same asset with different actions, so there is no conflict

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <http://example.com/policy:1010>->dc1:description" + "Less than 1 values on <http://example.com/policy:1010>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | – | 7 |

## odrlapi-samples/sample076.ttl (invalid)

The rdfs @prefix line has no '.' at the end, so the file is not valid Turtle

Expected errors: "Turtle syntax error"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Expected declaration to end with a dot on line 6." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Turtle syntax error) | 0 |
| odrl-multi-agent-shacl | "at line 6 of <>: Bad syntax (expected '.' or '}' or ']' at end of statement) at ^ in: "...b'000/01/rdf-schema#>\n\n#invalid. rightOperand is a blank node\n'^b'<http://odrlapi.appspot.com/samples/sample076>\n dct:sourc'..."" | 1 of 1 | 0 |
| agentodrl-shacl | "at line 6 of <>: Bad syntax (expected '.' or '}' or ']' at end of statement) at ^ in: "...b'000/01/rdf-schema#>\n\n#invalid. rightOperand is a blank node\n'^b'<http://odrlapi.appspot.com/samples/sample076>\n dct:sourc'..."" | 1 of 1 | 0 |

## odrlapi-samples/sample076-fixed.ttl (invalid)

The rightOperand is a blank node, but it must be a literal, IRI, odrl:RightOperand instance, or a list of these

Expected errors: "rightOperand is a blank node without value", "Wrong rightOperand datatype for odrl:dateTime"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "A Constraint must declare exactly one odrl:rightOperand, given as a literal, an IRI, an odrl:RightOperand instance, or a list of these." + "The rightOperand of odrl:dateTime must be an xsd:date or xsd:dateTime." | 2 of 2 | 0 |
| odrlapi | – | 0 of 2 (missing: rightOperand is a blank node without value, Wrong rightOperand datatype for odrl:dateTime) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 2 (missing: rightOperand is a blank node without value, Wrong rightOperand datatype for odrl:dateTime) | 1 |
| agentodrl-shacl | – | 0 of 2 (missing: rightOperand is a blank node without value, Wrong rightOperand datatype for odrl:dateTime) | 0 |

## odrlapi-samples/sample077.ttl (invalid)

The leftOperand of the AssetCollection refinement is not in the ODRL vocabulary and the profile is not loaded

Expected errors: "Unknown leftOperand"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "The constraint leftOperand should be part of the ODRL vocabulary or typed as odrl:LeftOperand in a profile." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Unknown leftOperand) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Unknown leftOperand) | 1 |
| agentodrl-shacl | – | 0 of 1 (missing: Unknown leftOperand) | 0 |

## odrlapi-samples/sample078.ttl (valid)

Actions declared with odrl:includedIn. The permission and the prohibition have different targets, so there is no conflict

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "Less than 1 values on [ odrl:action odrl:use ; odrl:assignee ex:Bob ; odrl:target ex:PartA ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:assigner" + "Less than 1 values on [ odrl:action odrl:use ; odrl:assignee ex:Bob ; odrl:target ex:PartA ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:constraint" + "Less than 1 values on [ odrl:action odrl:print ; odrl:assignee ex:Bob ; odrl:target ex:PartB ; rdf:type odrl:Prohibition, rdfs:Resource ]->odrl:assigner" + "Less than 1 values on [ odrl:action odrl:print ; odrl:assignee ex:Bob ; odrl:target ex:PartB ; rdf:type odrl:Prohibition, rdfs:Resource ]->odrl:constraint" + "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample078>->dc1:description" + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample078>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." | – | 10 |

## odrlapi-samples/sample079.ttl (valid)

Actions declared with odrl:implies. The permission and the prohibition have different targets, so there is no conflict

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | "Undefined action while the policy does not use a profile." | – | 1 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "Less than 1 values on [ odrl:action odrl:share ; odrl:assignee ex:Bob ; odrl:target ex:PartA ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:assigner" + "Less than 1 values on [ odrl:action odrl:share ; odrl:assignee ex:Bob ; odrl:target ex:PartA ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:constraint" + "Less than 1 values on [ odrl:action odrl:move ; odrl:assignee ex:Bob ; odrl:target ex:PartB ; rdf:type odrl:Prohibition, rdfs:Resource ]->odrl:assigner" + "Less than 1 values on [ odrl:action odrl:move ; odrl:assignee ex:Bob ; odrl:target ex:PartB ; rdf:type odrl:Prohibition, rdfs:Resource ]->odrl:constraint" + "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample079>->dc1:description" + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample079>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." | – | 10 |

## odrlapi-samples/sample080.ttl (valid)

Parts of the target declared with odrl:partOf outside the policy

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "Less than 1 values on [ odrl:action odrl:use ; odrl:assignee ex:Bob ; odrl:target ex:Dataset ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:assigner" + "Less than 1 values on [ odrl:action odrl:use ; odrl:assignee ex:Bob ; odrl:target ex:Dataset ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:constraint" + "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample080>->dc1:description" + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample080>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." | – | 8 |

## odrlapi-samples/sample081.ttl (valid)

Members of the assignee declared with odrl:partOf outside the policy

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | – | 1 |
| agentodrl-shacl | "Less than 1 values on [ odrl:action odrl:use ; odrl:assignee ex:Team ; odrl:target ex:Dataset ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:assigner" + "Less than 1 values on [ odrl:action odrl:use ; odrl:assignee ex:Team ; odrl:target ex:Dataset ; rdf:type odrl:Permission, rdfs:Resource ]->odrl:constraint" + "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample081>->dc1:description" + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample081>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." | – | 8 |

## odrlapi-samples/sample082.ttl (invalid)

The policy is replaced (dct:isReplacedBy) by sample005, which is not in the document

Expected errors: "Replacing policy not available"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Normalization step failed. Error: Policy <http://odrlapi.appspot.com/samples/sample082> is replaced by <http://odrlapi.appspot.com/samples/sample005>, which is not defined in the input. Replacing by external policies is not supported." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: Replacing policy not available) | 0 |
| odrl-multi-agent-shacl | "Policy must have exactly one IRI uid" | 0 of 1 (missing: Replacing policy not available) | 1 |
| agentodrl-shacl | "The 'odrl:uid' property is missing or not an IRI." + "The 'odrl:profile' property is missing or not an IRI." + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample082>->dc1:description" + "Less than 1 values on <http://odrlapi.appspot.com/samples/sample082>->dc1:creator" + "The 'dc:issued' property must have exactly one value of datatype xsd:dateTime." + "The 'dc:title' property must have exactly one value of datatype xsd:string." + "At least one of 'odrl:permission', 'odrl:prohibition', or 'odrl:obligation' is required for this Policy." | 0 of 1 (missing: Replacing policy not available) | 7 |

## tosl/tosl-elsevier/API_Service_Agreement_2017.ttl (valid)

The whole agreement. It uses TOSL actions, TOSL leftOperands and TOSL properties on the policy (tosl:onDispute) and on a permission (tosl:trigger)

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Policies must be identified by an IRI." + "A rule must be typed as odrl:Permission, odrl:Prohibition or odrl:Duty." | – | 2 |
| odrlapi | "Agreements must have an assigner and an assignee" + "Agreement must have an assigner and an assignee, either directly or on its rules" + "Permissions must have at least one target" | – | 3 |
| odrl-multi-agent-shacl | "Every Agreement rule must identify assigner and assignee" + "Duty must have at least one IRI action" + "Permission must have at least one IRI action" + "Policy must have exactly one IRI uid" | – | 4 |
| agentodrl-shacl | "Less than 1 values on :permission06->odrl:assigner" + "Less than 1 values on :permission04->odrl:assigner" + "Less than 1 values on :permission03->odrl:assigner" + "Less than 1 values on :permission07->odrl:assigner" + "Less than 1 values on :permission13->odrl:assigner" + "Less than 1 values on :permission11->odrl:assigner" + "Less than 1 values on :permission02->odrl:assigner" + "Less than 1 values on :permission01->odrl:assigner" + "Less than 1 values on :permission05->odrl:assigner" + "Less than 1 values on :permission12->odrl:assigner" + "Less than 1 values on :permission09->odrl:assigner" + "Less than 1 values on :permission08->odrl:assigner" + "Less than 1 values on :permission10->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "The Constraint must have at least one 'odrl:leftOperand' of type 'odrl:Operand'." + "The Constraint must have at least one 'odrl:operator' of type 'odrl:Operator'." + "The Constraint must have at least one 'odrl:rightOperand' of type 'rdfs:Literal'." + "Less than 1 values on :permission03->odrl:constraint" + "Less than 1 values on :permission07->odrl:constraint" + "Less than 1 values on :permission13->odrl:constraint" + "Less than 1 values on :permission11->odrl:constraint" + "Less than 1 values on :permission02->odrl:constraint" + "Less than 1 values on :permission01->odrl:constraint" + "Less than 1 values on :permission12->odrl:constraint" + "Less than 1 values on :permission09->odrl:constraint" + "Less than 1 values on :permission10->odrl:constraint" + "Less than 1 values on :prohibition02->odrl:assigner" + "Less than 1 values on :prohibition01->odrl:assigner" + "Less than 1 values on :prohibition02->odrl:constraint" + "Less than 1 values on :prohibition01->odrl:constraint" + "Less than 1 values on :asset02->odrl:uid" + "Less than 1 values on :asset03->odrl:uid" + "Less than 1 values on :agreement01->odrl:uid" + "Less than 1 values on :asset01->odrl:uid" + "Less than 1 values on :advertising->odrl:uid" + "Less than 1 values on :modificationsInAgreement->odrl:uid" + "Less than 1 values on :apiNewAgreement->odrl:uid" | – | 37 |

## tosl/tosl-elsevier/elsevier_01_permission01.ttl (valid)

Clause 1.1. Permission to use the service with a duty to consent (tosl:consent, tosl:consentType)

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Every Agreement rule must identify assigner and assignee" + "Policy must have exactly one IRI uid" | – | 2 |
| agentodrl-shacl | "Less than 1 values on :permission01->odrl:assigner" + "Less than 1 values on :permission01->odrl:constraint" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :agreement01->odrl:uid" | – | 4 |

## tosl/tosl-elsevier/elsevier_02_permission02.ttl (valid)

Clause 1.2. Permission to modify the agreement with a duty to inform and two duties linked with tosl:trigger, a property of the TOSL profile

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "A rule must be typed as odrl:Permission, odrl:Prohibition or odrl:Duty." | – | 1 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Every Agreement rule must identify assigner and assignee" + "Policy must have exactly one IRI uid" | – | 2 |
| agentodrl-shacl | "Less than 1 values on :permission02->odrl:assigner" + "Less than 1 values on :permission02->odrl:constraint" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :modificationsInAgreement->odrl:uid" + "Less than 1 values on :agreement01->odrl:uid" + "Less than 1 values on :apiNewAgreement->odrl:uid" | – | 6 |

## tosl/tosl-elsevier/elsevier_03_permission03.ttl (valid)

Clause 1.3. Permission to use with a refinement on tosl:compliance and a duty to inform by email

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Every Agreement rule must identify assigner and assignee" + "Permission must have at least one IRI action" + "Policy must have exactly one IRI uid" | – | 3 |
| agentodrl-shacl | "Less than 1 values on :permission03->odrl:assigner" + "Less than 1 values on :permission03->odrl:constraint" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :agreement01->odrl:uid" | – | 4 |

## tosl/tosl-elsevier/elsevier_04_permission04.ttl (valid)

Clause 2.1. Permission with the TOSL action tosl:terminate and constraints on tosl:justification

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Every Agreement rule must identify assigner and assignee" + "Policy must have exactly one IRI uid" | – | 2 |
| agentodrl-shacl | "Less than 1 values on :permission04->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "The Constraint must have at least one 'odrl:leftOperand' of type 'odrl:Operand'." + "The Constraint must have at least one 'odrl:operator' of type 'odrl:Operator'." + "The Constraint must have at least one 'odrl:rightOperand' of type 'rdfs:Literal'." + "Less than 1 values on :agreement01->odrl:uid" | – | 6 |

## tosl/tosl-elsevier/elsevier_05_permission05.ttl (valid)

Clause 2.2. Permission with three actions (odrl:modify, tosl:terminate, tosl:remove), it is split into one rule for each action

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | "Agreements must have an assigner and an assignee" + "Agreement must have an assigner and an assignee, either directly or on its rules" + "Permissions must have at least one target" | – | 3 |
| odrl-multi-agent-shacl | "Every Agreement rule must identify assigner and assignee" + "Policy must have exactly one IRI uid" | – | 2 |
| agentodrl-shacl | "Less than 1 values on :permission05->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :agreement01->odrl:uid" | – | 3 |

## tosl/tosl-elsevier/elsevier_06_permission06.ttl (valid)

Clause 2.3. Permission with the TOSL action tosl:terminate and a constraint on tosl:inactivityPeriod

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Every Agreement rule must identify assigner and assignee" + "Policy must have exactly one IRI uid" | – | 2 |
| agentodrl-shacl | "Less than 1 values on :permission06->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :agreement01->odrl:uid" | – | 3 |

## tosl/tosl-elsevier/elsevier_07_permission07.ttl (valid)

Clause 3.1.1. Permission to use with a refinement on tosl:compliance

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Every Agreement rule must identify assigner and assignee" + "Permission must have at least one IRI action" + "Policy must have exactly one IRI uid" | – | 3 |
| agentodrl-shacl | "Less than 1 values on :permission07->odrl:assigner" + "Less than 1 values on :permission07->odrl:constraint" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :agreement01->odrl:uid" | – | 4 |

## tosl/tosl-elsevier/elsevier_08_permission08.ttl (valid)

Clause 3.1.2. Permission to use with a constraint on odrl:recipient

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Every Agreement rule must identify assigner and assignee" + "Policy must have exactly one IRI uid" | – | 2 |
| agentodrl-shacl | "Less than 1 values on :permission08->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :agreement01->odrl:uid" | – | 3 |

## tosl/tosl-elsevier/elsevier_09_permission09.ttl (valid)

Clause 3.1.3. Permission to use with a refinement on the TOSL leftOperand tosl:effect

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Every Agreement rule must identify assigner and assignee" + "Permission must have at least one IRI action" + "Policy must have exactly one IRI uid" | – | 3 |
| agentodrl-shacl | "Less than 1 values on :permission09->odrl:assigner" + "Less than 1 values on :permission09->odrl:constraint" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :agreement01->odrl:uid" | – | 4 |

## tosl/tosl-elsevier/elsevier_10_prohibition01.ttl (valid)

Clause 3.1.4. Prohibition to distribute the service

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Every Agreement rule must identify assigner and assignee" + "Policy must have exactly one IRI uid" | – | 2 |
| agentodrl-shacl | "Less than 1 values on :prohibition01->odrl:assigner" + "Less than 1 values on :prohibition01->odrl:constraint" + "Less than 1 values on :agreement01->odrl:uid" | – | 3 |

## tosl/tosl-elsevier/elsevier_11_liability01.ttl (valid)

Clause 3.2. Permission to use with a duty to consent. The asset uses tosl:limitationOfLiability, a property of the TOSL profile

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Every Agreement rule must identify assigner and assignee" + "Policy must have exactly one IRI uid" | – | 2 |
| agentodrl-shacl | "Less than 1 values on :permission01->odrl:assigner" + "Less than 1 values on :permission01->odrl:constraint" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :agreement01->odrl:uid" | – | 4 |

## tosl/tosl-elsevier/elsevier_12_permission10.ttl (valid)

Clause 3.3. Permission and duty with three targets, they are split into one rule for each target

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Every Agreement rule must identify assigner and assignee" + "Duty must have at least one IRI action" + "Policy must have exactly one IRI uid" | – | 3 |
| agentodrl-shacl | "Less than 1 values on :permission10->odrl:assigner" + "Less than 1 values on :permission10->odrl:constraint" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :asset02->odrl:uid" + "Less than 1 values on :asset01->odrl:uid" + "Less than 1 values on :agreement01->odrl:uid" + "Less than 1 values on :asset03->odrl:uid" | – | 7 |

## tosl/tosl-elsevier/elsevier_13_permission11.ttl (valid)

Clause 3.4. Permission to display with a refinement on odrl:media and a duty with a refinement on tosl:licensingType

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Every Agreement rule must identify assigner and assignee" + "Duty must have at least one IRI action" + "Permission must have at least one IRI action" + "Policy must have exactly one IRI uid" | – | 4 |
| agentodrl-shacl | "Less than 1 values on :permission11->odrl:assigner" + "Less than 1 values on :permission11->odrl:constraint" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :advertising->odrl:uid" + "Less than 1 values on :agreement01->odrl:uid" | – | 5 |

## tosl/tosl-elsevier/elsevier_14_prohibition02.ttl (valid)

Clause 4. Prohibition with the TOSL action tosl:procedure. The asset uses tosl:limitationOfLiability, a property of the TOSL profile

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Every Agreement rule must identify assigner and assignee" + "Policy must have exactly one IRI uid" | – | 2 |
| agentodrl-shacl | "Less than 1 values on :prohibition02->odrl:assigner" + "Less than 1 values on :prohibition02->odrl:constraint" + "Less than 1 values on :agreement01->odrl:uid" | – | 3 |

## tosl/tosl-elsevier/elsevier_15_permission12.ttl (valid)

Clause 5. Two permissions with the TOSL action tosl:terminate and duties to inform

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Every Agreement rule must identify assigner and assignee" + "Policy must have exactly one IRI uid" | – | 2 |
| agentodrl-shacl | "Less than 1 values on :permission12->odrl:assigner" + "Less than 1 values on :permission13->odrl:assigner" + "Less than 1 values on :permission12->odrl:constraint" + "Less than 1 values on :permission13->odrl:constraint" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :agreement01->odrl:uid" | – | 6 |

## tosl/tosl-elsevier/elsevier_16_litigation01.ttl (valid)

Clause 6. Permission to use with a duty to consent. The policy uses tosl:onDispute, a property of the TOSL profile

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Policies must be identified by an IRI." | – | 1 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Every Agreement rule must identify assigner and assignee" + "Policy must have exactly one IRI uid" | – | 2 |
| agentodrl-shacl | "Less than 1 values on :permission01->odrl:assigner" + "Less than 1 values on :permission01->odrl:constraint" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :agreement01->odrl:uid" | – | 4 |

## tosl/tosl-openai/Europe_terms_of_use_2024.ttl (invalid)

The whole terms. The rightOperand of odrl:spatial is a list of strings, not IRIs, and :hasPaidAccount is a leftOperand that is not in the TOSL profile

Expected errors: "Unknown leftOperand", "rightOperand of odrl:spatial is not an IRI"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Policies must be identified by an IRI." + "The rightOperand of odrl:spatial must be an IRI or a list of IRIs." + "The constraint leftOperand should be part of the ODRL vocabulary or typed as odrl:LeftOperand in a profile." | 2 of 2 | 1 |
| odrlapi | – | 0 of 2 (missing: Unknown leftOperand, rightOperand of odrl:spatial is not an IRI) | 0 |
| odrl-multi-agent-shacl | "Every Agreement rule must identify assigner and assignee" + "Permission must have at least one IRI action" + "Policy must have exactly one IRI uid" | 0 of 2 (missing: Unknown leftOperand, rightOperand of odrl:spatial is not an IRI) | 3 |
| agentodrl-shacl | "Less than 1 values on :permission06->odrl:assigner" + "Less than 1 values on :permission03->odrl:assigner" + "Less than 1 values on :permission13->odrl:assigner" + "Less than 1 values on :permission18->odrl:assigner" + "Less than 1 values on :permission02->odrl:assigner" + "Less than 1 values on :permission01->odrl:assigner" + "Less than 1 values on :permission16->odrl:assigner" + "Less than 1 values on :permission23->odrl:assigner" + "Less than 1 values on :permission24->odrl:assigner" + "Less than 1 values on :permission08->odrl:assigner" + "Less than 1 values on :permission09->odrl:assigner" + "Less than 1 values on :permission15->odrl:assigner" + "Less than 1 values on :permission25->odrl:assigner" + "Less than 1 values on :permission10->odrl:assigner" + "Less than 1 values on :permission14->odrl:assigner" + "Less than 1 values on :permission20->odrl:assigner" + "Less than 1 values on :permission04->odrl:assigner" + "Less than 1 values on :permission17->odrl:assigner" + "Less than 1 values on :permission22->odrl:assigner" + "Less than 1 values on :permission07->odrl:assigner" + "Less than 1 values on :permission11->odrl:assigner" + "Less than 1 values on :permission05->odrl:assigner" + "Less than 1 values on :permission21->odrl:assigner" + "Less than 1 values on :permission19->odrl:assigner" + "Less than 1 values on :permission26->odrl:assigner" + "Less than 1 values on :permission12->odrl:assigner" + "Less than 1 values on :permission06->odrl:constraint" + "Less than 1 values on :permission03->odrl:constraint" + "Less than 1 values on :permission13->odrl:constraint" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :permission02->odrl:constraint" + "Less than 1 values on :permission01->odrl:constraint" + "The Constraint must have at least one 'odrl:leftOperand' of type 'odrl:Operand'." + "The Constraint must have at least one 'odrl:operator' of type 'odrl:Operator'." + "The Constraint must have at least one 'odrl:rightOperand' of type 'rdfs:Literal'." + "Less than 1 values on :permission08->odrl:constraint" + "Less than 1 values on :permission09->odrl:constraint" + "Less than 1 values on :permission15->odrl:constraint" + "Less than 1 values on :permission25->odrl:constraint" + "Less than 1 values on :permission10->odrl:constraint" + "Less than 1 values on :permission04->odrl:constraint" + "Less than 1 values on :permission22->odrl:constraint" + "Less than 1 values on :permission07->odrl:constraint" + "Less than 1 values on :permission05->odrl:constraint" + "Less than 1 values on :prohibition02->odrl:assigner" + "Less than 1 values on :prohibition03->odrl:assigner" + "Less than 1 values on :prohibition01->odrl:assigner" + "Less than 1 values on :prohibition02->odrl:constraint" + "Less than 1 values on :prohibition01->odrl:constraint" + "Less than 1 values on :disputeResolution->odrl:uid" + "Less than 1 values on :infringIPRight->odrl:uid" + "Less than 1 values on :agreement01->odrl:uid" + "Less than 1 values on :serviceCredits->odrl:uid" | 0 of 2 (missing: Unknown leftOperand, rightOperand of odrl:spatial is not an IRI) | 53 |

## tosl/tosl-openai/openai_01_obligation01.ttl (valid)

Obligation with the TOSL action tosl:consent and the TOSL leftOperand tosl:consentType

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Every Agreement rule must identify assigner and assignee" + "Policy must have exactly one IRI uid" | – | 2 |
| agentodrl-shacl | "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :agreement01->odrl:uid" | – | 2 |

## tosl/tosl-openai/openai_02_permission01.ttl (valid)

Permission with a refinement on foaf:age, which is a leftOperand of the TOSL profile

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Every Agreement rule must identify assigner and assignee" + "Permission must have at least one IRI action" + "Policy must have exactly one IRI uid" | – | 3 |
| agentodrl-shacl | "Less than 1 values on :permission01->odrl:assigner" + "Less than 1 values on :permission01->odrl:constraint" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :agreement01->odrl:uid" | – | 4 |

## tosl/tosl-openai/openai_03_prohibition01.ttl (valid)

Prohibition with eight actions, it is split into one rule for each action

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Every Agreement rule must identify assigner and assignee" + "Policy must have exactly one IRI uid" | – | 2 |
| agentodrl-shacl | "Less than 1 values on :prohibition01->odrl:assigner" + "Less than 1 values on :prohibition01->odrl:constraint" + "Less than 1 values on :agreement01->odrl:uid" | – | 3 |

## tosl/tosl-openai/openai_04_permission02.ttl (valid)

Permission with two actions, one of them from TOSL (tosl:allowDownload)

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | "Permissions must have at least one target" | – | 1 |
| odrl-multi-agent-shacl | "Every Agreement rule must identify assigner and assignee" + "Policy must have exactly one IRI uid" | – | 2 |
| agentodrl-shacl | "Less than 1 values on :permission02->odrl:assigner" + "Less than 1 values on :permission02->odrl:constraint" + "Less than 1 values on :agreement01->odrl:uid" | – | 3 |

## tosl/tosl-openai/openai_05_permission03.ttl (valid)

Permission with only ODRL Core terms and TOSL party and asset types

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Every Agreement rule must identify assigner and assignee" + "Policy must have exactly one IRI uid" | – | 2 |
| agentodrl-shacl | "Less than 1 values on :permission03->odrl:assigner" + "Less than 1 values on :permission03->odrl:constraint" + "Less than 1 values on :agreement01->odrl:uid" | – | 3 |

## tosl/tosl-openai/openai_06_permission04.ttl (valid)

Permission with only ODRL Core terms and TOSL party and asset types

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Every Agreement rule must identify assigner and assignee" + "Policy must have exactly one IRI uid" | – | 2 |
| agentodrl-shacl | "Less than 1 values on :permission04->odrl:assigner" + "Less than 1 values on :permission04->odrl:constraint" + "Less than 1 values on :agreement01->odrl:uid" | – | 3 |

## tosl/tosl-openai/openai_07_liability01.ttl (valid)

Obligation with the TOSL action tosl:consent and the TOSL leftOperand tosl:consentType

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Every Agreement rule must identify assigner and assignee" + "Policy must have exactly one IRI uid" | – | 2 |
| agentodrl-shacl | "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :agreement01->odrl:uid" | – | 2 |

## tosl/tosl-openai/openai_08_permission05.ttl (valid)

Permission with a refinement on odrl:payAmount

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Every Agreement rule must identify assigner and assignee" + "Permission must have at least one IRI action" + "Policy must have exactly one IRI uid" | – | 3 |
| agentodrl-shacl | "Less than 1 values on :permission05->odrl:assigner" + "Less than 1 values on :permission05->odrl:constraint" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :agreement01->odrl:uid" | – | 4 |

## tosl/tosl-openai/openai_09_permission06.ttl (valid)

Permission with a refinement on the TOSL leftOperand tosl:compliance

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Every Agreement rule must identify assigner and assignee" + "Permission must have at least one IRI action" + "Policy must have exactly one IRI uid" | – | 3 |
| agentodrl-shacl | "Less than 1 values on :permission06->odrl:assigner" + "Less than 1 values on :permission06->odrl:constraint" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :agreement01->odrl:uid" | – | 4 |

## tosl/tosl-openai/openai_10_permission07.ttl (valid)

Permission with a refinement on the TOSL leftOperand tosl:justification

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Every Agreement rule must identify assigner and assignee" + "Permission must have at least one IRI action" + "Policy must have exactly one IRI uid" | – | 3 |
| agentodrl-shacl | "Less than 1 values on :permission07->odrl:assigner" + "Less than 1 values on :permission07->odrl:constraint" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :agreement01->odrl:uid" | – | 4 |

## tosl/tosl-openai/openai_11_liability02.ttl (valid)

Obligation with the TOSL action tosl:consent and the TOSL leftOperand tosl:consentType

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Every Agreement rule must identify assigner and assignee" + "Policy must have exactly one IRI uid" | – | 2 |
| agentodrl-shacl | "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :agreement01->odrl:uid" | – | 2 |

## tosl/tosl-openai/openai_12_permission08.ttl (valid)

Permission with a refinement on odrl:purpose and a duty with the TOSL action tosl:evaluate

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Every Agreement rule must identify assigner and assignee" + "Permission must have at least one IRI action" + "Policy must have exactly one IRI uid" | – | 3 |
| agentodrl-shacl | "Less than 1 values on :permission08->odrl:assigner" + "Less than 1 values on :permission08->odrl:constraint" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :agreement01->odrl:uid" | – | 4 |

## tosl/tosl-openai/openai_13_permission09.ttl (valid)

Permission with a refinement on the TOSL leftOperand tosl:compliance

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Every Agreement rule must identify assigner and assignee" + "Permission must have at least one IRI action" + "Policy must have exactly one IRI uid" | – | 3 |
| agentodrl-shacl | "Less than 1 values on :permission09->odrl:assigner" + "Less than 1 values on :permission09->odrl:constraint" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :agreement01->odrl:uid" | – | 4 |

## tosl/tosl-openai/openai_14_permission10.ttl (valid)

Permission with a constraint on odrl:event and duties to inform and compensate

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Every Agreement rule must identify assigner and assignee" + "Policy must have exactly one IRI uid" | – | 2 |
| agentodrl-shacl | "Less than 1 values on :permission10->odrl:assigner" + "Less than 1 values on :permission10->odrl:constraint" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :agreement01->odrl:uid" | – | 4 |

## tosl/tosl-openai/openai_15_permission11.ttl (valid)

Permission with a constraint on the TOSL leftOperand tosl:compliance

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Every Agreement rule must identify assigner and assignee" + "Policy must have exactly one IRI uid" | – | 2 |
| agentodrl-shacl | "Less than 1 values on :permission11->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :agreement01->odrl:uid" + "Less than 1 values on :serviceCredits->odrl:uid" | – | 4 |

## tosl/tosl-openai/openai_16_permission12.ttl (valid)

Permission with the TOSL action tosl:terminate and a constraint on odrl:elapsedTime

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Every Agreement rule must identify assigner and assignee" + "Policy must have exactly one IRI uid" | – | 2 |
| agentodrl-shacl | "Less than 1 values on :permission12->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :agreement01->odrl:uid" | – | 3 |

## tosl/tosl-openai/openai_17_permission13.ttl (valid)

Permission with the TOSL action tosl:terminate

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Every Agreement rule must identify assigner and assignee" + "Policy must have exactly one IRI uid" | – | 2 |
| agentodrl-shacl | "Less than 1 values on :permission13->odrl:assigner" + "Less than 1 values on :permission13->odrl:constraint" + "Less than 1 values on :agreement01->odrl:uid" | – | 3 |

## tosl/tosl-openai/openai_18_permission14.ttl (valid)

Permission to modify with a constraint on odrl:delayPeriod and a duty to inform

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Every Agreement rule must identify assigner and assignee" + "Policy must have exactly one IRI uid" | – | 2 |
| agentodrl-shacl | "Less than 1 values on :permission14->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :agreement01->odrl:uid" | – | 3 |

## tosl/tosl-openai/openai_19_permission15.ttl (valid)

Permission with the TOSL action tosl:terminate

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Every Agreement rule must identify assigner and assignee" + "Policy must have exactly one IRI uid" | – | 2 |
| agentodrl-shacl | "Less than 1 values on :permission15->odrl:assigner" + "Less than 1 values on :permission15->odrl:constraint" + "Less than 1 values on :agreement01->odrl:uid" | – | 3 |

## tosl/tosl-openai/openai_20_permission16.ttl (valid)

Permission with the TOSL action tosl:terminate and constraints on odrl:elapsedTime and tosl:consumerResidentCountry

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Every Agreement rule must identify assigner and assignee" + "Policy must have exactly one IRI uid" | – | 2 |
| agentodrl-shacl | "Less than 1 values on :permission16->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "The Constraint must have at least one 'odrl:leftOperand' of type 'odrl:Operand'." + "The Constraint must have at least one 'odrl:operator' of type 'odrl:Operator'." + "The Constraint must have at least one 'odrl:rightOperand' of type 'rdfs:Literal'." + "Less than 1 values on :agreement01->odrl:uid" | – | 6 |

## tosl/tosl-openai/openai_21_permission17.ttl (valid)

Permission with the TOSL action tosl:terminate and a constraint on tosl:justification

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Every Agreement rule must identify assigner and assignee" + "Policy must have exactly one IRI uid" | – | 2 |
| agentodrl-shacl | "Less than 1 values on :permission17->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :agreement01->odrl:uid" | – | 3 |

## tosl/tosl-openai/openai_22_permission18.ttl (valid)

Permission with the TOSL action tosl:terminate and a constraint on tosl:justification. The rightOperand :legalRequirement is defined in the policy, which is allowed

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Every Agreement rule must identify assigner and assignee" + "Policy must have exactly one IRI uid" | – | 2 |
| agentodrl-shacl | "Less than 1 values on :permission18->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :agreement01->odrl:uid" | – | 3 |

## tosl/tosl-openai/openai_23_permission19.ttl (valid)

Permission with the TOSL action tosl:terminate and a constraint on tosl:justification. The rightOperand :riskOrHarm is defined in the policy, which is allowed

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Every Agreement rule must identify assigner and assignee" + "Policy must have exactly one IRI uid" | – | 2 |
| agentodrl-shacl | "Less than 1 values on :permission19->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :agreement01->odrl:uid" | – | 3 |

## tosl/tosl-openai/openai_24_permission20.ttl (invalid)

:hasPaidAccount is typed as odrl:LeftOperand in the policy, but it is not in the TOSL profile

Expected errors: "Unknown leftOperand"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | 0 of 1 (missing: Unknown leftOperand) | 0 |
| odrlapi | – | 0 of 1 (missing: Unknown leftOperand) | 0 |
| odrl-multi-agent-shacl | "Every Agreement rule must identify assigner and assignee" + "Policy must have exactly one IRI uid" | 0 of 1 (missing: Unknown leftOperand) | 2 |
| agentodrl-shacl | "Less than 1 values on :permission20->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "The Constraint must have at least one 'odrl:leftOperand' of type 'odrl:Operand'." + "The Constraint must have at least one 'odrl:operator' of type 'odrl:Operator'." + "The Constraint must have at least one 'odrl:rightOperand' of type 'rdfs:Literal'." + "Less than 1 values on :agreement01->odrl:uid" | 0 of 1 (missing: Unknown leftOperand) | 6 |

## tosl/tosl-openai/openai_25_permission21.ttl (valid)

Permission with the TOSL action tosl:remove and a constraint on tosl:justification. The rightOperand :riskOrHarm is defined in the policy, which is allowed

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Every Agreement rule must identify assigner and assignee" + "Policy must have exactly one IRI uid" | – | 2 |
| agentodrl-shacl | "Less than 1 values on :permission21->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :agreement01->odrl:uid" | – | 3 |

## tosl/tosl-openai/openai_26_permission22.ttl (valid)

Permission with the TOSL action tosl:appeal

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Every Agreement rule must identify assigner and assignee" + "Policy must have exactly one IRI uid" | – | 2 |
| agentodrl-shacl | "Less than 1 values on :permission22->odrl:assigner" + "Less than 1 values on :permission22->odrl:constraint" + "Less than 1 values on :agreement01->odrl:uid" | – | 3 |

## tosl/tosl-openai/openai_27_liability03.ttl (valid)

Obligation with the TOSL action tosl:consent and the TOSL leftOperand tosl:consentType

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Every Agreement rule must identify assigner and assignee" + "Policy must have exactly one IRI uid" | – | 2 |
| agentodrl-shacl | "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :agreement01->odrl:uid" | – | 2 |

## tosl/tosl-openai/openai_28_liability04.ttl (valid)

Obligation with the TOSL action tosl:consent and the TOSL leftOperand tosl:consentType. The policy uses tosl:limitationOfLiability, a property of the TOSL profile

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Policies must be identified by an IRI." | – | 1 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Every Agreement rule must identify assigner and assignee" + "Policy must have exactly one IRI uid" | – | 2 |
| agentodrl-shacl | "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :agreement01->odrl:uid" | – | 2 |

## tosl/tosl-openai/openai_29_liability05.ttl (valid)

Obligation with the TOSL action tosl:consent and the TOSL leftOperand tosl:consentType. The policy uses tosl:liability, a property of the TOSL profile

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Policies must be identified by an IRI." | – | 1 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Every Agreement rule must identify assigner and assignee" + "Policy must have exactly one IRI uid" | – | 2 |
| agentodrl-shacl | "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :agreement01->odrl:uid" | – | 2 |

## tosl/tosl-openai/openai_30_permission23.ttl (valid)

Permission to inform with a constraint on odrl:deliveryChannel

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Every Agreement rule must identify assigner and assignee" + "Policy must have exactly one IRI uid" | – | 2 |
| agentodrl-shacl | "Less than 1 values on :permission23->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :disputeResolution->odrl:uid" + "Less than 1 values on :agreement01->odrl:uid" | – | 4 |

## tosl/tosl-openai/openai_31_litigation01.ttl (valid)

Obligation with the TOSL action tosl:consent and the TOSL leftOperand tosl:consentType. The policy uses tosl:onDispute, a property of the TOSL profile

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Policies must be identified by an IRI." | – | 1 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Every Agreement rule must identify assigner and assignee" + "Policy must have exactly one IRI uid" | – | 2 |
| agentodrl-shacl | "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :agreement01->odrl:uid" | – | 2 |

## tosl/tosl-openai/openai_32_litigation02.ttl (valid)

Obligation with the TOSL action tosl:consent and the TOSL leftOperand tosl:consentType. The policy uses tosl:onDispute, a property of the TOSL profile

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Policies must be identified by an IRI." | – | 1 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Every Agreement rule must identify assigner and assignee" + "Policy must have exactly one IRI uid" | – | 2 |
| agentodrl-shacl | "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :agreement01->odrl:uid" | – | 2 |

## tosl/tosl-openai/openai_33_permission24.ttl (valid)

Permission with the TOSL action tosl:claim and a constraint on odrl:deliveryChannel

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Every Agreement rule must identify assigner and assignee" + "Policy must have exactly one IRI uid" | – | 2 |
| agentodrl-shacl | "Less than 1 values on :permission24->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :infringIPRight->odrl:uid" + "Less than 1 values on :agreement01->odrl:uid" | – | 4 |

## tosl/tosl-openai/openai_34_prohibition02.ttl (valid)

Prohibition with the TOSL action tosl:assign

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Every Agreement rule must identify assigner and assignee" + "Policy must have exactly one IRI uid" | – | 2 |
| agentodrl-shacl | "Less than 1 values on :prohibition02->odrl:assigner" + "Less than 1 values on :prohibition02->odrl:constraint" + "Less than 1 values on :agreement01->odrl:uid" | – | 3 |

## tosl/tosl-openai/openai_35_permission25.ttl (valid)

Permission with the TOSL action tosl:assign

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Every Agreement rule must identify assigner and assignee" + "Policy must have exactly one IRI uid" | – | 2 |
| agentodrl-shacl | "Less than 1 values on :permission25->odrl:assigner" + "Less than 1 values on :permission25->odrl:constraint" + "Less than 1 values on :agreement01->odrl:uid" | – | 3 |

## tosl/tosl-openai/openai_36_permission26.ttl (valid)

Permission with two targets, it is split into one rule for each target

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | "Agreements must have an assigner and an assignee" + "Agreement must have an assigner and an assignee, either directly or on its rules" | – | 2 |
| odrl-multi-agent-shacl | "Every Agreement rule must identify assigner and assignee" + "Policy must have exactly one IRI uid" | – | 2 |
| agentodrl-shacl | "Less than 1 values on :permission26->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :agreement01->odrl:uid" | – | 3 |

## tosl/tosl-openai/openai_37_prohibition03.ttl (invalid)

The rightOperand of odrl:spatial is a list of strings ("CU", "IR", ...), not IRIs

Expected errors: "rightOperand of odrl:spatial is not an IRI"

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "The rightOperand of odrl:spatial must be an IRI or a list of IRIs." | 1 of 1 | 0 |
| odrlapi | – | 0 of 1 (missing: rightOperand of odrl:spatial is not an IRI) | 0 |
| odrl-multi-agent-shacl | "Every Agreement rule must identify assigner and assignee" + "Policy must have exactly one IRI uid" | 0 of 1 (missing: rightOperand of odrl:spatial is not an IRI) | 2 |
| agentodrl-shacl | "Less than 1 values on :prohibition03->odrl:assigner" + "The Constraint's 'odrl:uid' property is missing or not an IRI." + "The Constraint must have at least one 'odrl:leftOperand' of type 'odrl:Operand'." + "The Constraint must have at least one 'odrl:operator' of type 'odrl:Operator'." + "The Constraint must have at least one 'odrl:rightOperand' of type 'rdfs:Literal'." + "Less than 1 values on :agreement01->odrl:uid" | 0 of 1 (missing: rightOperand of odrl:spatial is not an IRI) | 6 |

## tosl/tosl-openai/openai_38_liability06.ttl (valid)

Obligation with the TOSL action tosl:consent and the TOSL leftOperand tosl:consentType. The policy uses tosl:liability, a property of the TOSL profile

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Policies must be identified by an IRI." | – | 1 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Every Agreement rule must identify assigner and assignee" + "Policy must have exactly one IRI uid" | – | 2 |
| agentodrl-shacl | "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :agreement01->odrl:uid" | – | 2 |

## tosl/tosl-openai/openai_39_obligation02.ttl (valid)

Obligation to compensate with a constraint on tosl:justification

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | – | – | 0 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Every Agreement rule must identify assigner and assignee" + "Policy must have exactly one IRI uid" | – | 2 |
| agentodrl-shacl | "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :agreement01->odrl:uid" | – | 2 |

## tosl/tosl-openai/openai_40_litigation03.ttl (valid)

Obligation with the TOSL action tosl:consent and the TOSL leftOperand tosl:consentType. The policy uses tosl:onDispute, a property of the TOSL profile

Expected errors: none

| Validator | Messages | Expected errors found | Other errors |
|---|---|---|---|
| odrl-validator | "Policies must be identified by an IRI." | – | 1 |
| odrlapi | – | – | 0 |
| odrl-multi-agent-shacl | "Every Agreement rule must identify assigner and assignee" + "Policy must have exactly one IRI uid" | – | 2 |
| agentodrl-shacl | "The Constraint's 'odrl:uid' property is missing or not an IRI." + "Less than 1 values on :agreement01->odrl:uid" | – | 2 |

