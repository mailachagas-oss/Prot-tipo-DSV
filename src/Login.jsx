import React, { useState } from "react";
import "./Login.css";

export default function Login({ onLogin }) {
  const [email, setEmail] = useState("admin@detran.sp.gov.br");
  const [senha, setSenha] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email && senha) {
      onLogin();
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="logo-container">
          <div className="logo-mark">DSV</div>
          <div>
            <h2 className="logo-text">Detran.SP</h2>
            <p className="logo-subtext">Relacionamento Institucional</p>
          </div>
        </div>

        <h1 className="login-title">CRM Institucional</h1>
        <p className="login-subtitle">
          Acesse a plataforma para continuar.
        </p>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label htmlFor="email" className="form-label">E-mail</label>
            <input
              id="email"
              type="email"
              className="form-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="seu.email@detran.sp.gov.br"
            />
          </div>

          <div className="form-group">
            <label htmlFor="senha" className="form-label">Senha</label>
            <input
              id="senha"
              type="password"
              className="form-input"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              placeholder="********"
            />
          </div>

          <a href="#" className="forgot-password">Esqueceu a senha?</a>

          <button type="submit" className="btn-entrar">
            Entrar
          </button>
        </form>

        <a href="#" className="first-access">Primeiro acesso, clique aqui.</a>
      </div>
    </div>
  );
}