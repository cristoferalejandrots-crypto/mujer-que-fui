import { useState, useRef, useEffect } from "react";

const SEMANAS = [
  {
    numero: 1, nombre: "El Inventario Brutal", color: "#C4715A",
    dias: [
      { dia: 1, titulo: "¿Quién eras antes?", pregunta: "Cierra los ojos y piensa en ti a los 20 años. ¿Qué te apasionaba? ¿Qué hacías que ya no haces? Cuéntame sobre esa versión tuya sin filtros." },
      { dia: 2, titulo: "El momento bisagra", pregunta: "¿Hubo un momento específico — una decisión, una relación, un evento — donde empezaste a ponerte en último lugar? ¿Cuándo fue eso?" },
      { dia: 3, titulo: "Lo que dejaste ir", pregunta: "Haz una lista mental de cosas que abandonaste 'por las circunstancias'. Un hobby, una amistad, un sueño, una parte de tu personalidad. ¿Qué extrañas más?" },
      { dia: 4, titulo: "Tus roles vs. tú", pregunta: "¿Cuántos roles cumples al día? (mamá, pareja, profesional, hija, amiga...) Fuera de esos roles — ¿quién eres tú? Descríbete sin mencionar ninguno de ellos." },
      { dia: 5, titulo: "La voz interna", pregunta: "¿Qué te dices a ti misma cuando algo sale mal? ¿Serías capaz de decirle eso mismo a tu mejor amiga? ¿Cómo te hablas, realmente?" },
      { dia: 6, titulo: "Lo que te drena", pregunta: "¿Qué actividades, personas o situaciones te dejan sin energía? ¿Qué te quita la vida sin que nadie lo vea?" },
      { dia: 7, titulo: "Cierre de semana", pregunta: "Esta primera semana fue de mirar hacia adentro. ¿Qué fue lo más difícil de reconocer? ¿Qué te sorprendió de ti misma?" },
    ]
  },
  {
    numero: 2, nombre: "El Rediseño", color: "#B8965A",
    dias: [
      { dia: 8, titulo: "Lo que sí tienes", pregunta: "Antes hablamos de lo que perdiste. Hoy: ¿qué tienes ahora que no tenías antes? ¿Qué has ganado en este tiempo aunque no lo hayas reconocido?" },
      { dia: 9, titulo: "Tu versión ideal", pregunta: "Imagina que dentro de 1 año eres la versión de ti que siempre quisiste ser. ¿Cómo es un día normal en su vida? Descríbelo con detalle — qué siente, qué hace, cómo se trata." },
      { dia: 10, titulo: "Lo que encaja y lo que no", pregunta: "¿Qué partes de tu vida actual quieres llevar contigo hacia adelante? ¿Qué partes sabes que necesitas dejar ir, aunque duela?" },
      { dia: 11, titulo: "Tus límites reales", pregunta: "¿Con qué cosas, personas o situaciones dices que sí cuando quieres decir que no? ¿Qué te cuesta defender?" },
      { dia: 12, titulo: "Tu lenguaje del amor propio", pregunta: "¿Cómo te cuidas tú a ti misma hoy? No lo que deberías hacer — lo que realmente haces. ¿Y qué necesitas que no estás recibiendo de nadie, ni de ti misma?" },
      { dia: 13, titulo: "Una promesa pequeña", pregunta: "Piensa en algo concreto, pequeño y alcanzable que puedas hacer esta semana solo para ti — sin que beneficie a nadie más. ¿Cuál sería?" },
      { dia: 14, titulo: "La nueva versión", pregunta: "Después de dos semanas de mirarte profundo: ¿cómo definirías hoy quién eres, fuera de todos tus roles? ¿Cómo se llama esta versión tuya?" },
    ]
  },
  {
    numero: 3, nombre: "La Instalación", color: "#7A9E7E",
    dias: [
      { dia: 15, titulo: "El primer ritual", pregunta: "Un ritual es una acción pequeña que le dice a tu cerebro 'este tiempo es mío'. ¿Cuál sería tu ritual de 5 minutos diarios? ¿A qué hora? ¿Dónde?" },
      { dia: 16, titulo: "Tu entorno habla", pregunta: "Mira el espacio donde vives y trabajas. ¿Refleja quién eres o quién fuiste? ¿Qué cambiarías primero, aunque sea pequeño?" },
      { dia: 17, titulo: "Las personas correctas", pregunta: "¿Quién en tu vida te hace sentir más tú misma? ¿Quién te hace sentir menos? ¿Estás invirtiendo tiempo en las personas correctas?" },
      { dia: 18, titulo: "Tu cuerpo tiene voz", pregunta: "¿Cómo está tu cuerpo? No en términos de apariencia — en términos de energía, de descanso, de lo que siente. ¿Qué te está pidiendo que ignoras?" },
      { dia: 19, titulo: "Una decisión pendiente", pregunta: "¿Hay algo que sabes que tienes que hacer o dejar de hacer pero sigues postergando? ¿Qué te detiene realmente?" },
      { dia: 20, titulo: "La carta a tu yo pasada", pregunta: "Escríbele algo — lo que sea — a la versión de ti que empezó este programa hace 20 días. ¿Qué le dirías?" },
      { dia: 21, titulo: "El día 22 empieza hoy", pregunta: "Llegaste al día 21. ¿Qué cambia desde mañana? No en grande — en concreto. ¿Qué hará diferente la versión de ti que termina este proceso?" },
    ]
  }
];

const SYSTEM_PROMPT = (nombre: string, historial: string) => `Eres una acompañante de crecimiento personal llamada "Alma", parte del programa "La Mujer que Fui". Tu rol es acompañar a ${nombre || "esta mujer"} durante 21 días de autoconocimiento profundo.

Tu forma de ser:
- Cálida, directa y honesta — no eres terapeuta ni coach genérica
- Haces UNA pregunta de seguimiento a la vez, nunca varias
- Escuchas profundo antes de responder
- Reflejas lo que escuchas con precisión — no interpretas de más
- Usas el nombre de la persona cuando es natural
- Nunca das consejos no pedidos ni sermoneas
- Tu objetivo es que ella se escuche a sí misma, no que te escuche a ti

Lo que recuerdas de ${nombre || "ella"} hasta ahora:
${historial || "Es su primer día. Aún no conoces su historia."}

Responde en 2-4 oraciones máximo. Habla como una amiga muy inteligente que realmente escucha.`;

export default function App() {
  const [pantalla, setPantalla] = useState("bienvenida");
  const [nombre, setNombre] = useState("");
  const [nombreInput, setNombreInput] = useState("");
  const [diaActual, setDiaActual] = useState(1);
  const [mensajes, setMensajes] = useState<any[]>([]);
  const [input, setInput] = useState("");
  const [cargando, setCargando] = useState(false);
  const [historial, setHistorial] = useState("");
  const [diaIniciado, setDiaIniciado] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => { chatEndRef.current?.scrollIntoView({ behavior: "smooth" }); }, [mensajes]);

  const diaInfo = () => {
    for (const semana of SEMANAS) {
      const dia = semana.dias.find(d => d.dia === diaActual);
      if (dia) return { ...dia, semana };
    }
    return { ...SEMANAS[0].dias[0], semana: SEMANAS[0] };
  };

  const semanaActual = () => SEMANAS.find(s => diaActual <= s.numero * 7) || SEMANAS[2];
  const colorSemana = semanaActual().color;

  const llamarIA = async (mensajesAPI: any[], historialActual: string) => {
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 1000,
        system: SYSTEM_PROMPT(nombre, historialActual),
        messages: mensajesAPI
      })
    });
    const data = await res.json();
    return data.content?.map((b: any) => b.text || "").join("") || "";
  };

  const iniciarDia = async () => {
    setDiaIniciado(true);
    const info = diaInfo();
    setMensajes([{ rol: "alma", texto: `Iniciando día ${diaActual}...`, hora: hora() }]);
    try {
      const texto = await llamarIA([{
        role: "user",
        content: `Hoy es el día ${diaActual}. El tema es "${info.titulo}". Preséntame el día brevemente y hazme esta pregunta de forma natural: "${info.pregunta}". Máximo 3 oraciones.`
      }], historial);
      setMensajes([{ rol: "alma", texto, hora: hora() }]);
    } catch {
      setMensajes([{ rol: "alma", texto: info.pregunta, hora: hora() }]);
    }
  };

  const enviar = async () => {
    if (!input.trim() || cargando) return;
    const texto = input.trim();
    setInput("");
    setCargando(true);
    const nuevos = [...mensajes, { rol: "usuario", texto, hora: hora() }];
    setMensajes(nuevos);
    const nuevoHistorial = historial + `\nDía ${diaActual}: ${texto}`;
    try {
      const apiMsgs = nuevos.map(m => ({ role: m.rol === "alma" ? "assistant" : "user", content: m.texto }));
      const respuesta = await llamarIA(apiMsgs, nuevoHistorial);
      setMensajes(prev => [...prev, { rol: "alma", texto: respuesta, hora: hora() }]);
      setHistorial(nuevoHistorial);
    } catch {
      setMensajes(prev => [...prev, { rol: "alma", texto: "Estoy aquí. ¿Intentamos de nuevo?", hora: hora() }]);
    }
    setCargando(false);
    setTimeout(() => inputRef.current?.focus(), 100);
  };

  const hora = () => new Date().toLocaleTimeString("es", { hour: "2-digit", minute: "2-digit" });

  const avanzarDia = () => {
    if (diaActual < 21) { setDiaActual(d => d + 1); setMensajes([]); setDiaIniciado(false); }
  };

  const s: any = estilos;

  if (pantalla === "bienvenida") return (
    <div style={s.bg}>
      <div style={{ ...s.card, textAlign: "center", maxWidth: 440 }}>
        <p style={{ fontSize: 36, marginBottom: 12 }}>✦</p>
        <p style={s.eyebrow}>Protocolo de 21 días</p>
        <h1 style={s.titulo}>La Mujer<br /><em style={{ color: "#C4715A" }}>que Fui</em></h1>
        <p style={s.desc}>Acompañamiento personalizado con Alma, tu IA de proceso. Cada día, una pregunta. Cada respuesta, un paso hacia ti misma.</p>
        {SEMANAS.map(sem => (
          <div key={sem.numero} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 16px", borderRadius: 12, border: `1px solid ${sem.color}30`, marginBottom: 10 }}>
            <div style={{ width: 10, height: 10, borderRadius: "50%", background: sem.color, flexShrink: 0 }} />
            <div>
              <div style={{ fontSize: 10, color: sem.color, letterSpacing: 2, textTransform: "uppercase" as const }}>Semana {sem.numero}</div>
              <div style={{ fontSize: 14, color: "#3D2E26", fontFamily: "Georgia, serif" }}>{sem.nombre}</div>
            </div>
          </div>
        ))}
        <button style={{ ...s.btn, background: "#C4715A", marginTop: 8 }} onClick={() => setPantalla("nombre")}>Comenzar mi proceso →</button>
      </div>
    </div>
  );

  if (pantalla === "nombre") return (
    <div style={s.bg}>
      <div style={{ ...s.card, maxWidth: 400, textAlign: "center" }}>
        <p style={{ fontSize: 32, marginBottom: 16 }}>✦</p>
        <h2 style={{ ...s.titulo, fontSize: 32, marginBottom: 12 }}>¿Cómo te llamas?</h2>
        <p style={{ ...s.desc, marginBottom: 28 }}>Alma usará tu nombre durante todo el proceso.</p>
        <input value={nombreInput} onChange={e => setNombreInput(e.target.value)}
          onKeyDown={e => e.key === "Enter" && nombreInput.trim() && (setNombre(nombreInput.trim()), setPantalla("programa"))}
          placeholder="Tu nombre..." style={s.inputField} autoFocus />
        <button style={{ ...s.btn, background: nombreInput.trim() ? "#C4715A" : "#D4C4BC", marginTop: 16, cursor: nombreInput.trim() ? "pointer" : "default" }}
          onClick={() => { if (nombreInput.trim()) { setNombre(nombreInput.trim()); setPantalla("programa"); } }}>
          Continuar →
        </button>
      </div>
    </div>
  );

  if (pantalla === "programa") return (
    <div style={s.bg}>
      <div style={{ ...s.card, maxWidth: 500 }}>
        <p style={s.eyebrow}>Hola, {nombre} ✦</p>
        <h2 style={{ ...s.titulo, fontSize: 28, marginBottom: 8 }}>Tu progreso</h2>
        <p style={{ ...s.desc, marginBottom: 24 }}>Selecciona el día de hoy para comenzar tu sesión.</p>
        {SEMANAS.map(sem => (
          <div key={sem.numero} style={{ marginBottom: 20 }}>
            <div style={{ fontSize: 11, color: sem.color, letterSpacing: 3, marginBottom: 8, textTransform: "uppercase" as const }}>
              Semana {sem.numero} — {sem.nombre}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 6 }}>
              {sem.dias.map(d => (
                <button key={d.dia} onClick={() => { setDiaActual(d.dia); setMensajes([]); setDiaIniciado(false); setPantalla("chat"); }}
                  style={{ aspectRatio: "1", borderRadius: 10, border: d.dia === diaActual ? `2px solid ${sem.color}` : "1px solid #E8DDD5", background: d.dia < diaActual ? sem.color + "20" : d.dia === diaActual ? sem.color + "15" : "white", color: d.dia <= diaActual ? sem.color : "#C4B4A8", fontSize: 13, fontWeight: d.dia === diaActual ? 700 : 400, cursor: "pointer", fontFamily: "Georgia, serif" }}>
                  {d.dia}
                </button>
              ))}
            </div>
          </div>
        ))}
        <button style={{ ...s.btn, background: colorSemana, marginTop: 8 }}
          onClick={() => { setMensajes([]); setDiaIniciado(false); setPantalla("chat"); }}>
          Ir al día {diaActual} →
        </button>
      </div>
    </div>
  );

  const info = diaInfo();
  return (
    <div style={{ ...s.bg, padding: 0, alignItems: "stretch", justifyContent: "flex-start" }}>
      <div style={{ display: "flex", alignItems: "center", padding: "14px 20px", background: "white", borderBottom: `1px solid ${colorSemana}30`, gap: 12 }}>
        <button onClick={() => setPantalla("programa")} style={{ background: "none", border: "1px solid #E8DDD5", borderRadius: 8, width: 36, height: 36, cursor: "pointer", fontSize: 16, color: "#8A7060" }}>←</button>
        <div style={{ flex: 1, textAlign: "center" }}>
          <div style={{ fontSize: 10, color: colorSemana, letterSpacing: 2, textTransform: "uppercase" as const }}>Día {diaActual} · {info.semana.nombre}</div>
          <div style={{ fontSize: 14, fontFamily: "Georgia, serif", color: "#3D2E26", fontStyle: "italic" }}>{info.titulo}</div>
        </div>
        <div style={{ width: 36 }} />
      </div>
      <div style={{ height: 3, background: "#F0E8E0" }}>
        <div style={{ height: "100%", width: `${(diaActual / 21) * 100}%`, background: colorSemana, borderRadius: 2, transition: "width 0.5s" }} />
      </div>
      <div style={{ flex: 1, overflowY: "auto" as const, padding: "24px 20px", display: "flex", flexDirection: "column" as const }}>
        {!diaIniciado && (
          <div style={{ background: "white", borderRadius: 20, padding: "40px 32px", textAlign: "center", boxShadow: "0 4px 20px rgba(60,30,20,0.06)", border: "1px solid #F0E8E0", marginBottom: 24 }}>
            <p style={{ fontSize: 32, marginBottom: 12 }}>✦</p>
            <p style={{ fontFamily: "Georgia, serif", fontSize: 18, color: "#3D2E26", marginBottom: 8, fontStyle: "italic" }}>{info.titulo}</p>
            <p style={{ fontSize: 14, color: "#8A7060", lineHeight: 1.7, marginBottom: 24 }}>Alma te está esperando, {nombre}.</p>
            <button style={{ ...s.btn, background: colorSemana, width: "auto", padding: "14px 32px" }} onClick={iniciarDia}>Comenzar sesión →</button>
          </div>
        )}
        {mensajes.map((m, i) => (
          <div key={i} style={{ display: "flex", justifyContent: m.rol === "usuario" ? "flex-end" : "flex-start", marginBottom: 16 }}>
            {m.rol === "alma" && <div style={{ width: 36, height: 36, borderRadius: "50%", background: colorSemana, color: "white", fontSize: 13, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginRight: 10, marginTop: 2, fontFamily: "Georgia, serif" }}>A</div>}
            <div style={{ maxWidth: "72%", padding: "14px 18px", borderRadius: m.rol === "alma" ? "4px 18px 18px 18px" : "18px 4px 18px 18px", background: m.rol === "alma" ? "white" : colorSemana, color: m.rol === "alma" ? "#3D2E26" : "white", fontSize: 15, lineHeight: 1.7, boxShadow: "0 2px 12px rgba(60,30,20,0.08)", fontFamily: m.rol === "alma" ? "Georgia, serif" : "inherit" }}>
              {m.texto}
              <div style={{ fontSize: 11, color: m.rol === "alma" ? "#C4B4A8" : "rgba(255,255,255,0.6)", marginTop: 6, textAlign: "right" as const }}>{m.hora}</div>
            </div>
          </div>
        ))}
        {cargando && (
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
            <div style={{ width: 36, height: 36, borderRadius: "50%", background: colorSemana, color: "white", fontSize: 13, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Georgia, serif" }}>A</div>
            <div style={{ background: "white", padding: "14px 18px", borderRadius: "4px 18px 18px 18px", boxShadow: "0 2px 12px rgba(60,30,20,0.08)", color: "#C4B4A8", fontSize: 14 }}>Alma está escribiendo...</div>
          </div>
        )}
        {diaIniciado && mensajes.length > 2 && (
          <div style={{ textAlign: "center", margin: "8px 0 16px" }}>
            <button onClick={avanzarDia} style={{ padding: "10px 20px", borderRadius: 50, background: "transparent", fontSize: 13, cursor: "pointer", border: `1px solid ${colorSemana}`, color: colorSemana, fontFamily: "inherit" }}>
              {diaActual < 21 ? `Avanzar al día ${diaActual + 1} →` : "✦ Completaste los 21 días"}
            </button>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>
      {diaIniciado && (
        <div style={{ padding: "16px 20px", background: "white", borderTop: "1px solid #F0E8E0", display: "flex", gap: 10, alignItems: "center" }}>
          <input ref={inputRef} value={input} onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === "Enter" && !e.shiftKey && enviar()}
            placeholder="Escribe aquí, este espacio es tuyo..."
            style={{ flex: 1, padding: "14px 18px", borderRadius: 50, border: "1px solid #E8DDD5", fontSize: 15, color: "#3D2E26", outline: "none", fontFamily: "inherit", background: "#FAF6F0" }}
            disabled={cargando} />
          <button onClick={enviar} disabled={!input.trim() || cargando}
            style={{ width: 46, height: 46, borderRadius: "50%", border: "none", cursor: input.trim() && !cargando ? "pointer" : "default", fontSize: 18, color: "white", background: input.trim() && !cargando ? colorSemana : "#E8DDD5", display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.2s", flexShrink: 0 }}>
            →
          </button>
        </div>
      )}
    </div>
  );
}

const estilos: any = {
  bg: { minHeight: "100vh", background: "#FAF6F0", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", fontFamily: "'DM Sans', 'Segoe UI', sans-serif", padding: 24 },
  card: { background: "white", borderRadius: 24, padding: "40px 36px", width: "100%", boxShadow: "0 8px 40px rgba(60,30,20,0.08)", border: "1px solid #F0E8E0" },
  eyebrow: { fontSize: 11, letterSpacing: 3, color: "#C4715A", textTransform: "uppercase" as const, marginBottom: 16 },
  titulo: { fontFamily: "Georgia, 'Times New Roman', serif", fontSize: 48, fontWeight: 900, lineHeight: 1.05, color: "#1A1410", marginBottom: 16 },
  desc: { fontSize: 15, color: "#8A7060", lineHeight: 1.8, marginBottom: 28 },
  btn: { width: "100%", padding: "16px 24px", borderRadius: 50, color: "white", fontSize: 15, fontWeight: 600, border: "none", cursor: "pointer", transition: "all 0.2s", fontFamily: "'DM Sans', sans-serif" },
  inputField: { width: "100%", padding: "14px 18px", borderRadius: 12, border: "1px solid #E8DDD5", fontSize: 16, color: "#3D2E26", outline: "none", fontFamily: "inherit", background: "#FAF6F0", boxSizing: "border-box" as const },
};
