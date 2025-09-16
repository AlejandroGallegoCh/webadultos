import React, { useState } from 'react';
import { MEDICAMENTOS } from '../meds';
import { useNavigate } from 'react-router-dom';

export default function AddReminder() {
  const [type, setType] = useState('med');
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [selectedMed, setSelectedMed] = useState(null);
  const [enfermedad, setEnfermedad] = useState('');
  const navigate = useNavigate();

  const handleAdd = async (e) => {
    e.preventDefault();
    setError('');
    const token = localStorage.getItem('token');
    if (!token) return navigate('/login');
    let reminderTitle = title;
    let reminderNotes = notes;
    if (type === 'med' && selectedMed) {
      reminderTitle = selectedMed.nombre;
      reminderNotes = `Enfermedad: ${enfermedad}\n${notes}`;
    }
    try {
      const res = await fetch('http://localhost:4000/api/reminders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer ' + token
        },
        body: JSON.stringify({ type, title: reminderTitle, date, time, notes: reminderNotes })
      });
      const data = await res.json();
      if (data.id) navigate('/reminders');
      else setError(data.error || 'Error al agregar recordatorio');
    } catch {
      setError('No se pudo conectar al servidor');
    }
  };

  return (
    <div className="container">
      <h2><span className="icon">➕</span>Agregar recordatorio</h2>
      <form onSubmit={handleAdd}>
        <select value={type} onChange={e => setType(e.target.value)} style={{marginBottom:'1rem'}}>
          <option value="med">Medicamento</option>
          <option value="cita">Cita médica</option>
        </select>
        {type === 'med' ? (
          <>
            <label style={{fontWeight:'bold'}}>Medicamento:</label>
            <select value={selectedMed ? selectedMed.nombre : ''} onChange={e => {
              const med = MEDICAMENTOS.find(m => m.nombre === e.target.value);
              setSelectedMed(med);
            }} required>
              <option value="">Seleccione...</option>
              {MEDICAMENTOS.map(med => (
                <option key={med.nombre} value={med.nombre}>{med.nombre}</option>
              ))}
            </select>
            {selectedMed && (
              <div style={{background:'#eaf6ff',borderRadius:'8px',padding:'1rem',margin:'1rem 0',textAlign:'left'}}>
                <b>Descripción:</b> {selectedMed.descripcion}<br/>
                <b>Enfermedades asociadas:</b> {selectedMed.enfermedades.join(', ')}
              </div>
            )}
            <label style={{fontWeight:'bold'}}>Enfermedad:</label>
            <input placeholder="Enfermedad" value={enfermedad} onChange={e => setEnfermedad(e.target.value)} required />
          </>
        ) : (
          <input placeholder="Título" value={title} onChange={e => setTitle(e.target.value)} required />
        )}
        <input type="date" value={date} onChange={e => setDate(e.target.value)} required />
        <input type="time" value={time} onChange={e => setTime(e.target.value)} required />
        <textarea placeholder="Notas (opcional)" value={notes} onChange={e => setNotes(e.target.value)} />
        <button type="submit" style={{marginTop:'1rem',fontSize:'1.1rem'}}>Guardar</button>
      </form>
  {error && <div style={{color:'red',marginTop:'1rem'}}>{error}</div>}
  <button onClick={() => navigate('/reminders')} style={{background:'#aaa',marginTop:'1rem'}}>Volver</button>
    </div>
  );
}
