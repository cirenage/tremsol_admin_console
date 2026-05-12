'use client';

import { initializeApp, getApps, getApp, FirebaseApp } from 'firebase/app';
import { getAuth, Auth } from 'firebase/auth';
import { getFirestore, Firestore } from 'firebase/firestore';
import { getStorage, FirebaseStorage } from 'firebase/storage';
import { firebaseConfig } from './config';

let _app: FirebaseApp;
let _db: Firestore;
let _auth: Auth;
let _storage: FirebaseStorage;

export function initializeFirebase() {
  if (getApps().length > 0) {
    _app = getApp();
  } else {
    _app = initializeApp(firebaseConfig);
  }
  _db = getFirestore(_app);
  _auth = getAuth(_app);
  _storage = getStorage(_app);
  return { app: _app, db: _db, auth: _auth, storage: _storage };
}

// These exports are for legacy compatibility with existing files
// though initializeFirebase() should be preferred.
const initialized = initializeFirebase();
export const firebaseApp = initialized.app;
export const db = initialized.db;
export const auth = initialized.auth;
export const storage = initialized.storage;

export * from './provider';
export * from './client-provider';
export * from './auth/use-user';
