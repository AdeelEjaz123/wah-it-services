import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
const env = { ...process.env };
const runtime = path.resolve('.tools');
if (fs.existsSync(runtime)) {
  const java = fs.readdirSync(runtime).find(name => fs.existsSync(path.join(runtime, name, 'bin', 'java.exe')));
  if (java) env.PATH = path.join(runtime, java, 'bin') + path.delimiter + env.PATH;
}
const child = spawn(process.execPath, ['node_modules/firebase-tools/lib/bin/firebase.js', 'emulators:start', '--only', 'auth,firestore', '--project', 'demo-wahitservices'], { stdio: 'inherit', env });
child.on('exit', code => process.exit(code ?? 1));
