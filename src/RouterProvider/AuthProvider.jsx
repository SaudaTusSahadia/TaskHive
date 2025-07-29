import React, { useEffect, useState } from 'react';
import {
  createUserWithEmailAndPassword,
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile
} from 'firebase/auth';
import { AuthContext } from '../context/AuthContext';
import { app } from '../firebase.config';
import axios from 'axios';

const auth = getAuth(app);
const provider = new GoogleAuthProvider();

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [coinLoader,setCoinLoader]=useState(true);

  useEffect(() => {
    const unSubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        try {
          const res = await axios.get(`${import.meta.env.VITE_URL}/users/${firebaseUser.uid}`);
          const dbUser = res.data;

          setUser({
            uid: firebaseUser.uid,
            name: dbUser.name || firebaseUser.displayName,
            email: firebaseUser.email,
            photoURL: dbUser.photoURL || firebaseUser.photoURL,
            role: dbUser.role,
            coins: dbUser.coins,
            accessToken: firebaseUser.accessToken,
          });
          console.log(user);
        } catch (err) {
          console.error("Failed to fetch user from DB:", err);
          setUser(null);
        }
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    return () => unSubscribe();
  }, [coinLoader]);

  const createUser = (email, password) => createUserWithEmailAndPassword(auth, email, password);
  const signIn = (email, password) => signInWithEmailAndPassword(auth, email, password);
  const updateUser = (data) => updateProfile(auth.currentUser, data);
  const logOut = () => signOut(auth);
  const signInWithGoogle = () => signInWithPopup(auth, provider);
  const resetUser = (email) => sendPasswordResetEmail(auth, email);

  const authData = {
    user,
    setUser,
    loading,
    createUser,
    signIn,
    updateUser,
    logOut,
    signInWithGoogle,
    resetUser,
    setLoading,
    coinLoader,
    setCoinLoader
  };

  return <AuthContext.Provider value={authData}>{children}</AuthContext.Provider>;
};

export default AuthProvider;
