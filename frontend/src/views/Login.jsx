import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const res = await fetch('http://localhost:4000/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });
      const data = await res.json();
      if (data.token) {
        localStorage.setItem('token', data.token);
        navigate('/reminders');
      } else {
        setError(data.error || 'Error al iniciar sesión');
      }
    } catch {
      setError('No se pudo conectar al servidor');
    }
  };

  return (
    <div className="container">
      <h2><span className="icon">🔑</span>Iniciar sesión</h2>
      <form onSubmit={handleLogin}>
        <input placeholder="Usuario" value={username} onChange={e => setUsername(e.target.value)} required />
        <input type="password" placeholder="Contraseña" value={password} onChange={e => setPassword(e.target.value)} required />
        <button type="submit"><span className="icon">➡️</span>Entrar</button>
      </form>
      {error && <div style={{color:'red',marginTop:'1rem'}}>{error}</div>}
      <div style={{marginTop:'1.5rem'}}>
        <span>¿No tienes cuenta?</span>
        <button onClick={() => navigate('/register')} style={{marginLeft:'0.5rem',background:'#1976d2',color:'#fff',borderRadius:'8px',padding:'0.5rem 1rem',border:'none'}}>Registrarse</button>
      </div>
    </div>
  );
}
