import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Reminders() {
  const [reminders, setReminders] = useState([]);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) return navigate('/login');
    fetch('http://localhost:4000/api/reminders', {
      headers: { 'Authorization': 'Bearer ' + token }
    })
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) setReminders(data);
        else setError(data.error || 'Error al cargar recordatorios');
      })
      .catch(() => setError('No se pudo conectar al servidor'));
  }, [navigate]);

  return (
    <div className="container">
      <h2><span className="icon">📋</span>Mis recordatorios</h2>
      <div style={{display:'flex',justifyContent:'center',gap:'1rem',marginBottom:'1.5rem'}}>
        <button onClick={() => navigate('/add')}><span className="icon">➕</span>Agregar recordatorio</button>
        <button onClick={() => navigate('/chatbot')}><span className="icon">🤖</span>Ayuda</button>
      </div>
      {error && <div style={{color:'red'}}>{error}</div>}
      <ul className="reminder-list" style={{textAlign:'left',padding:0}}>
        {reminders.map(r => (
          <li key={r.id}>
            <span className="icon">{r.type === 'med' ? '💊' : '📅'}</span>
            <div>
              <b>{r.type === 'med' ? 'Medicamento' : 'Cita médica'}:</b> {r.title}<br/>
              <b>Fecha:</b> {r.date} <b>Hora:</b> {r.time}<br/>
              <span><b>Notas:</b> {r.notes || 'Sin notas'}</span><br/>
              <button style={{marginTop:'0.5rem',background:'#ffd54f',color:'#333'}} onClick={() => navigate(`/edit/${r.id}`)}><span className="icon">✏️</span>Editar</button>
            </div>
          </li>
        ))}
      </ul>
      <button onClick={() => {localStorage.removeItem('token');navigate('/login');}} style={{background:'#aaa'}}><span className="icon">🔒</span>Cerrar sesión</button>
    </div>
  );
}
