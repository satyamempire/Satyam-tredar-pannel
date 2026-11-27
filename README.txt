SATYAM TREDAR PANNEL — Starter Firebase Website

Files:
- index.html: public website, Firebase Email/Password registration and login
- admin.html: Super Admin access-check page
- firebase.js: Firebase Web SDK configuration
- firestore.rules: starter Firestore security rules

IMPORTANT:
1. This is a connected starter, not the complete wallet/payment/admin management system.
2. Do not publish these files until you have tested them.
3. Firebase Console > Authentication > Sign-in method: enable Email/Password.
4. Firebase Console > Firestore: publish firestore.rules only after reviewing them.
5. Your two existing Super Admin Firestore documents must have document IDs exactly equal to their Firebase Auth UIDs, with role='superadmin' and status='active'.
6. Host all three HTML/JS files on the same HTTPS origin. ES modules require hosting; opening index.html directly as a local file will not work.
7. Never put service-account private keys or payment secrets in frontend files.
8. Wallet credits, payment confirmation, referral payouts and order price/status changes must be implemented through trusted server-side code (for example Cloud Functions), not trusted to browser code.
9. The Firestore rules should be tested in Firebase Rules Playground / Emulator against your actual collection and field names before production.

Firebase config is included from the config you supplied in chat. The Firebase web apiKey is not a server secret, but configure Firebase App Check and authorized domains before production.
