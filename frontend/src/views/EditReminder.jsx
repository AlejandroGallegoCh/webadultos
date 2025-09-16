import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

export default function EditReminder() {
  const { id } = useParams();
  const [reminder, setReminder] = useState(null);
  const [error, setError] = useState('');
  const [notes, setNotes] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) return navigate('/login');
    fetch(`http://localhost:4000/api/reminders`, {
      headers: { 'Authorization': 'Bearer ' + token }
    })
      .then(res => res.json())
      .then(data => {
        const found = Array.isArray(data) ? data.find(r => r.id === Number(id)) : null;
        if (found) {
          setReminder(found);
          setNotes(found.notes || '');
        } else {
          setError('No se encontró el recordatorio');
        }
      })
      .catch(() => setError('No se pudo conectar al servidor'));
  }, [id, navigate]);

  const handleSave = async (e) => {
    e.preventDefault();
    setError('');
    const token = localStorage.getItem('token');
    if (!token) return navigate('/login');
    try {
      const res = await fetch(`http://localhost:4000/api/reminders/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer ' + token
        },
        body: JSON.stringify({ notes })
      });
      const data = await res.json();
      if (data.success) navigate('/reminders');
      else setError(data.error || 'Error al guardar');
    } catch {
      setError('No se pudo conectar al servidor');
    }
  };

  if (error) return <div className="container"><h2>Error</h2><div style={{color:'red'}}>{error}</div><button onClick={()=>navigate('/reminders')}>Volver</button></div>;
  if (!reminder) return <div className="container"><h2>Cargando...</h2></div>;

  return (
    <div className="container">
      <h2><span className="icon">✏️</span>Editar recordatorio</h2>
      <div className="info-panel">
        <b>{reminder.type === 'med' ? 'Medicamento' : 'Cita médica'}:</b> {reminder.title}<br/>
        <b>Fecha:</b> {reminder.date} <b>Hora:</b> {reminder.time}<br/>
      </div>
      <form onSubmit={handleSave}>
        <label>Notas</label>
        <textarea value={notes} onChange={e => setNotes(e.target.value)} rows={4} style={{fontSize:'1.1rem'}} />
        <button type="submit" style={{marginTop:'1rem'}}><span className="icon">💾</span>Guardar</button>
      </form>
      <button onClick={()=>navigate('/reminders')} style={{background:'#aaa',marginTop:'1rem'}}><span className="icon">⬅️</span>Volver</button>
    </div>
  );
}
