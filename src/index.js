// Beulah Paint — early-stage starter code.
// No stable API, catalogue, or pricing yet; scope will be defined in public.

export const project = {
  name: 'Beulah Paint',
  version: '0.1.0',
  status: 'early-stage',
  repository: 'https://github.com/richway7/beulah-paint',
  website: 'https://richway7.github.io/beulah-paint/',
};

export function hello() {
  return `${project.name} ${project.version} (${project.status})`;
}

export function status() {
  return {
    ...project,
    stable: false,
    message: 'Early-stage pre-release; no stable API, catalogue, pricing, or verified metrics yet.',
  };
}

export function help() {
  return [
    hello(),
    '',
    'Usage: node src/index.js [--help|--version|--status]',
    '',
    'Options:',
    '  --help     Show this help',
    '  --version  Show version',
    '  --status   Show project status as JSON',
  ].join('\n');
}

export function run(argv = []) {
  if (argv.includes('--help') || argv.includes('-h')) return help();
  if (argv.includes('--version') || argv.includes('-v')) return project.version;
  if (argv.includes('--status')) return JSON.stringify(status(), null, 2);
  return hello();
}

if (typeof process !== 'undefined' && import.meta.url === `file://${process.argv[1]}`) {
  console.log(run(process.argv.slice(2)));
}
