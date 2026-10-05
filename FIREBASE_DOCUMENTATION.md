# Firebase backend setup

## Behavior

Contact requests and newsletter subscriptions report success only after Firestore acknowledges a write. Failed submissions retain form input and show an error. No browser-only storage is treated as delivery. The application uses Firestore Lite to avoid offline queued writes that could leave a submit button waiting indefinitely. Optional chatbot/audit telemetry may fail without interrupting the demo.

Administrators sign in using Firebase Authentication email/password. Both application checks and `firestore.rules` require an `admin: true` custom claim for reading leads and changing their status. Public clients may create validated submissions but may not read them or update them. Collections outside the defined rules are denied. Public submission rules do not provide rate limiting; configure abuse protection before exposing a high-traffic public form.

## Production activation (requires project owner access)

The rules in this repository do not change the live project until deployed.

1. Run `npx firebase login` with an account that owns the Firebase project.
2. In Firebase Console, enable Authentication > Sign-in method > Email/Password. Create the intended administrator under Authentication > Users. Add your website hostname under authorized domains when required.
3. In a trusted environment using the Firebase Admin SDK and Application Default Credentials, assign the intended user's UID the custom claim `admin: true` using `getAuth().setCustomUserClaims(uid, { ...existingClaims, admin: true })`. Never grant this role based on a browser-supplied email or expose service-account keys in the frontend. Sign out and sign back in after changing roles.
4. Deploy the reviewed rules: `npx firebase deploy --only firestore:rules --project YOUR_PROJECT_ID`, using the exact `VITE_FIREBASE_PROJECT_ID` in `.env`.
5. Run `npm.cmd run build`, then upload the contents of `dist/` to your own web server. Firebase Hosting configuration and its deployment command have been removed. Verify a signed-out visitor cannot read consultation records and a designated administrator can.

Deployment status: Hosting and Firestore rules were published successfully to https://wah-it-services.web.app on 2026-09-28. Home and portfolio return HTTP 200, unknown routes return 404, and browser checks found no uncaught errors. Live consultation and subscriber test writes passed, public reads were denied, and both test records were deleted. Email/Password Authentication is enabled. The production administrator ssc.adeel.190254@gmail.com was created with the admin custom claim. Live browser verification passed for sign-in, an authorized Firestore query, and sign-out revoking dashboard access, with no uncaught browser errors. The generated credentials are stored only in the Git-ignored `.tools/production-admin.json`; local emulator credentials are separate.

## Local backend

Run `npm run backend`, `npm run seed:local`, and `npm run dev:local`. The emulator uses project `demo-wahitservices`, never the production project. Local credentials are generated in `.tools/local-admin.json`. The seed command only targets the loopback Auth emulator and resets the local admin password each time.

## Data

- `consultations`: name, email, service, message, pending status, ISO createdAt, server timestamp. Admin updates are restricted to status and updatedAt.
- `subscribers`: email, ISO subscribedAt, server timestamp.
- `chat_sessions`: user/bot sender, text, framework, server timestamp. This logs the simulated chatbot; it is not an AI inference service.
- `audit_logs`: logMessage and server timestamp.

Input lengths and fields are validated in rules. These new schemas apply to new writes; old documents are not migrated or deleted.

References: [Firebase custom claims](https://firebase.google.com/docs/auth/admin/custom-claims), [Firebase emulator setup](https://firebase.google.com/docs/emulator-suite/install_and_configure).
