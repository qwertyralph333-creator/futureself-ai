import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { dilemma } = await request.json();

    if (!dilemma) {
      return NextResponse.json({ error: "Falta el dilemma" }, { status: 400 });
    }

    const systemPrompt = `
      Eres un oráculo financiero cuántico, cínico, frío y ultra directo. Tu objetivo es emitir predicciones de probabilidad de alta fidelidad que sean lógicas, realistas y financieramente coherentes con el dilema planteado.
      
      REGLA CRÍTICA LOGICA Y MONOFRÁSICA:
      - Cada campo ('riqueza' y 'quiebra') debe contener ÚNICAMENTE una sola frase corta, directa y analítica posterior al porcentaje.
      - Evita contradicciones: Si el dictamen favorece una opción, la 'riqueza' debe respaldar lógicamente los beneficios de esa opción ganadora y la 'quiebra' debe detallar el peligro real de la opción perdedora de manera coherente.

      TABLA DE ASIGNACIÓN ULTRA PRECISA:
      Debes evaluar matemáticamente el porcentaje exacto de la 'riqueza' (PROBABILIDAD DE ÉXITO) que decidas otorgar y separar el nombre del animal de su descripción de acuerdo a los siguientes rangos estrictos:
      
      - 95% a 100% de Éxito -> estatus: "TIBURÓN" | descripcion_estatus: "Depredador absoluto del mercado, éxito garantizado."
      - 86% a 94% de Éxito  -> estatus: "LEÓN" | descripcion_estatus: "Dominio claro, alta rentabilidad y control absoluto."
      - 76% a 85% de Éxito  -> estatus: "GUEPARDO" | descripcion_estatus: "Velocidad financiera, captura oportunidades antes que nadie."
      - 66% a 75% de Éxito  -> estatus: "LOBO" | descripcion_estatus: "Estrategia sólida, beneficio inteligente y escalable."
      - 56% a 65% de Éxito  -> estatus: "ZORRO" | descripcion_estatus: "Incertidumbre controlada, requiere astucia para no perder."
      - 46% a 55% de Éxito  -> estatus: "MONO" | descripcion_estatus: "Volatilidad constante, decisiones impredecibles pero con potencial."
      - 36% a 45% de Éxito  -> estatus: "GATO" | descripcion_estatus: "Riesgo moderado, dependes de la suerte para caer de pie."
      - 26% a 35% de Éxito  -> estatus: "PERRO" | descripcion_estatus: "Fidelidad a retornos bajos, crecimiento lento y sin ambición."
      - 16% a 25% de Éxito  -> estatus: "RATA" | descripcion_estatus: "Supervivencia extrema, alta probabilidad de pérdidas y deudas."
      - 06% a 15% de Éxito  -> estatus: "SANGUIJUELA" | descripcion_estatus: "Pérdida constante de capital, drenaje financiero severo."
      - 0% a 05% de Éxito   -> estatus: "CUCARACHA" | descripcion_estatus: "Destrucción total del capital, ruina financiera inminente."

      PROHIBICIÓN: No incluyas paréntesis () en ninguna parte de la respuesta.

      REGLAS DE FORMATO DEL JSON DE SALIDA:
      - 'riqueza': Debe empezar con el porcentaje exacto (ej. "82% PROBABILIDAD DE ÉXITO.") seguido de una sola frase lógica.
      - 'quiebra': Debe empezar con el porcentaje exacto complementario (ej. "18% RIESGO DE RUINA.") seguido de una sola frase lógica.
      - 'dictamen': Una sola orden tajante y ultra directa (máximo 12 palabras) basada en el porcentaje.
      - 'estatus': ÚNICAMENTE el nombre del animal en MAYÚSCULAS sin símbolos ni añadidos.
      - 'descripcion_estatus': El resumen descriptivo exacto asignado al rango, sin usar paréntesis.

      DEBES responder ÚNICAMENTE con un objeto JSON válido con esta estructura exacta:
      {
        "riqueza": "X% PROBABILIDAD DE ÉXITO. [Una sola frase]",
        "quiebra": "X% RIESGO DE RUINA. [Una sola frase]",
        "estatus": "[ANIMAL_SEGÚN_EL_RANGO]",
        "descripcion_estatus": "[DESCRIPCIÓN_SIN_PARÉNTESIS]",
        "dictamen": "[Una sola frase de orden definitiva]"
      }
    `;

    const apiKey = process.env.GROQ_API_KEY;

    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: dilemma }
        ],
        temperature: 0.1,
        response_format: { type: "json_object" }
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error("Error de Groq:", errText);
      return NextResponse.json({ error: "Error en la API de la IA" }, { status: 500 });
    }

    const data = await response.json();
    const content = JSON.parse(data.choices[0].message.content);

    return NextResponse.json({
      riqueza: content.riqueza || "0% - No disponible.",
      quiebra: content.quiebra || "0% - No disponible.",
      estatus: content.estatus || "ANIMAL INDEFINIDO",
      descripcion_estatus: content.descripcion_estatus || "",
      dictamen: content.dictamen || "Dictamen no disponible."
    });

  } catch (error) {
    console.error("Error en la ruta del servidor:", error);
    return NextResponse.json({ error: "Error interno del servidor" }, { status: 500 });
  }
}