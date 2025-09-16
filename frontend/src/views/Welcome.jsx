import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function Welcome() {
  const navigate = useNavigate();
  return (
    <div className="container">
      <h1><span className="icon">👵👴</span>Bienvenido</h1>
      <p style={{fontSize: '1.3rem'}}>Gestione fácilmente sus <span className="icon">💊</span> medicamentos y <span className="icon">📅</span> citas médicas.</p>
  <button onClick={() => navigate('/login')}><span className="icon">🔑</span>Iniciar sesión</button>
  <button style={{marginTop:'1rem'}} onClick={() => navigate('/register')}><span className="icon">📝</span>Registrarse</button>
  <button style={{marginTop:'1rem'}} onClick={() => navigate('/chatbot')}><span className="icon">🤖</span>Ayuda (Chatbot)</button>
    </div>
  );
}
