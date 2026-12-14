# Validates every policy (.ttl) in the dataset folder with the SHACL shapes of ODRL-Engine
# and writes the results to evaluation/results/odrl-engine-shacl.csv, in the same format as odrl-validator.csv.
# The validation is the same as validate_SHACL in validate.py of ODRL-Engine (pyshacl, inference="rdfs",
# with the ODRL ontology ODRL22.ttl as ont_graph), with the shapes as they are.
# Run setup.sh first.
# Usage, from the root of this repository: validators/odrl-engine-shacl/.venv/bin/python validators/odrl-engine-shacl/run.py
import csv
from pathlib import Path

from pyshacl import validate
from rdflib import Graph, RDF
from rdflib.namespace import SH

ROOT = Path(__file__).resolve().parents[2]
DIR = Path(__file__).parent
one_line = lambda text: ' '.join(str(text).split())

shapes = Graph().parse(DIR / 'odrl-shacl.ttl', format='turtle')
ontology = Graph().parse(DIR / 'ODRL22.ttl', format='turtle')

files = sorted(p.relative_to(ROOT / 'dataset').as_posix() for p in (ROOT / 'dataset').rglob('*.ttl'))
rows = []
for file in files:
    violations = warnings = 0
    messages = []
    try:
        # The same base IRI as odrl-validator, for the policies with relative IRIs.
        data = Graph().parse(ROOT / 'dataset' / file, format='turtle', publicID='http://example.com/')
        _, report, _ = validate(data, shacl_graph=shapes, ont_graph=ontology, inference='rdfs',
                                abort_on_first=False, meta_shacl=False, debug=False)
        for r in report.subjects(RDF.type, SH.ValidationResult):
            message = one_line(next(report.objects(r, SH.resultMessage), 'ODRL shape violation'))
            if next(report.objects(r, SH.resultSeverity), SH.Violation) == SH.Violation:
                violations += 1
                messages.append(f'Violation: {message}')
            else:
                warnings += 1
                messages.append(f'Warning: {message}')
    except Exception as error:
        violations = 1
        messages = [f'Error: {one_line(error)}']
    valid = violations == 0
    rows.append([file, str(valid).lower(), violations, warnings, 0, ' | '.join(messages)])
    print(f"{file}: {'valid' if valid else 'NOT valid'}")

with open(ROOT / 'evaluation' / 'results' / 'odrl-engine-shacl.csv', 'w', newline='') as out:
    writer = csv.writer(out, lineterminator='\n')
    writer.writerow(['file', 'valid', 'violations', 'warnings', 'conflicts', 'messages'])
    writer.writerows(rows)
