import React, { createContext, useContext } from "react";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
} from "firebase/auth";
import { auth } from "../fireBase"; // Убедись, что путь к файлу правильный

export const authContext = createContext();

export const useAuth = () => useContext(authContext);

const AuthContext = ({ children }) => {
  // Регистрация
  const register = (email, password) => {
    return createUserWithEmailAndPassword(auth, email, password);
  };

  // Вход
  const signIn = (email, password) => {
    return signInWithEmailAndPassword(auth, email, password);
  };

  // Вход через Google
  const signInWithGoogle = () => {
    const provider = new GoogleAuthProvider();
    return signInWithPopup(auth, provider);
  };

  return (
    <authContext.Provider value={{ register, signIn, signInWithGoogle }}>
      {children}
    </authContext.Provider>
  );
};

export default AuthContext;
