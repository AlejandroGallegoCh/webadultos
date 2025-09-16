import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Register() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');
    if (password !== confirm) {
      setError('Las contraseñas no coinciden');
      return;
    }
    try {
      const res = await fetch('http://localhost:4000/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });
      const data = await res.json();
      if (data.success) {
        setSuccess(true);
        setTimeout(() => navigate('/login'), 1500);
      } else {
        setError(data.error || 'Error al registrar');
      }
    } catch {
      setError('No se pudo conectar al servidor');
    }
  };

  return (
    <div className="container">
      <h2><span className="icon">📝</span>Registrarse</h2>
      <form onSubmit={handleRegister}>
        <input placeholder="Usuario" value={username} onChange={e => setUsername(e.target.value)} required />
        <input type="password" placeholder="Contraseña" value={password} onChange={e => setPassword(e.target.value)} required />
        <input type="password" placeholder="Confirmar contraseña" value={confirm} onChange={e => setConfirm(e.target.value)} required />
        <button type="submit"><span className="icon">✅</span>Crear cuenta</button>
      </form>
      {error && <div style={{color:'red',marginTop:'1rem'}}>{error}</div>}
      {success && <div style={{color:'green',marginTop:'1rem'}}>¡Registro exitoso! Redirigiendo...</div>}
      <button onClick={() => navigate('/')} style={{background:'#aaa',marginTop:'1rem'}}><span className="icon">⬅️</span>Volver</button>
    </div>
  );
}