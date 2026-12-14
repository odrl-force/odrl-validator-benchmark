// Compares what each validator says with the expected.json files in dataset/.
// RQ1: does the validator tell valid and invalid policies apart?
// RQ2: in which categories does it work well, and in which does it fail? (F1 score for each category)
// Output in evaluation/results/: summary.md, errors.md, heatmap.svg and comparison.csv.
// Usage: node evaluation/evaluate.mjs [--out folder] [--exclude folder] [folder ...]
// For example: node evaluation/evaluate.mjs odrlapi-samples. Without folders, it uses all of them.
// --exclude leaves a folder out, for example: node evaluation/evaluate.mjs --exclude odrl-validator-test-suite

import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'fs';
import { dirname, join, resolve } from 'path';

const ROOT = join(import.meta.dirname, '..');
const DATASET = join(ROOT, 'dataset');
const RESULTS = join(import.meta.dirname, 'results');
const args = process.argv.slice(2);
const outIndex = args.indexOf('--out');
const OUT = outIndex === -1 ? RESULTS : resolve(args.splice(outIndex, 2)[1]);
mkdirSync(OUT, { recursive: true });
const excludeIndex = args.indexOf('--exclude');
const EXCLUDED = excludeIndex === -1 ? [] : [ args.splice(excludeIndex, 2)[1].replace(/\/$/, '') ];
const VALIDATORS = [ 'odrl-validator', 'odrlapi', 'odrl-multi-agent-shacl', 'agentodrl-shacl', 'odrl-engine-shacl' ];

// Reads a CSV file
function readCsv(path) {
    const [ header, ...lines ] = readFileSync(path, 'utf8').trim().split('\n');
    const keys = header.split(',');
    return lines.map((line) => {
        const values = [ ...line.matchAll(/("(?:[^"]|"")*"|[^,]*)(,|$)/g) ].map((m) => m[1].replace(/^"|"$/g, '').replaceAll('""', '"'));
        return Object.fromEntries(keys.map((key, i) => [ key, values[i] ]));
    });
}

// STEP 0: 
// Reads the expected.json files from dataset folder
// Reads the results .csv per validator 

const FOLDERS = args.map((f) => f.replace(/\/$/, ''));
const expected = [];
for (const path of readdirSync(DATASET, { recursive: true }).filter((f) => f.endsWith('expected.json')).sort()) {
    const group = dirname(path);
    if (FOLDERS.length && !FOLDERS.some((f) => group === f || group.startsWith(`${f}/`))) continue;
    if (EXCLUDED.some((f) => group === f || group.startsWith(`${f}/`))) continue;
    const text = readFileSync(join(DATASET, path), 'utf8');
    if (!text.trim()) {
        console.warn(`Skipped ${path}: it is empty`);
        continue;
    }
    for (const e of JSON.parse(text)) {
        expected.push({ ...e, group, file: `${group}/${e.file}` });
    }
}
const groups = [ ...new Set(expected.map((e) => e.group)) ];
const results = Object.fromEntries(VALIDATORS.map((v) => [ v, Object.fromEntries(readCsv(join(RESULTS, `${v}.csv`)).map((r) => [ r.file, r ])) ]));

// STEP 1:
// Invalid means at least one violation. Warnings and conflicts do not count.

const verdict = (v, file) => (results[v][file]?.valid === 'true' ? 'valid' : 'invalid');
// conflicts.
const reportsConflict = (v, file) => Number(results[v][file]?.conflicts) > 0;

// STEP 2:
// The error messages of a policy
const messages = (v, file) => [ ...new Set(allMessages(v, file)) ];
function allMessages(v, file) {
    const r = results[v][file];
    if (!r) return [];
    if (v === 'odrlapi') {
        if (r.valid === 'true') return [];
        return r.text.split('\\n').map((m) => m.trim().replace(/^(not valid\.\s*)?(warning\.\s*)?/i, '')).filter(Boolean);
    }
    return r.messages.split(' | ').filter((m) => /^(Violation|Error): /.test(m)).map((m) => m.replace(/^(Violation|Error): /, ''));
}

// translation.json maps each message to our errors. 
const translation = JSON.parse(readFileSync(join(import.meta.dirname, 'translation.json'), 'utf8'));
const translate = (v, m) => translation[v].find((rule) => new RegExp(rule.message).test(m));
const knownErrors = new Set(Object.values(translation).flat().flatMap((rule) => rule.errors ?? []));

// For each policy and validator: errors found and other
const rows = expected.map((e) => {
    const row = { e, v: {} };
    for (const v of VALIDATORS) {
        const found = new Set();
        const other = [];
        const shown = [];
        const untranslated = [];
        for (const m of messages(v, e.file)) {
            const rule = translate(v, m);
            if (rule?.skip) continue;
            shown.push(m);
            if (!rule) {
                untranslated.push(m);
                other.push(m);
                continue;
            }
            const hit = rule.errors.find((error) => e.expected.validationResults.includes(error));
            if (hit) {
                found.add(hit);
            } else {
                other.push(m);
            }
        }
        row.v[v] = { verdict: verdict(v, e.file), found, other, shown, untranslated, conflict: reportsConflict(v, e.file) };
    }
    return row;
});

// Warnings in the terminal: missing results, expected errors with no rule, and messages with no rule.
for (const v of VALIDATORS) {
    const missing = expected.filter((e) => !results[v][e.file]).map((e) => e.file);
    if (missing.length) console.warn(`${v}: no result for ${missing.length} policies, for example ${missing[0]}. Run the validators again.`);
}
const unknown = [ ...new Set(expected.flatMap((e) => e.expected.validationResults).filter((error) => !knownErrors.has(error))) ];
if (unknown.length) console.warn(`Expected errors that are not in translation.json:\n${unknown.map((error) => `  - ${error}`).join('\n')}`);
const untranslated = [ ...new Set(rows.flatMap((r) => VALIDATORS.flatMap((v) => r.v[v].untranslated.map((m) => `${v}: ${m}`)))) ];
if (untranslated.length) console.warn(`Messages with no translation in translation.json:\n${untranslated.map((m) => `  - ${m}`).join('\n')}`);

const ratio = (a, b) => (b === 0 ? '–' : (a / b).toFixed(2));
const isInvalid = (r) => !r.e.expected.valid;


// STEP 3: validation categories 
// The categories of expected.json are grouped in these columns.
const COLUMNS = { Policy: 'Core', Rule: 'Core', Action: 'Core', Constraint: 'Core', Party: 'Core', Asset: 'Core', Normalization: 'Normalization',
    'Constraint compatibility': 'Constraints', Profile: 'Profiles', Inconsistency: 'Conflicts', Syntax: 'Syntax' };
const columnOf = (r) => COLUMNS[r.e.category] ?? 'No category';
const columns = [ 'Core', 'Normalization', 'Constraints', 'Profiles', 'Conflicts', 'Syntax' ];
if (rows.some((r) => columnOf(r) === 'No category')) columns.push('No category');

// STEP 4:
// Summary.md contextualization
const invalidCount = rows.filter(isInvalid).length;
const validCount = rows.length - invalidCount;
const allErrors = rows.flatMap((r) => r.e.expected.validationResults);
const requirements = new Set(rows.flatMap((r) => r.e.requirements ?? []));
const count = (list) => `${list.filter(isInvalid).length} / ${list.filter((r) => !isInvalid(r)).length}`;
const lines = [ '# Summary', '',
    `We validated ${expected.length} policies from \`dataset/\` (${groups.join(', ')}).`,
    ...(EXCLUDED.length ? [ `These results leave out ${EXCLUDED.join(', ')}.` ] : []),
    'A validator rejects a policy when it gives at least one violation. Warnings and conflicts are not counted here.', '',
    '## Dataset', '',
    `There are ${rows.length} policies: ${invalidCount} invalid and ${validCount} valid.`,
    `The invalid policies have ${allErrors.length} expected errors in total, because some of them have more than one error. There are ${new Set(allErrors).size} different kinds of errors.`,
    `The policies test ${requirements.size} requirements of the [list of requirements](https://github.com/odrl-force/odrl-validator/blob/main/docs/Requirements.md).`,
    `Policies with a conflict between rules: ${rows.filter((r) => r.e.expected.conflicts.length > 0).length}.`, '',
    'Number of policies in each folder and category (invalid / valid):', '',
    `| Folder | Policies | ${columns.join(' | ')} |`, `|---|---|${columns.map(() => '---|').join('')}` ];
for (const g of groups) {
    const list = rows.filter((r) => r.e.group === g);
    lines.push(`| ${g} | ${list.length} | ${columns.map((c) => count(list.filter((r) => columnOf(r) === c))).join(' | ')} |`);
}
lines.push(`| **Total** | **${rows.length}** | ${columns.map((c) => `**${count(rows.filter((r) => columnOf(r) === c))}**`).join(' | ')} |`, '',
    'The columns group these categories of expected.json: Core is Policy, Rule, Action, Constraint, Party and Asset; Constraints is Constraint compatibility; Profiles is Profile; Conflicts is Inconsistency.', '');

// RQ1: TP, FN, FP and TN. Invalid is the positive class.
lines.push('## RQ1. Detection', '',
    'How good is each validator at telling apart valid and invalid policies? We take the invalid policies as the positive class:', '',
    `- TP: invalid policy that the validator rejects`,
    `- FN: invalid policy that the validator accepts`,
    `- FP: valid policy that the validator rejects`,
    `- TN: valid policy that the validator accepts`, '',
    `So TP + FN = ${invalidCount} (the invalid policies) and FP + TN = ${validCount} (the valid policies).`, '',
    '| Validator | TP | FN | FP | TN | Precision | Recall | F1 | Balanced accuracy |', '|---|---|---|---|---|---|---|---|---|');
const matrix = {};
for (const v of VALIDATORS) {
    const tp = rows.filter((r) => isInvalid(r) && r.v[v].verdict === 'invalid').length;
    const fn = rows.filter((r) => isInvalid(r) && r.v[v].verdict === 'valid').length;
    const fp = rows.filter((r) => !isInvalid(r) && r.v[v].verdict === 'invalid').length;
    const tn = rows.filter((r) => !isInvalid(r) && r.v[v].verdict === 'valid').length;
    const precision = tp / (tp + fp);
    const recall = tp / (tp + fn);
    const f1 = (2 * precision * recall) / (precision + recall);
    const balanced = (recall + tn / (tn + fp)) / 2;
    matrix[v] = { tp, fn, fp, tn };
    lines.push(`| ${v} | ${tp} | ${fn} | ${fp} | ${tn} | ${ratio(tp, tp + fp)} | ${ratio(tp, tp + fn)} | ${Number.isFinite(f1) ? f1.toFixed(2) : '–'} | ${Number.isFinite(balanced) ? balanced.toFixed(2) : '–'} |`);
}
lines.push('',
    '- Precision = TP / (TP + FP): when the validator says invalid, how often it is right. Low precision means many false alarms.',
    '- Recall = TP / (TP + FN): how many of the invalid policies it finds. Low recall means that many errors are missed.',
    '- Balanced accuracy = (TP / (TP + FN) + TN / (TN + FP)) / 2: the mean of the hits in invalid and in valid policies. 1 is perfect and 0.5 is like tossing a coin.');

// RQ1: the right reason means that the validator gives one of the expected errors.
lines.push('', '### Rejected for the right reason', '',
    'Sometimes a validator rejects an invalid policy, but because of a different error. In this table a policy only counts if the validator gives one of the errors we expected.',
    'To compare them, we map the messages of each validator to our errors with `evaluation/translation.json`. You can see the errors of every policy in [errors.md](errors.md).', '',
    `- Invalid policies rejected: the TP of the table above, out of the ${invalidCount} invalid policies.`,
    `- Rejected for the right reason: invalid policies where the validator gives at least one of the expected errors.`,
    `- Expected errors found: here we count errors, not policies. The ${invalidCount} invalid policies have ${allErrors.length} expected errors.`,
    '- Other errors: messages that are not one of the expected errors, in all the policies (also in the valid ones).', '',
    '| Validator | Invalid policies rejected | Rejected for the right reason | Expected errors found | Other errors |', '|---|---|---|---|---|');
const invalidRows = rows.filter(isInvalid);
const expectedErrors = rows.reduce((n, r) => n + r.e.expected.validationResults.length, 0);
for (const v of VALIDATORS) {
    const rejected = invalidRows.filter((r) => r.v[v].verdict === 'invalid');
    lines.push(`| ${v} | ${rejected.length}/${invalidRows.length} | ${rejected.filter((r) => r.v[v].found.size > 0).length}/${invalidRows.length} | `
        + `${rows.reduce((n, r) => n + r.v[v].found.size, 0)}/${expectedErrors} | ${rows.reduce((n, r) => n + r.v[v].other.length, 0)} |`);
}

// RQ1: the labels of the people who wrote the policies (originalLabel), in the folders that have them.
const labelled = (g) => rows.filter((r) => r.e.group === g && [ 'valid', 'invalid' ].includes(r.e.originalLabel));
const labelGroups = groups.filter((g) => labelled(g).length > 0);
if (labelGroups.length) {
    const theirs = (r) => r.e.originalLabel === 'valid';
    lines.push('', '### Original labels', '',
        'Some policies come with a label (valid or invalid) from the people who wrote them: `originalLabel` in expected.json.',
        'Our expected results do not always agree with these labels. These tables only count the policies with an original label.', '',
        '| Folder | Policies with an original label | Same label as ours | Valid for them, invalid for us | Invalid for them, valid for us |', '|---|---|---|---|---|');
    for (const g of labelGroups) {
        const list = labelled(g);
        lines.push(`| ${g} | ${list.length} | ${list.filter((r) => theirs(r) === r.e.expected.valid).length} | `
            + `${list.filter((r) => theirs(r) && !r.e.expected.valid).length} | ${list.filter((r) => !theirs(r) && r.e.expected.valid).length} |`);
    }
    lines.push('', 'Policies that each validator gets right with the original labels and with our labels:', '',
        `| Validator | ${labelGroups.map((g) => `${g}, original labels | ${g}, our labels`).join(' | ')} |`, `|---|${labelGroups.map(() => '---|---|').join('')}`);
    for (const v of VALIDATORS) {
        const right = (list, isValid) => list.filter((r) => (r.v[v].verdict === 'valid') === isValid(r)).length;
        lines.push(`| ${v} | ${labelGroups.map((g) => {
            const list = labelled(g);
            return `${right(list, theirs)}/${list.length} | ${right(list, (r) => r.e.expected.valid)}/${list.length}`;
        }).join(' | ')} |`);
    }

    // The table of RQ1, with the original labels instead of ours, for all the policies with an original label.
    const all = labelGroups.flatMap(labelled);
    lines.push('', `The table of RQ1 with the original labels, for the ${all.length} policies with an original label `
        + `(${all.filter((r) => !theirs(r)).length} invalid and ${all.filter(theirs).length} valid for their authors):`, '',
        '| Validator | TP | FN | FP | TN | Precision | Recall | F1 | Balanced accuracy |', '|---|---|---|---|---|---|---|---|---|');
    for (const v of VALIDATORS) {
        const rejects = (r) => r.v[v].verdict === 'invalid';
        const tp = all.filter((r) => !theirs(r) && rejects(r)).length;
        const fn = all.filter((r) => !theirs(r) && !rejects(r)).length;
        const fp = all.filter((r) => theirs(r) && rejects(r)).length;
        const tn = all.filter((r) => theirs(r) && !rejects(r)).length;
        const f1 = (2 * tp) / (2 * tp + fn + fp);
        const balanced = (tp / (tp + fn) + tn / (tn + fp)) / 2;
        lines.push(`| ${v} | ${tp} | ${fn} | ${fp} | ${tn} | ${ratio(tp, tp + fp)} | ${ratio(tp, tp + fn)} | `
            + `${Number.isFinite(f1) ? f1.toFixed(2) : '–'} | ${Number.isFinite(balanced) ? balanced.toFixed(2) : '–'} |`);
    }
}

// RQ2: F1 for each column. TP = invalid policy rejected for the right reason, FN = the other invalid policies,
// FP = valid policy rejected. In Conflicts we count conflicts: TP = expected and found, FN = expected but not found,
// FP = found but not expected.
const cells = Object.fromEntries(VALIDATORS.map((v) => [ v, Object.fromEntries(columns.map((c) => {
    if (c === 'Conflicts') {
        const withConflict = (r) => r.e.expected.conflicts.length > 0;
        return [ c, {
            tp: rows.filter((r) => withConflict(r) && r.v[v].conflict).length,
            fn: rows.filter((r) => withConflict(r) && !r.v[v].conflict).length,
            fp: rows.filter((r) => !withConflict(r) && r.v[v].conflict).length,
        } ];
    }
    const list = rows.filter((r) => columnOf(r) === c);
    const tp = list.filter((r) => isInvalid(r) && r.v[v].verdict === 'invalid' && r.v[v].found.size > 0).length;
    return [ c, {
        tp,
        fn: list.filter(isInvalid).length - tp,
        fp: list.filter((r) => !isInvalid(r) && r.v[v].verdict === 'invalid').length,
    } ];
})) ]));
const f1 = ({ tp, fn, fp }) => (tp + fn + fp === 0 ? null : (2 * tp) / (2 * tp + fn + fp));

lines.push('', '## RQ2. Coverage', '',
    'In which categories each validator works well and in which it fails? For each category we calculate the F1 score, 2·TP / (2·TP + FN + FP), where:', '',
    '- TP: invalid policy rejected for the right reason (the validator gives one of the expected errors)',
    '- FN: invalid policy accepted, or rejected for another reason',
    '- FP: valid policy rejected', '',
    'For Conflicts, TP is an expected conflict that the validator finds, FN an expected conflict that it does not find, and FP a conflict found in a policy without conflicts.',
    'Each column only counts the policies of its category (see the dataset table), so TP + FN is the number of invalid policies of the category.',
    'With few invalid policies in a category, one more hit or miss changes the score a lot.',
    'The score goes from 0 (worst) to 1 (best). A "–" means that there are no policies in that category.', '',
    `| Validator | ${columns.join(' | ')} |`, `|---|${columns.map(() => '---|').join('')}`);
const cellText = (c) => (f1(c) === null ? '–' : `${f1(c).toFixed(2)} (TP ${c.tp}, FN ${c.fn}, FP ${c.fp})`);
for (const v of VALIDATORS) lines.push(`| ${v} | ${columns.map((c) => cellText(cells[v][c])).join(' | ')} |`);
lines.push('', '![F1 score by category](heatmap.svg)');

// RQ3: the time of each validator, from times.csv (run-benchmark.sh writes it). Without this file there is no RQ3 section.
const timesPath = join(RESULTS, 'times.csv');
if (existsSync(timesPath)) {
    lines.push('', '## RQ3. Performance', '',
        'How long does the validation take? This is the total time of each validator for all the policies, and the mean time per policy.',
        'It includes the start of each validator, so it is only an approximation.', '',
        '| Validator | Total (s) | Policies | Per policy (s) |', '|---|---|---|---|');
    for (const t of readCsv(timesPath)) {
        lines.push(`| ${t.validator} | ${t.seconds} | ${t.files} | ${(t.seconds / t.files).toFixed(2)} |`);
    }
    lines.push('',
        '- odrl-validator does more work than the other SHACL validators: it normalizes each policy first, it has many more shapes (around 100 node shapes, against 10 in odrl-multi-agent-shacl, 6 in agentodrl-shacl and 15 in odrl-engine-shacl), it adds the shapes of the profiles, and it looks for conflicts with N3 rules.',
        '- odrlapi starts a new Java process for each policy, so most of its time is the start of Java.',
        '- odrl-engine-shacl adds the ODRL ontology to each policy and uses RDFS inference, so it is slower than the other SHACL validators.');
}

// Heatmap of RQ2
const RAMP = [ '#f3f8f6', '#e4f1ec', '#d3e9e1', '#c1e0d6', '#afd6ca', '#9dccbf', '#8bc2b4', '#79b7a8', '#69ac9d', '#5aa192' ];
const rgb = (hex) => [ 1, 3, 5 ].map((i) => parseInt(hex.slice(i, i + 2), 16));
function mix(t) {
    const x = Math.min(Math.max(t, 0), 1) * (RAMP.length - 1);
    const [ a, b ] = [ rgb(RAMP[Math.floor(x)]), rgb(RAMP[Math.ceil(x)]) ];
    return a.map((value, i) => Math.round(value + (b[i] - value) * (x - Math.floor(x))));
}
const color = (t) => `rgb(${mix(t).join(',')})`;
const luminance = (c) => c.map((v) => v / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
    .reduce((sum, v, i) => sum + v * [ 0.2126, 0.7152, 0.0722 ][i], 0);
const inkOn = (t) => (luminance(mix(t)) < 0.15 ? '#ffffff' : '#1f2a28');
const LABEL = 190, W = 130, H = 64, GAP = 6, TOP = 52, LEGEND = 56;
const WIDTH = LABEL + columns.length * W, HEIGHT = TOP + VALIDATORS.length * H + LEGEND;
const svg = [ `<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}" font-family="Helvetica, Arial, sans-serif">`,
    '<rect width="100%" height="100%" fill="#ffffff"/>',
    `<defs><linearGradient id="ramp">${RAMP.map((c, i) => `<stop offset="${i / (RAMP.length - 1)}" stop-color="${c}"/>`).join('')}</linearGradient></defs>` ];
columns.forEach((c, j) => {
    const x = LABEL + j * W + W / 2;
    const list = rows.filter((r) => columnOf(r) === c);
    const positives = c === 'Conflicts' ? rows.filter((r) => r.e.expected.conflicts.length > 0).length : list.filter(isInvalid).length;
    svg.push(`<text x="${x}" y="22" text-anchor="middle" font-size="15" fill="#3d3d3a">${c}</text>`,
        `<text x="${x}" y="40" text-anchor="middle" font-size="11" fill="#7a7a75">${c === 'Conflicts' ? `${positives} with conflicts` : `${positives} invalid · ${list.length - positives} valid`}</text>`);
});
VALIDATORS.forEach((v, i) => {
    const y = TOP + i * H;
    svg.push(`<text x="${LABEL - 12}" y="${y + H / 2 + 5}" text-anchor="end" font-size="15" fill="#1f1f1d">${v}</text>`);
    columns.forEach((c, j) => {
        const cell = cells[v][c];
        const score = f1(cell);
        const fill = score === null ? '#ffffff' : color(score);
        const border = score === null ? ' stroke="#c8c8c3" stroke-dasharray="4 3"' : '';
        const ink = score === null ? '#8a8a85' : inkOn(score);
        const x = LABEL + j * W;
        svg.push(`<rect x="${x + GAP / 2}" y="${y + GAP / 2}" width="${W - GAP}" height="${H - GAP}" rx="6" fill="${fill}"${border}/>`,
            `<text x="${x + W / 2}" y="${y + H / 2}" text-anchor="middle" font-size="17" fill="${ink}">${score === null ? '–' : score.toFixed(2)}</text>`,
            `<text x="${x + W / 2}" y="${y + H / 2 + 17}" text-anchor="middle" font-size="11" fill="${ink}">${score === null ? 'no policies' : `TP ${cell.tp} · FN ${cell.fn} · FP ${cell.fp}`}</text>`);
    });
});
// Legend: the colors from 0 to 1.
const legendX = LABEL + GAP / 2, legendY = TOP + VALIDATORS.length * H + 18, legendW = 260;
svg.push(`<text x="${LABEL - 12}" y="${legendY + 10}" text-anchor="end" font-size="12" fill="#5a5a55">F1 score</text>`,
    `<rect x="${legendX}" y="${legendY}" width="${legendW}" height="12" rx="3" fill="url(#ramp)"/>`,
    ...[ 0, 0.5, 1 ].map((t) => `<text x="${legendX + t * legendW}" y="${legendY + 28}" text-anchor="middle" font-size="11" fill="#5a5a55">${t}</text>`),
    `<rect x="${legendX + legendW + 30}" y="${legendY}" width="18" height="12" rx="3" fill="#ffffff" stroke="#c8c8c3" stroke-dasharray="3 2"/>`,
    `<text x="${legendX + legendW + 54}" y="${legendY + 10}" font-size="11" fill="#5a5a55">no policies</text>`);
svg.push('</svg>');

// errors.md: for each policy, the errors that each validator finds.
const errors = [ '# Errors found by each validator', '',
    'For every policy, which of the expected errors each validator finds and which other errors it gives.',
    'We do not show warnings, or messages that come from another error (see `evaluation/translation.json`).', '' ];
for (const r of rows) {
    const exp = r.e.expected.validationResults;
    errors.push(`## ${r.e.file} (${r.e.expected.valid ? 'valid' : 'invalid'})`, '');
    if (r.e.justification) errors.push(r.e.justification, '');
    errors.push(`Expected errors: ${exp.length ? exp.map((x) => `"${x}"`).join(', ') : 'none'}`, '',
        '| Validator | Messages | Expected errors found | Other errors |', '|---|---|---|---|');
    for (const v of VALIDATORS) {
        const { found, other, shown } = r.v[v];
        const missing = exp.filter((x) => !found.has(x));
        const foundText = exp.length ? `${found.size} of ${exp.length}${missing.length ? ` (missing: ${missing.join(', ')})` : ''}` : '–';
        errors.push(`| ${v} | ${shown.map((m) => `"${m.replaceAll('|', '\\|')}"`).join(' + ') || '–'} | ${foundText} | ${other.length} |`);
    }
    errors.push('');
}

// comparison.csv: one row per policy.
const header = [ 'group', 'file', 'category', 'expected', ...VALIDATORS, ...VALIDATORS.map((v) => `${v} errors found`) ];
const csvRows = rows.map((r) => [ r.e.group, r.e.file, r.e.category ?? '', r.e.expected.valid ? 'valid' : 'invalid',
    ...VALIDATORS.map((v) => r.v[v].verdict), ...VALIDATORS.map((v) => `${r.v[v].found.size}/${r.e.expected.validationResults.length}`) ].join(','));

writeFileSync(join(OUT, 'summary.md'), lines.join('\n') + '\n');
writeFileSync(join(OUT, 'errors.md'), errors.join('\n') + '\n');
writeFileSync(join(OUT, 'heatmap.svg'), svg.join('\n') + '\n');
writeFileSync(join(OUT, 'comparison.csv'), [ header.join(','), ...csvRows ].join('\n') + '\n');
console.log(lines.join('\n'));
console.log(`\nDetails: ${join(OUT, 'summary.md')} and ${join(OUT, 'errors.md')}`);
if (!existsSync(join(RESULTS, 'times.csv'))) console.warn('No times.csv: run run-benchmark.sh to measure the time of each validator.');
