import { cert, getApps, initializeApp, type App } from "firebase-admin/app";
import { getAuth, type Auth } from "firebase-admin/auth";
import { getFirestore, type Firestore } from "firebase-admin/firestore";

let adminApp: App;
let adminAuth: Auth;
let adminDb: Firestore;

function parseServiceAccountJson(raw: string) {
  let value = raw.trim();
  if (value.startsWith('"') && value.endsWith('"')) {
    try {
      value = JSON.parse(value) as string;
    } catch {
      value = value.slice(1, -1);
    }
  }
  return JSON.parse(value) as {
    project_id: string;
    client_email: string;
    private_key: string;
  };
}

function getAdminCredential() {
  const projectId = process.env.FIREBASE_ADMIN_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_ADMIN_CLIENT_EMAIL;
  const privateKey = process.env.FIREBASE_ADMIN_PRIVATE_KEY?.replace(/\\n/g, "\n");

  if (projectId && clientEmail && privateKey) {
    return cert({ projectId, clientEmail, privateKey });
  }

  const json = process.env.FIREBASE_SERVICE_ACCOUNT_JSON;
  if (json) {
    const parsed = parseServiceAccountJson(json);
    return cert({
      projectId: parsed.project_id,
      clientEmail: parsed.client_email,
      privateKey: parsed.private_key,
    });
  }

  throw new Error(
    "Firebase Admin credentials missing. Set FIREBASE_ADMIN_* or FIREBASE_SERVICE_ACCOUNT_JSON."
  );
}

function initAdmin() {
  if (getApps().length) {
    adminApp = getApps()[0]!;
  } else {
    adminApp = initializeApp({ credential: getAdminCredential() });
  }
  return adminApp;
}

export function getAdminAuth() {
  if (!adminAuth) {
    initAdmin();
    adminAuth = getAuth(adminApp);
  }
  return adminAuth;
}

export function getAdminDb() {
  if (!adminDb) {
    initAdmin();
    adminDb = getFirestore(adminApp);
  }
  return adminDb;
}

export async function verifyAuthToken(authorization: string | null) {
  if (!authorization?.startsWith("Bearer ")) {
    throw new Error("Unauthorized");
  }
  const token = authorization.slice(7);
  return getAdminAuth().verifyIdToken(token);
}
