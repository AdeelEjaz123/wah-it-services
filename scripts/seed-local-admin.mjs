// This script can only provision an account in the loopback Auth emulator.
import { initializeApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { randomBytes } from 'node:crypto';
import fs from 'node:fs';
process.env.FIREBASE_AUTH_EMULATOR_HOST = '127.0.0.1:9099';
const auth = getAuth(initializeApp({projectId:'demo-wahitservices'}));
const email = 'admin@localhost.test';
const ensure = process.argv.includes('--ensure');
const credentialsPath = '.tools/local-admin.json';
const saved = ensure && fs.existsSync(credentialsPath)
  ? JSON.parse(fs.readFileSync(credentialsPath, 'utf8')) : null;
const password = saved?.email === email && typeof saved.password === 'string' && saved.password.length >= 6
  ? saved.password : randomBytes(18).toString('base64url');
if (ensure) {
  // The batch launcher can reach this script before Auth has finished starting.
  const deadline = Date.now() + 45000;
  while (true) {
    try {
      await fetch('http://127.0.0.1:9099/', { signal: AbortSignal.timeout(2000) });
      break;
    } catch {
      if (Date.now() >= deadline) throw new Error('Local Auth did not start. Check .tools/backend.log.');
      await new Promise(resolve => setTimeout(resolve, 1000));
    }
  }
}
let user;
try { user = await auth.getUserByEmail(email); user = await auth.updateUser(user.uid,{password}); }
catch (error) { if (error.code !== 'auth/user-not-found') throw error; user = await auth.createUser({email,password}); }
await auth.setCustomUserClaims(user.uid,{admin:true});
fs.mkdirSync('.tools',{recursive:true});
fs.writeFileSync(credentialsPath,JSON.stringify({email,password},null,2));
console.log('Local admin provisioned. Credentials saved to .tools/local-admin.json (ignored by Git).');
