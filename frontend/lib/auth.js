// Phase 2 – Authentication helpers
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { auth, db } from './firebase';

// Phase 2 – Signup: create auth user + store profile in Firestore (Phase 3 schema)
export async function signup(email, password, name, role) {
  const cred = await createUserWithEmailAndPassword(auth, email, password);
  // Phase 3 – users collection schema
  await setDoc(doc(db, 'users', cred.user.uid), {
    name,
    email,
    role,   // 'driver' | 'rider'
    createdAt: new Date().toISOString(),
  });
  return cred.user;
}

// Phase 2 – Login
export async function login(email, password) {
  const cred = await signInWithEmailAndPassword(auth, email, password);
  return cred.user;
}

// Logout
export async function logout() {
  return signOut(auth);
}

// Fetch user profile from Firestore
export async function getUserProfile(uid) {
  const snap = await getDoc(doc(db, 'users', uid));
  return snap.exists() ? snap.data() : null;
}

// Subscribe to auth state changes
export function onAuth(callback) {
  return onAuthStateChanged(auth, callback);
}
