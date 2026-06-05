'use client';

import React, { useState, useEffect } from 'react';

const ALL_IDEAS = [
  { label: "💻 Mac vs Viaje", text: "Tengo $1,500 dólares ahorrados. ¿Me conviene comprarme una Mac Pro para trabajar o usarlos para un viaje de estudios a Canadá?" },
  { label: "🚀 Renunciar por Negocio", text: "Quiero dejar mi trabajo estable de oficina para abrir un negocio de comida rápida con mis ahorros de $5,000. ¿Qué pasa in 3 años?" },
  { label: "🚗 Auto vs Acciones", text: "Tengo $10,000 dólares. ¿Debo dar el enganche para un auto del año o meterlos a un fondo de inversión que me dé rendimientos?" },
  { label: "🏠 Renta vs Comprar", text: "Gano $2,000 al mes. ¿Es mejor seguir rentando un departamento bonito o pedir un crédito al banco por 20 años para comprar una casa propia?" },
  { label: "🎓 Universidad vs Online", text: "Tengo dinero para pagar una carrera universitaria de 4 años o hacer cursos online rápidos y usar el resto para lanzar mi empresa. ¿Qué me da más dinero?" },
  { label: "🪙 Todo a Cripto", text: "Recibí un bono de $3,000 dólares. ¿Qué pasa con mi futuro si lo meto todo a Bitcoin hoy en lugar de dejarlo guardado en el banco?" },
  { label: "📱 Cambio de iPhone", text: "Tengo un iPhone 13 que funciona bien, pero quiero comprar el último modelo a crédito en 24 cuotas. ¿Afecta mucho mi capacidad de ahorro?" },
  { label: "🏬 Franquicia vs Marca Propia", text: "Tengo $15,000 dólares para emprender. ¿Me conviene pagar los derechos de una franquicia pequeña ya conocida o crear mi propia marca desde cero?" },
  { label: "💳 Pagar Deuda vs Invertir", text: "Tengo una deuda de tarjeta de crédito de $2,000 que me cobra intereses, pero encontré un negocio que promete darme 15% anual. ¿Qué hago primero?" },
  { label: "🌍 Nómada Digital vs Oficina", text: "Tengo una oferta de trabajo remoto ganando 20% menos que mi empleo actual in oficina, pero podré viajar por el mundo mientras trabajo. ¿Vale la pena financieramente?" },
  { label: "📈 Acciones de IA", text: "Ahorré $1,000 dólares este año. ¿Debería invertirlos por completo en acciones de empresas de Inteligencia Artificial o dejarlos en un fondo seguro?" },
  { label: "🎨 Agencia de Edición", text: "Quiero gastar $800 dólares en un monitor profesional y herramientas premium de edición de video para lanzar mi agencia freelance. ¿Recuperaré la inversión rápido?" },
  { label: "🧥 Marca de Ropa", text: "Quiero invertir $2,500 en fabricar una colección de ropa urbana y venderla por Instagram. ¿Es un negocio escalable a largo plazo?" },
  { label: "📦 Bodegas vs Departamentos", text: "Tengo un capital mediano. ¿Es mejor comprar dos bodegas pequeñas para rentar a empresas o dar el enganche para un departamento de vivienda?" },
  { label: "🛍️ Setup de Streaming", text: "Quiero invertir $1,200 en micrófonos, cámaras y luces profesionales para empezar a crear contenido en redes. ¿Es una buena decisión financiera hoy?" },
  { label: "⚽ Futbolista Profesional", text: "Tengo 15 años, entreno todos los días en una academia local que me cuesta bastante dinero. ¿Qué probabilidad real hay de que llegue a ser futbolista profesional y vuelva millonaria a mi familia?" },
  { label: "🎮 Programador de Videojuegos", text: "Quiero encerrarme 6 meses a desarrollar un videojuego indie para Steam por mi cuenta en lugar de buscar un empleo tradicional. ¿Voy a terminar quebrado o millonario?" },
  { label: "📊 Day Trading de Riesgo", text: "Aprendí una estrategia de trading en YouTube y quiero meter los $600 de mis ahorros a operar con apalancamiento en Forex esta misma semana. ¿Qué tan rápido puedo duplicarlo?" },
  { label: "☕ Cafetería de Especialidad", text: "Quiero asociarme con un amigo para abrir una barra de café de especialidad en una zona universitaria. No tenemos experiencia pero sí muchas ganas. ¿Es rentable hoy en día?" },
  { label: "🤖 Automatización con IA", text: "Quiero vender servicios de creación de chatbots con Inteligencia Artificial a negocios locales cobrándoles una suscripción mensual. ¿Es un mercado saturado o una mina de oro?" },
  { label: "🎵 Productor Musical", text: "Quiero comprar una licencia de software de producción musical y beats para venderlos a artistas urbanos independientes por internet. ¿Se puede vivir de esto a corto plazo?" },
  { label: "🗺️ Inversión en Tierras", text: "Me ofrecen comprar un lote de terreno barato a las afueras de la ciudad sin servicios básicos aún, prometiendo que se valorizará un 300% en diez años. ¿Es un trampa o una mina de oro?" },
  { label: "📦 Dropshipping Express", text: "Quiero invertir $400 en publicidad de TikTok Ads para vender productos virales de China usando Shopify. ¿Es verdad que da dinero fácil en mi primer mes?" },
  { label: "🦾 Gimnasio Propio", text: "Quiero pedir un préstamo familiar importante para comprar maquinaria usada de gimnasio y abrir un centro de entrenamiento funcional en el garaje de mi casa. ¿Funcionará?" },
  { label: "📱 Content Creator Viral", text: "Voy a dejar de estudiar mi último año escolar para dedicarme de tiempo completo a subir videos a TikTok y monetizar con marcas. ¿Asegurará eso mi estabilidad financiera?" },
  { label: "🎨 Diseñador de Monogramas", text: "Quiero especializarme en design de branding y firmas premium de lujo para deportistas y marcas exclusivas en internet. ¿Puedo cobrar miles de dólares por esto?" }
];

export default function FutureSelfApp() {
  const [dilemma, setDilemma] = useState('');
  const [screen, setScreen] = useState<'home' | 'loading' | 'results'>('home');
  const [progress, setProgress] = useState(0);
  const [randomIdeas, setRandomIdeas] = useState<{ label: string; text: string }[]>([]);
  const [results, setResults] = useState({ riqueza: '', quiebra: '', dictamen: '', estatus: '' });

  useEffect(() => {
    if (screen === 'home') {
      const shuffled = [...ALL_IDEAS].sort(() => 0.5 - Math.random());
      setRandomIdeas(shuffled.slice(0, 3));
    }
  }, [screen]);

  const handleSimulate = async () => {
    if (!dilemma.trim()) return;
    
    setScreen('loading');
    setProgress(0);

    const interval = setInterval(() => {
      setProgress((prev) => (prev >= 95 ? 95 : prev + 5));
    }, 150);

    try {
      const response = await fetch('/api/simulate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ dilemma })
      });
      
      const data = await response.json();
      console.log("Datos del Oráculo recibidos con éxito:", data);
      
      setResults({
        riqueza: data.riqueza || 'No se pudo calcular el camino de riqueza.',
        quiebra: data.quiebra || 'No se pudo calcular el riesgo de quiebra.',
        dictamen: data.dictamen || 'El oráculo no pudo dictaminar un veredicto.',
        estatus: data.estatus || ''
      });

      clearInterval(interval);
      setProgress(100);
      setTimeout(() => setScreen('results'), 200);

    } catch (error) {
      console.error("Error capturado en la simulación:", error);
      clearInterval(interval);
      setResults({
        riqueza: 'Error de conexión con la red cuántica.',
        quiebra: 'Error al escanear los mercados del futuro.',
        dictamen: 'El enlace con la IA se ha roto. Inténtalo de nuevo.',
        estatus: 'ERROR SYSTEM'
      });
      setScreen('results');
    }
  };

  const handleReset = () => {
    setDilemma('');
    setScreen('home');
    setResults({ riqueza: '', quiebra: '', dictamen: '', estatus: '' });
  };

  if (screen === 'home') {
    return (
      <div className="min-h-screen bg-[#030303] text-gray-100 flex flex-col items-center justify-start py-12 px-6 relative overflow-y-auto font-sans">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#111_1px,transparent_1px),linear-gradient(to_bottom,#111_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_70%,transparent_100%)] opacity-60 pointer-events-none" />
        <div className="absolute top-[-10%] left-[-10%] w-[700px] h-[700px] bg-amber-500/5 rounded-full blur-[150px] pointer-events-none" />
        
        <div className="w-full max-w-4xl z-10 flex flex-col items-center text-center space-y-8 mt-4">
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-amber-500/30 bg-amber-950/20 backdrop-blur-md text-[11px] font-bold tracking-widest text-amber-400 uppercase shadow-[0_0_20px_rgba(245,158,11,0.08)]">
            ⚜️ ORÁCULO FINANCIERO CUÁNTICO IA
          </div>

          <div className="space-y-3">
            <h1 className="text-5xl md:text-7xl font-black tracking-tight text-white filter drop-shadow-[0_2px_15px_rgba(0,0,0,0.9)]">
              FutureSelf <span className="bg-gradient-to-r from-amber-100 via-amber-400 to-yellow-600 bg-clip-text text-transparent">AI</span>
            </h1>
            <p className="text-sm md:text-base text-gray-400 max-w-xl mx-auto font-light tracking-wide leading-relaxed">
              Simula el impacto económico de tus decisiones antes de arriesgar tu capital.
            </p>
          </div>

          <div className="w-full max-w-3xl bg-[#09090b]/90 backdrop-blur-2xl border border-amber-500/20 rounded-xl p-6 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.9)] space-y-5 relative">
            <div className="absolute top-0 left-10 right-10 h-[2px] bg-gradient-to-r from-transparent via-amber-400 to-transparent shadow-[0_0_12px_rgba(245,158,11,0.9)]" />

            <textarea
              value={dilemma}
              onChange={(e) => setDilemma(e.target.value)}
              placeholder="Ej: Tengo $2,000 dólares ahorrados. ¿Me conviene comprarme una Mac Pro para trabajar o usarlos para un viaje de estudios a Canadá?"
              className="w-full h-32 bg-[#030303]/80 text-gray-100 placeholder-gray-700 rounded-lg p-4 border border-amber-500/10 focus:border-amber-400/50 focus:outline-none resize-none text-sm md:text-base font-light shadow-inner transition-all duration-300 leading-relaxed"
            />

            <div className="space-y-2 pt-1">
              <span className="text-[9px] uppercase tracking-widest text-zinc-500 font-bold block">Ideas rápidas de simulación (Aleatorias)</span>
              <div className="flex flex-wrap justify-center gap-2">
                {randomIdeas.map((idea, index) => (
                  <button 
                    key={index}
                    type="button"
                    onClick={() => setDilemma(idea.text)}
                    className="text-xs bg-[#121214] hover:bg-[#1c1c21] text-amber-400/90 hover:text-amber-300 px-4 py-2 rounded-lg border border-white/5 transition-all duration-200 font-medium shadow-md"
                  >
                    {idea.label}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={handleSimulate}
              className="w-full bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-600 hover:from-amber-400 hover:to-yellow-400 text-black font-black py-4 px-6 rounded-lg transition-all duration-300 transform active:scale-[0.99] text-sm md:text-base tracking-widest uppercase border border-amber-400/20 shadow-[0_5px_25px_rgba(245,158,11,0.2)]"
            >
              SIMULAR FUTURO FINANCIERO ⚜️
            </button>
          </div>

          <p className="text-[10px] text-gray-600 tracking-widest uppercase font-semibold pt-2">
            SISTEMA DE ALTA PRECISIÓN BASADO EN PROBABILIDADES CUÁNTICAS
          </p>
        </div>
      </div>
    );
  }

  if (screen === 'loading') {
    return (
      <div className="min-h-screen bg-[#030303] flex flex-col items-center justify-center p-6 font-mono">
        <div className="w-full max-w-md text-center space-y-6">
          <div className="text-4xl text-amber-400 animate-spin inline-block">⏳</div>
          
          <div className="space-y-2">
            <h2 className="text-amber-400 tracking-widest text-xs uppercase font-bold animate-pulse">
              CONECTANDO CON LÍNEAS TEMPORALES
            </h2>
            <div className="w-full bg-zinc-900 h-2 rounded-full overflow-hidden border border-white/5 p-px">
              <div 
                className="bg-gradient-to-r from-amber-400 to-yellow-600 h-full rounded-full transition-all duration-100"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <span className="text-white text-5xl font-black">{progress}%</span>
        </div>
      </div>
    );
  }

  // Lógica interna para mapear y limpiar el nombre y la descripción sin importar el formato de la API
  const rawEstatus = results.estatus || '';
  let animalName = rawEstatus.split(/[ (:-]/)[0].toUpperCase().replace(/[^A-ZÁÉÍÓÚÑ]/gi, '');
  let animalDesc = '';

  if (rawEstatus.includes('(')) {
    animalDesc = rawEstatus.substring(rawEstatus.indexOf('(') + 1, rawEstatus.lastIndexOf(')')).trim();
  } else if (rawEstatus.includes('-')) {
    animalDesc = rawEstatus.substring(rawEstatus.indexOf('-') + 1).trim();
  } else {
    // Si el backend mandó solo el nombre limpio, usamos el diccionario estricto para recuperar su descripción
    const descripcionesfieles: Record<string, string> = {
      TIBURÓN: "Depredador absoluto del mercado, éxito garantizado.",
      LEÓN: "Dominio claro, alta rentabilidad y control absoluto.",
      GUEPARDO: "Velocidad financiera, captura oportunidades antes que nadie.",
      LOBO: "Estrategia sólida, beneficio inteligente y escalable.",
      ZORRO: "Incertidumbre controlada, requiere astucia para no perder.",
      MONO: "Volatilidad constante, decisiones impredecibles pero con potencial.",
      GATO: "Riesgo moderado, dependes de la suerte para caer de pie.",
      PERRO: "Fidelidad a retornos bajos, crecimiento lento y sin ambición.",
      RATA: "Supervivencia extrema, alta probabilidad de pérdidas y deudas.",
      SANGUIJUELA: "Pérdida constante de capital, drenaje financiero severo.",
      CUCARACHA: "Destrucción total del capital, ruina financiera inminente."
    };
    animalDesc = descripcionesfieles[animalName] || '';
  }

  // VISTA DE RESULTADOS REDISEÑADA: Sin exceso de Zoom y optimizada para monofrases limpias
  return (
    <div className="min-h-screen bg-[#020202] text-gray-100 flex flex-col items-center justify-start py-12 px-6 relative overflow-y-auto font-sans">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f0f11_1px,transparent_1px),linear-gradient(to_bottom,#0f0f11_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-30 pointer-events-none" />
      <div className="absolute top-[-20%] left-[50%] -translate-x-1/2 w-[800px] h-[500px] bg-amber-500/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="w-full max-w-4xl z-10 flex flex-col space-y-8 mt-4">
        
        <div className="text-center space-y-3">
          <h1 className="text-4xl md:text-5xl font-black tracking-tight text-white filter drop-shadow-md">
            El Destino de Tu Capital
          </h1>
          <div className="bg-[#09090b]/90 border border-zinc-800/60 p-4 rounded-xl text-sm text-zinc-400 italic font-light max-w-2xl mx-auto backdrop-blur-2xl shadow-xl relative">
            <div className="absolute left-0 top-3 bottom-3 w-[2.5px] bg-gradient-to-b from-amber-400 to-yellow-600 rounded-full" />
            &ldquo;{dilemma}&rdquo;
          </div>
        </div>

        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Riqueza - Tipografía e Intercalado Compactados (Menos zoom) */}
            <div className="bg-gradient-to-b from-[#0b130e] to-[#040705] border border-green-500/30 rounded-xl p-5 space-y-3 shadow-[0_20px_50px_rgba(0,0,0,0.85)] relative overflow-hidden min-h-[140px] flex flex-col justify-center">
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-green-500/50 to-transparent" />
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-400 shadow-[0_0_8px_rgba(74,222,128,0.7)] animate-pulse" />
                <span className="text-[10px] font-black text-green-400 uppercase tracking-[0.2em] block">📈 Línea de Abundancia</span>
              </div>
              <p className="text-base md:text-lg text-zinc-200 font-medium tracking-wide leading-relaxed">
                {results.riqueza}
              </p>
            </div>

            {/* Quiebra - Tipografía e Intercalado Compactados (Menos zoom) */}
            <div className="bg-gradient-to-b from-[#140b0b] to-[#080404] border border-red-500/30 rounded-xl p-5 space-y-3 shadow-[0_20px_50px_rgba(0,0,0,0.85)] relative overflow-hidden min-h-[140px] flex flex-col justify-center">
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-red-500/50 to-transparent" />
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-red-400 shadow-[0_0_8px_rgba(248,113,113,0.7)] animate-pulse" />
                <span className="text-[10px] font-black text-red-400 uppercase tracking-[0.2em] block">📉 Zona de Liquidación</span>
              </div>
              <p className="text-base md:text-lg text-zinc-200 font-medium tracking-wide leading-relaxed">
                {results.quiebra}
              </p>
            </div>
          </div>

          {/* Dictamen del Oráculo Compacto */}
          <div className="bg-gradient-to-b from-[#0d0d11] to-[#050507] border border-amber-500/40 rounded-xl p-6 relative overflow-hidden shadow-[0_25px_50px_-15px_rgba(0,0,0,0.95)] min-h-[110px] flex flex-col justify-center">
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-amber-400 to-transparent shadow-[0_0_15px_rgba(245,158,11,0.6)]" />
            <div className="flex items-center gap-2 mb-2">
              <span className="text-sm">⚖️</span>
              <span className="text-[10px] font-black text-amber-400 uppercase tracking-[0.25em] block">SENTENCIA DEL ORÁCULO CUÁNTICO</span>
            </div>
            <p className="text-xl md:text-2xl text-white font-black tracking-wide leading-snug">
              {results.dictamen}
            </p>
          </div>

          {/* Jerarquía Animal Asignada - Rediseño Completamente Centrado y Separado Sin Paréntesis */}
          {results.estatus && (
            <div className="w-full bg-gradient-to-b from-[#060f1e] to-[#02050a] border border-blue-500/30 rounded-xl p-6 text-center flex flex-col items-center justify-center space-y-2 shadow-[0_0_30px_rgba(59,130,246,0.15)] relative overflow-hidden">
              <div className="absolute top-0 left-1/4 right-1/4 h-[1px] bg-gradient-to-r from-transparent via-blue-400/50 to-transparent" />
              <span className="text-[9px] font-black tracking-[0.35em] text-blue-400/70 uppercase block">
                JERARQUÍA ANIMAL ASIGNADA
              </span>
              
              {/* Nombre del animal centrado y limpio */}
              <h2 className="text-3xl md:text-5xl font-black text-blue-200 tracking-[0.15em] uppercase select-none">
                {animalName || 'SISTEMA'}
              </h2>
              
              {/* Descripción limpia en tamaño más pequeño, centrada y sin () */}
              {animalDesc && (
                <p className="text-xs md:text-sm text-blue-300/80 font-medium tracking-wide max-w-2xl pt-1">
                  {animalDesc}
                </p>
              )}
            </div>
          )}
        </div>

        {/* Botón de Regreso */}
        <button
          onClick={handleReset}
          className="w-full bg-[#09090b] hover:bg-[#121215] text-zinc-500 hover:text-amber-400 font-bold py-4 rounded-xl border border-zinc-800/80 transition-all duration-300 text-[11px] tracking-[0.2em] uppercase shadow-md"
        >
          ← RETORNAR AL PRESENTE / BORRAR LÍNEA TEMPORAL
        </button>

      </div>
    </div>
  );
}