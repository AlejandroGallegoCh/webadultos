import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const RESPUESTAS = [
  {
    keywords: ['nestor', 'néstor', 'profesor nestor', 'profe nestor', 'prof nestor', 'n3stor', 'nèstor', 'néstor'],
    responses: [
      '👏 El profesor Néstor es un gran docente, siempre dispuesto a ayudar y motivar a sus estudiantes.',
      '🌟 Néstor destaca por su dedicación y pasión por la enseñanza. ¡Un ejemplo a seguir!',
      '💡 Las clases con el profesor Néstor son siempre interesantes y enriquecedoras.',
      '🙌 ¡Qué suerte tener a Néstor como profesor! Su apoyo y conocimiento hacen la diferencia.',
      '😊 Néstor es reconocido por su amabilidad y compromiso con el aprendizaje de sus alumnos.'
    ]
  },
  {
    keywords: ['acetaminofen', 'paracetamol', 'ibuprofeno', 'medicamentos', 'analgésico', 'antibiótico'],
    responses: [
      '💊 El acetaminofén y el ibuprofeno son medicamentos comunes para el dolor y la fiebre. Úselos solo según indicación médica.',
      '⚠️ No se automedique con antibióticos o analgésicos. Consulte siempre a su médico antes de tomar cualquier medicamento.',
      '🏥 Si tiene dudas sobre medicamentos, consulte con su médico o farmacéutico para evitar riesgos.',
      '📋 Recuerde registrar sus medicamentos en la app para recibir recordatorios y tomar la dosis correcta.'
    ]
  },
  {
    keywords: ['recordatorio', 'alarma', 'aviso', 'notificación'],
    responses: [
      '⏰ Puede crear un recordatorio para sus medicamentos o citas en la sección correspondiente de la app.',
      '🔔 Los recordatorios le ayudarán a no olvidar tomar sus medicamentos o asistir a sus citas médicas.',
      '📱 Para agregar un recordatorio, busque la opción "Agregar recordatorio" en el menú principal.',
      '📝 Si necesita ayuda para crear un recordatorio, consulte la sección de ayuda o pregunte aquí.'
    ]
  },
  {
    keywords: ['diabetes', 'glucosa', 'azúcar'],
    responses: [
      '🩸 Para la diabetes, controle su glucosa regularmente y siga la dieta recomendada por su médico.',
      '🍽️ Evite azúcares y harinas refinadas. Realice actividad física y tome sus medicamentos según indicación.',
      '💊 La metformina y otros medicamentos ayudan a controlar la diabetes. Consulte siempre a su médico.'
    ]
  },
  {
    keywords: ['hipertensión', 'presión alta', 'presión arterial'],
    responses: [
      '🩺 Para la hipertensión, tome su medicación diariamente y controle su presión con regularidad.',
      '🥗 Reduzca la sal en su dieta y evite el estrés. Realice caminatas y mantenga un peso saludable.',
      '💊 Losartán y otros antihipertensivos ayudan a controlar la presión. Consulte a su médico para ajustes.'
    ]
  },
  {
    keywords: ['artritis', 'dolor articular', 'inflamación'],
    responses: [
      '🦵 Para la artritis, mantenga actividad física suave y tome antiinflamatorios si su médico lo indica.',
      '🛁 Aplicar calor local y realizar ejercicios de estiramiento puede ayudar a aliviar el dolor.',
      '💊 Ibuprofeno y otros medicamentos pueden ser útiles, pero no se automedique.'
    ]
  },
  {
    keywords: ['asma', 'respirar', 'bronquios'],
    responses: [
      '🌬️ Para el asma, use su inhalador según indicación y evite alérgenos y humo.',
      '🏥 Si tiene dificultad para respirar, acuda al médico de inmediato.',
      '💊 Los broncodilatadores ayudan a controlar los síntomas. Siga el plan de acción de su médico.'
    ]
  },
  {
    keywords: ['alzheimer', 'memoria', 'olvido'],
    responses: [
      '🧠 Para el Alzheimer, mantenga rutinas, realice ejercicios mentales y consulte a su especialista.',
      '👨‍⚕️ El apoyo familiar y la estimulación cognitiva son fundamentales.',
      '💊 Algunos medicamentos pueden ayudar a retrasar el avance. Consulte a su neurólogo.'
    ]
  },
  {
    keywords: ['depresión', 'ánimo', 'tristeza'],
    responses: [
      '💚 Para la depresión, hable con sus seres queridos y busque apoyo profesional.',
      '😊 Realizar actividades agradables y mantener contacto social ayuda a mejorar el ánimo.',
      '💊 Los antidepresivos deben ser recetados y supervisados por un médico.'
    ]
  },
  {
    keywords: ['gripe', 'resfriado', 'tos', 'fiebre'],
    responses: [
      '🤧 Para la gripe, descanse, manténgase hidratado y tome paracetamol si hay fiebre.',
      '🛌 Evite el contacto con otras personas y consulte a su médico si los síntomas persisten.',
      '💊 No se automedique con antibióticos, solo si el médico lo indica.'
    ]
  },
  {
    keywords: ['tecnología', 'celular', 'computadora', 'internet', 'wifi', 'teléfono', 'tablet'],
    responses: [
      '📱 Si tiene dudas sobre su celular o tablet, pida ayuda a un familiar o amigo. ¡Aprender juntos es divertido! 😊',
      '💻 La tecnología puede facilitar la vida. ¡No tenga miedo de explorar nuevas aplicaciones!',
      '🌐 Si el internet no funciona, intente reiniciar el router o consulte con su proveedor.',
      '☎️ Si necesita llamar por teléfono y tiene problemas, revise la señal o pida ayuda.'
    ]
  },
  {
    keywords: ['trámite', 'documento', 'pensión', 'subsidio', 'banco', 'dinero'],
    responses: [
      '📝 Para trámites y documentos, lleve siempre su identificación y consulte los requisitos antes de ir.',
      '🏦 Si va al banco, procure ir acompañado y revise bien sus movimientos.',
      '💰 Para dudas sobre pensión o subsidios, consulte con la entidad correspondiente o pida ayuda a un familiar.'
    ]
  },
  {
    keywords: ['movilidad', 'caminar', 'bastón', 'silla de ruedas', 'transporte'],
    responses: [
      '🚶‍♂️ Si usa bastón o silla de ruedas, asegúrese de que estén en buen estado.',
      '🚌 Para transporte público, consulte los horarios y rutas antes de salir.',
      '👟 Caminar es excelente ejercicio, pero hágalo con calzado cómodo y seguro.'
    ]
  },
  {
    keywords: ['sueño', 'descanso', 'insomnio', 'dormir'],
    responses: [
      '😴 Dormir bien es fundamental para la salud. Mantenga horarios regulares de sueño.',
      '🛏️ Si tiene insomnio, evite pantallas antes de dormir y consulte a su médico si persiste.',
      '🌙 Un buen descanso ayuda a tener energía y ánimo positivo.'
    ]
  },
  {
    keywords: ['vacuna', 'vacunación', 'gripe', 'covid', 'influenza'],
    responses: [
      '💉 Mantenga sus vacunas al día para protegerse de enfermedades.',
      '🦠 Si tiene dudas sobre la vacunación, consulte con su centro de salud.',
      '🤧 La vacuna contra la gripe es recomendable para adultos mayores cada año.'
    ]
  },
  {
    keywords: ['visión', 'lentes', 'ojos', 'oftalmólogo'],
    responses: [
      '👓 Use sus lentes si los necesita y manténgalos limpios.',
      '👁️ Si nota cambios en su visión, consulte al oftalmólogo.',
      '📝 Revise la fecha de su última consulta de ojos y agende una si es necesario.'
    ]
  },
  {
    keywords: ['audición', 'oído', 'audífono', 'sordera'],
    responses: [
      '👂 Si usa audífonos, revise las pilas y manténgalos limpios.',
      '🔊 Si tiene dificultad para oír, consulte con un especialista.',
      '🦻 La salud auditiva es importante para la comunicación y el bienestar.'
    ]
  },
  {
    keywords: ['memoria', 'olvido', 'recordar', 'ejercicios mentales'],
    responses: [
      '🧠 Realice ejercicios mentales como leer, hacer crucigramas o conversar.',
      '📅 Use la app para registrar citas y medicamentos, así no olvida nada importante.',
      '💡 Si nota olvidos frecuentes, consulte con su médico.'
    ]
  },
  {
    keywords: ['seguridad', 'robo', 'cuidado', 'alerta'],
    responses: [
      '🔒 Mantenga sus pertenencias seguras y esté atento en lugares públicos.',
      '🚨 Si nota algo sospechoso, avise a la policía o a un familiar.',
      '🛡️ La seguridad es fundamental para su tranquilidad.'
    ]
  },
  {
    keywords: ['clima', 'lluvia', 'calor', 'frío', 'temperatura'],
    responses: [
      '🌦️ Revise el clima antes de salir y vístase acorde a la temperatura.',
      '☀️ En días de calor, manténgase hidratado y evite el sol directo.',
      '❄️ En días fríos, abríguese bien y cuide su salud.'
    ]
  },
  {
    keywords: ['viaje', 'vacaciones', 'salida', 'turismo'],
    responses: [
      '✈️ Si va de viaje, prepare sus medicamentos y documentos con anticipación.',
      '🧳 Disfrute sus vacaciones y tome precauciones de salud.',
      '🚗 Si sale de paseo, avise a un familiar y lleve lo necesario.'
    ]
  },
  {
    keywords: ['mascota', 'perro', 'gato', 'animal'],
    responses: [
      '🐶 Las mascotas brindan compañía y alegría. Cuídelas y disfrute su presencia.',
      '🐱 Si tiene dudas sobre el cuidado de su mascota, consulte con el veterinario.',
      '🦜 Los animales pueden ayudar a mejorar el ánimo y la salud emocional.'
    ]
  },
  {
    keywords: ['leer', 'libro', 'lectura', 'revista'],
    responses: [
      '📚 Leer es excelente para la mente y el entretenimiento.',
      '📰 Las revistas y libros pueden ser una buena compañía en casa.',
      '📖 Comparta sus lecturas favoritas con amigos y familiares.'
    ]
  },
  {
    keywords: ['televisión', 'tv', 'programa', 'película'],
    responses: [
      '📺 Ver televisión puede ser entretenido, elija programas que le gusten.',
      '🎬 Las películas pueden ser una buena forma de relajarse.',
      '📼 Comparta sus programas favoritos con sus seres queridos.'
    ]
  },
  {
    keywords: ['internet', 'correo', 'redes sociales', 'facebook', 'whatsapp'],
    responses: [
      '🌐 El internet permite comunicarse y aprender cosas nuevas. ¡Aproveche sus beneficios!',
      '📧 Si usa correo electrónico, revise su bandeja de entrada regularmente.',
      '💬 Las redes sociales pueden ayudarle a estar en contacto con familia y amigos.'
    ]
  },
  {
    keywords: ['medicamento', 'pastilla', 'dosis', 'farmacia', 'receta'],
    responses: [
      '😊 Recuerde tomar sus medicamentos según la indicación médica. ¡Su salud es lo más importante! 💊',
      '🤗 Si tiene dudas sobre la dosis, consulte a su médico o farmacéutico. ¡Ellos están para ayudarle! 👨‍⚕️',
      '⏰ No olvide registrar sus medicamentos en la app para recibir recordatorios y cuidar de usted. 💙',
      '📝 Si necesita comprar medicamentos, verifique que tenga la receta médica. ¡Todo por su bienestar! 🏥',
      '🏪 Las farmacias pueden ayudarle con información sobre sus medicamentos. ¡No dude en preguntar!'
    ]
  },
  {
    keywords: ['cita', 'doctor', 'consulta', 'médico', 'hospital', 'especialista'],
    responses: [
      '🕒 Recuerde llegar puntual a su cita médica. ¡Su tiempo y salud valen mucho! 😊',
      '📄 Lleve sus documentos y lista de medicamentos a la consulta. ¡Así todo será más fácil! 👍',
      '📅 Si necesita agendar una cita, puede hacerlo desde la app. ¡Estamos para ayudarle! 🤝',
      '👩‍⚕️ Consulte con su especialista si tiene dudas sobre su tratamiento. ¡Nunca está solo! 💚'
    ]
  },
  {
    keywords: ['enfermedad', 'síntoma', 'dolor', 'presión', 'glucosa', 'emergencia'],
    responses: [
      '💬 Si presenta síntomas nuevos, consulte a su médico. ¡Cuidarse es quererse! 💖',
      '📝 Mantenga un registro de sus síntomas para informar al doctor. ¡Su salud nos importa! 😊',
      '⚠️ Recuerde que la app no reemplaza la atención médica profesional. ¡Siempre consulte a un experto! 👨‍⚕️',
      '💓 Si su presión o glucosa está fuera de lo normal, comuníquese con su médico. ¡Su bienestar es prioridad! 👍',
      '🚨 En caso de emergencia, llame al número de emergencias local. ¡Estamos aquí para apoyarle!'
    ]
  },
  {
    keywords: ['ayuda', 'soporte', 'problema', 'duda', 'pregunta'],
    responses: [
      '🙋‍♂️ ¿Necesita ayuda? Puede contactarnos desde la sección de soporte. ¡Estamos para servirle! 😊',
      '❓ Para dudas sobre la app, revise la sección de preguntas frecuentes. ¡Seguro encontrará lo que busca! 📖',
      '🔄 Si tiene problemas técnicos, intente reiniciar la aplicación. ¡A veces eso soluciona todo! 😉',
      '🤖 Estoy aquí para ayudarle con cualquier pregunta sobre la app. ¡No dude en preguntar!'
    ]
  },
  {
    keywords: ['hola', 'buenos días', 'buenas tardes', 'buenas noches', 'saludo', 'saludos', 'hey', 'holi', 'qué tal'],
    responses: [
      '👋 ¡Hola! ¿En qué puedo ayudarte hoy? ¡Estoy feliz de conversar contigo! 😊',
      '🌞 ¡Buenos días! ¿Necesita información sobre medicamentos o citas? ¡Estoy aquí para ayudarle! 💙',
      '🌇 ¡Buenas tardes! Espero que esté teniendo un gran día. ¿En qué puedo ayudarle? 🤗',
      '🌙 ¡Buenas noches! Recuerde descansar y cuidar su salud. ¡Que tenga dulces sueños! 😴',
      '🙌 ¡Saludos! Espero que esté muy bien. ¿Cómo puedo ayudarle hoy?'
    ]
  },
  {
    keywords: ['adiós', 'hasta luego', 'nos vemos', 'chau', 'bye', 'despedida', 'cuídate', 'gracias'],
    responses: [
      '👋 ¡Adiós! Cuídese mucho y recuerde que siempre puede volver a conversar conmigo. 😊',
      '🙏 Gracias por usar la app. ¡Que tenga un excelente día!',
      '🤗 Hasta luego, espero haberle ayudado. ¡No olvide cuidar su salud!',
      '💙 Nos vemos pronto. ¡Recuerde que aquí siempre tiene apoyo!',
      '🙋‍♂️ Chau, cualquier cosa aquí estaré para ayudarle.'
    ]
  },
  {
    keywords: ['familia', 'hijo', 'nieto', 'amigo'],
    responses: [
      '👨‍👩‍👧‍👦 La familia es muy importante para el bienestar. ¡Comparta sus dudas y alegrías con ellos! 💚',
      '🤝 Si necesita ayuda, puede pedir apoyo a sus hijos o nietos. ¡Juntos es más fácil! 😊',
      '👫 Los amigos pueden acompañarle a sus citas médicas. ¡La compañía siempre ayuda!'
    ]
  },
  {
    keywords: ['alimentación', 'comida', 'dieta', 'nutrición'],
    responses: [
      '🥗 Mantenga una alimentación balanceada y siga las recomendaciones de su médico. ¡Su cuerpo se lo agradecerá! 😊',
      '🍎 La dieta saludable ayuda a prevenir enfermedades. ¡Cuide su alimentación cada día! 💪',
      '👨‍⚕️ Consulte con un nutricionista si tiene dudas sobre su alimentación. ¡Siempre es bueno aprender más!'
    ]
  },
  {
    keywords: ['ejercicio', 'caminar', 'actividad', 'deporte'],
    responses: [
      '🏃‍♂️ El ejercicio regular es beneficioso para la salud. ¡Muévase y disfrute cada paso! 😊',
      '🚶‍♀️ Caminar diariamente ayuda a mantener el cuerpo activo. ¡Un paseo siempre alegra el día! 🌳',
      '👨‍⚕️ Consulte con su médico antes de iniciar una nueva actividad física. ¡Cuide su bienestar!'
    ]
  },
  {
    keywords: ['ánimo', 'feliz', 'triste', 'preocupado'],
    responses: [
      '😊 Mantenga el ánimo positivo y comparta sus sentimientos con sus seres queridos. ¡Nunca está solo! 💚',
      '🤗 Si se siente triste o preocupado, hable con alguien de confianza. ¡Siempre hay alguien dispuesto a escuchar! 💬',
      '💪 Recuerde que siempre hay apoyo disponible. ¡Usted es importante y merece sentirse bien!'
    ]
  }
];

function getResponse(msg) {
  msg = msg.toLowerCase();
  for (const grupo of RESPUESTAS) {
    if (grupo.keywords.some(k => msg.includes(k))) {
      const idx = Math.floor(Math.random() * grupo.responses.length);
      return grupo.responses[idx];
    }
  }
  // Respuesta por defecto
  const defaultResponses = [
    '🤔 No entendí su pregunta, ¿puede reformularla? ¡Estoy aquí para ayudarle! 😊',
    '🔎 Por favor, intente con otras palabras clave o cuénteme más. ¡Quiero ayudarle! 💬',
    '🤖 Estoy aquí para ayudarle con medicamentos, citas y dudas generales. ¡Pregunte lo que necesite!'
  ];
  return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
}

export default function Chatbot() {
  const [messages, setMessages] = useState([
    { from: 'bot', text: '¡Hola! Soy tu asistente virtual. ¿En qué puedo ayudarte?' }
  ]);
  const [input, setInput] = useState('');
  const navigate = useNavigate();
  const messagesEndRef = React.useRef(null);

  React.useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  const sendMessage = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    const userMsg = { from: 'user', text: input };
    const botMsg = { from: 'bot', text: getResponse(input) };
    setMessages([...messages, userMsg, botMsg]);
    setInput('');
  };

  return (
    <div className="container" style={{maxWidth:'500px'}}>
      <h2><span className="icon">🤖</span>Chatbot de Ayuda</h2>
      <div style={{background:'#f5f5f5',borderRadius:'12px',padding:'1rem',height:'260px',overflowY:'auto',marginBottom:'1rem',textAlign:'left'}}>
        {messages.map((msg, i) => (
          <div key={i} style={{margin:'0.5rem 0',textAlign:msg.from==='user'?'right':'left'}}>
            <span style={{fontWeight:'bold'}}>{msg.from==='user'?'👤':'🤖'}</span> {msg.text}
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>
      <form onSubmit={sendMessage} style={{display:'flex',gap:'0.5rem',alignItems:'center',marginTop:'1rem'}}>
        <input 
          value={input} 
          onChange={e => setInput(e.target.value)} 
          placeholder="Escriba su mensaje..." 
          style={{
            flex:1,
            fontSize:'1.3rem',
            padding:'1rem',
            borderRadius:'12px',
            border:'2px solid #1976d2',
            background:'#f0f8ff',
            outline:'none',
            boxShadow:'0 2px 8px #1976d220'
          }} 
          aria-label="Campo para escribir mensaje al chatbot"
        />
      </form>
      <button type="submit" style={{fontSize:'1.3rem',padding:'1rem 1.5rem',borderRadius:'12px'}}><span className="icon">➡️</span>Enviar</button>
      <button onClick={() => navigate(-1)} style={{background:'#aaa',marginTop:'1rem'}}><span className="icon">⬅️</span>Volver</button>
    </div>
  );
}