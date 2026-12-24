/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAY4DfkJAv_Bbn-r9dyez5UZ337QqlUWLU",
  authDomain: "nissa-57f85.firebaseapp.com",
  projectId: "nissa-57f85",
  storageBucket: "nissa-57f85.firebasestorage.app",
  messagingSenderId: "796425586058",
  appId: "1:796425586058:web:44ff6c4e44d4150246f473"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
