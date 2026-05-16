export function generateBibTeX(entry: any) {
  const id = entry.id || entry.name.toLowerCase().replace(/ /g, '-');
  return `@misc{${id},
  author = {${entry.name}},
  title = {${entry.contribution || entry.title}},
  year = {${entry.birthYear || entry.year || 'n.d.'}},
  note = {${entry.citation}}
}`;
}

export function generateRIS(entry: any) {
  return `TY  - GEN
AU  - ${entry.name}
TI  - ${entry.contribution || entry.title}
PY  - ${entry.birthYear || entry.year || ''}
N1  - ${entry.citation}
ER  - `;
}
