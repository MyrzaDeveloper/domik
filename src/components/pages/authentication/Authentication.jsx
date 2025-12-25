import React, { useState } from "react";
import "./Authentication.scss";
import { FcGoogle } from "react-icons/fc";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../../context/AuthContext";

const Authentication = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const nav = useNavigate();
  const { register, signIn, signInWithGoogle } = useAuth();

  const resetState = () => {
    setEmail("");
    setPassword("");
    nav("/");
  };

  const handleRegister = async () => {
    try {
      await register(email, password);
      resetState();
    } catch (err) {
      console.error("Ошибка регистрации:", err.message);
      alert("Ошибка регистрации: " + err.message);
    }
  };

  const handleSignIn = async () => {
    try {
      await signIn(email, password);
      resetState();
    } catch (err) {
      console.error("Ошибка входа:", err.message);
      alert("Ошибка входа: " + err.message);
    }
  };

  const handleGoogleSignIn = async () => {
    try {
      await signInWithGoogle();
      resetState();
    } catch (err) {
      console.error("Ошибка Google входа:", err.message);
      alert("Ошибка Google входа: " + err.message);
    }
  };

  return (
    <div className="auth">
      <div className="auth__container">
        <h2 className="auth__title">Добро пожаловать</h2>
        <div className="auth__form">
          <input
            type="email"
            placeholder="Email"
            className="auth__input"
            onChange={(e) => setEmail(e.target.value)}
            value={email}
          />
          <input
            type="password"
            placeholder="Password"
            className="auth__input"
            onChange={(e) => setPassword(e.target.value)}
            value={password}
          />
          <button className="auth__btn auth__btn--login" onClick={handleSignIn}>
            Войти
          </button>
          <button
            className="auth__btn auth__btn--register"
            onClick={handleRegister}
          >
            Регистрация
          </button>
          <button
            className="auth__btn auth__btn--google"
            onClick={handleGoogleSignIn}
          >
            <FcGoogle size={20} />
            <span>Войти через Google</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Authentication;
