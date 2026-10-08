# Wah IT Services

Vite frontend with a Firebase Authentication and Cloud Firestore backend.

## Host on your own server

Firebase Hosting is not part of this project's deployment configuration. Firestore stores submissions and Firebase Authentication handles admin sign-in.

1. Set the Firebase web configuration in your local build environment using `.env`.
2. Run `npm.cmd run build` in PowerShell.
3. Upload the contents of `dist/` to your web server's document root. Serve `index.html` as the home page, `portfolio.html` as the portfolio, and `404.html` for missing pages.
4. Configure HTTPS and your domain on the server. Review the new domain in Firebase Authentication settings.

Upload only the generated site files, not the project folder or local admin credentials. No Node.js backend process is required on the web server. Run `npm.cmd run deploy:rules` only when updating Firestore security rules.

For local development with the real Firebase database, run `npm.cmd run dev -- --port 3001` and open http://127.0.0.1:3001/.

The previously published Firebase Hosting site remains online until a separate hosting shutdown is performed; changing this configuration does not take it offline.

## Run locally

On Windows, run `npm ci` once, then double-click `start-all.bat` and open http://127.0.0.1:3000/. This uses the REAL Firebase project configured in `.env`. Consultation bookings, newsletter subscriptions, and lead status changes are stored in cloud Firestore and survive stopping or restarting the website. View bookings in the Firebase Console under Firestore Database > consultations. The website has no admin login or leads dashboard.

Use `stop-all.bat` to stop the local website. `start-frontend.bat` and `stop-frontend.bat` control it separately. `start-backend.bat` explains that Firebase runs in the cloud; it does not start an emulator. `stop-backend.bat` only stops a legacy local emulator launched by the old scripts, if any. Cloud Firebase stays online. Frontend logs are in `.tools/frontend.log`. Pass `--no-pause` for automated use.

## Share on your local network

For access from another device on the same Wi-Fi/LAN, keep `start-all.bat` running and open `http://<this-PC-IPv4-address>:3000/`. Vite prints available network URLs in `.tools/frontend.log`. Allow inbound TCP port 3000 from the local subnet in Windows Firewall if needed. This computer must stay awake; the other device also needs internet access for Firebase. The `.tools` credential directory is blocked from being served.

If another device cannot connect, right-click `enable-network-access.bat` and choose **Run as administrator** once. It adds a Windows Firewall rule limited to TCP port 3000 from the local subnet.

## Isolated emulator tests only

The commands below are optional testing tools, not the normal website launcher. They do not store real bookings in cloud Firebase.

Use Node.js 22.12+ (Node 24 is supported) and Java 21+. The backend script also detects a portable Java runtime under `.tools/`.

1. `npm ci`
2. `npm run backend` — starts Firestore at `127.0.0.1:8080` and Auth at `127.0.0.1:9099` for the isolated `demo-wahitservices` project.
3. `npm run dev:local` — opens the app at http://127.0.0.1:3000 using the local backend.
4. `npm run seed:local` — creates/resets a local administrator. Read `.tools/local-admin.json` for its generated password, then use **Admin Leads** to sign in.

Emulator data is temporary and is lost when the backend stops. No local test submissions go to production. Production builds ignore the emulator switch.

## Live Firebase

`npm run dev` uses the existing `.env` Firebase web configuration. Copy `.env.example` for a fresh setup. All six Firebase fields are required. These web app values are shipped to the browser; never put service-account credentials or admin passwords in `VITE_` variables. The previously documented contact endpoint, site URL and analytics ID variables were unused and have been removed from the template. Analytics is not initialized.

See [FIREBASE_DOCUMENTATION.md](FIREBASE_DOCUMENTATION.md) for production authentication and rules setup. The Firebase cloud backend is managed by Google; it has no local server process to start.

## Checks

- `npm audit` — checks all production and development dependencies for known vulnerabilities; also runs in CI.
- `npm run build` — production build.
- `npm run test:backend` — requires the local backend; checks database validation and authorization.
- `npm run test:browser` — requires backend, local frontend, installed Chrome; checks submission success/failure and pages.

Local tooling and credentials in `.tools/`, `.env` files, logs and build output are ignored by Git.

## Dependency security maintenance

Commit both `package.json` and `package-lock.json`, and use `npm ci` when deploying. The October 2026 security update upgrades the MCP SDK and source-map-js and applies scoped overrides for gRPC, OpenTelemetry Core, basic-ftp, and uuid where upstream dependencies still select vulnerable versions. See the [OpenTelemetry advisory](https://github.com/open-telemetry/opentelemetry-js/security/advisories/GHSA-8988-4f7v-96qf) for its required major-version fix.

Firebase CLI uses Chokidar 4 through an override to remove the vulnerable braces dependency. The configured Auth/Firestore emulators and rules tests were verified. Chokidar 4 does not support glob patterns; review watcher configuration before adding Functions emulation. Recheck these overrides when upgrading Firebase and remove them when upstream packages require patched versions themselves.

After deploying the updated commit to Hostinger, rerun its vulnerability scan. A clean npm audit covers known dependency advisories, not every possible application or hosting vulnerability.
