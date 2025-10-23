import firebase from 'firebase/compat/app';
import 'firebase/compat/auth';
import 'firebase/compat/firestore'
import 'firebase/database';
import 'firebase/compat/storage'
import { initializeApp } from "firebase/app";
import Constants from 'expo-constants';

export const firebaseConfig = {
  apiKey: Constants.manifest.extra.firebase?.apiKey || "AIzaSyDMWKyzuI8IKwS1WDBy9vTiKSFnXFoWHQ4",
  authDomain: Constants.manifest.extra.firebase?.authDomain || "fir-auth-34892.firebaseapp.com",
  projectId: Constants.manifest.extra.firebase?.projectId || "fir-auth-34892",
  storageBucket: Constants.manifest.extra.firebase?.storageBucket || "fir-auth-34892.appspot.com",
  messagingSenderId: Constants.manifest.extra.firebase?.messagingSenderId || "885659093547",
  appId: Constants.manifest.extra.firebase?.appId || "1:885659093547:web:91d3186b3b04895528386e"
};

if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig)
}

const app = initializeApp(firebaseConfig);

export {app, firebase}