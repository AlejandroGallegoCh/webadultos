import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Welcome from './views/Welcome';
import Login from './views/Login';
import Register from './views/Register';
import Reminders from './views/Reminders';
import AddReminder from './views/AddReminder';
import Chatbot from './views/Chatbot';
import EditReminder from './views/EditReminder';
import MedicalDemo from './views/MedicalDemo';
import '../style.css';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Welcome />} />
        <Route path="/login" element={<Login />} />
  <Route path="/register" element={<Register />} />
  <Route path="/reminders" element={<Reminders />} />
  <Route path="/add" element={<AddReminder />} />
  <Route path="/chatbot" element={<Chatbot />} />
  <Route path="/edit/:id" element={<EditReminder />} />
  <Route path="/demo" element={<MedicalDemo />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
