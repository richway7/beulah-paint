// Beulah Paint — early-stage starter code.
// No stable API, catalogue, or pricing yet; scope will be defined in public.

export const project = {
  name: 'Beulah Paint',
  version: '0.1.0',
  status: 'early-stage',
};

export function hello() {
  return `${project.name} ${project.version} (${project.status})`;
}

if (typeof process !== 'undefined' && import.meta.url === `file://${process.argv[1]}`) {
  console.log(hello());
}
