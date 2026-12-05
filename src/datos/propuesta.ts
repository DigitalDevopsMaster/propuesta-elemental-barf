/* ============================================================
   PROPUESTA COMERCIAL · planes y precios en pesos, más IVA.
   ============================================================ */
export const FIRMA = { nombre: "Isaac Sauri", empresa: "Digital DevOps", contacto: null as string | null };
export const FECHA = "diciembre de 2026";
export const VIGENCIA = "30 días";

export type IdPlan = "1" | "2" | "3";
export const PLANES: Record<IdPlan, { nombre: string; corto: string; resumen: string; implementacion: number; mensual: number; notaMensual?: string }> = {
  "1": { nombre: "Plan 1 · Ajustes", corto: "Ajustes", resumen: "Corregir lo urgente del sitio actual y abrir páginas que Google pueda posicionar.", implementacion: 5500, mensual: 450 },
  "2": { nombre: "Plan 2 · Tienda", corto: "Tienda", resumen: "Todo el Plan 1, más carrito por kilo, zonas de entrega y pedidos que llegan completos a WhatsApp y a un panel.", implementacion: 13000, mensual: 800, notaMensual: "+ comisión de pago con tarjeta al costo" },
  "3": { nombre: "Plan 3 · Suscripción", corto: "Suscripción", resumen: "Todo el Plan 2, más entregas recurrentes calculadas por porción, cuenta del cliente y recordatorios antes de que se acabe.", implementacion: 21000, mensual: 1300, notaMensual: "+ mensajes de WhatsApp al costo" },
};

export const FUNCIONES: [string, 1 | 2 | 3][] = [
  ["Avisos legales completos (responsable, correo, ciudad) y aviso de privacidad conforme a la ley", 1],
  ["Imagen para compartir: los enlaces en WhatsApp y Facebook salen con foto", 1],
  ["Página por proteína, página de gatos y preguntas frecuentes sobre BARF", 1],
  ["Una sola guía de porciones: las cifras del sitio dejan de contradecirse", 1],
  ["Fotos del menú en alta resolución y sin marcas de agua", 1],
  ["Enlaces a Facebook, Instagram, Google y correo", 1],
  ["Medición de clics a WhatsApp y llamadas", 1],
  ["Carrito por kilo con las cinco proteínas y BARF gato", 2],
  ["La calculadora de porción llena el carrito con los kilos para 1, 2 o 4 semanas", 2],
  ["Zonas y costo de entrega por colonia, con horario a elegir", 2],
  ["El pedido llega completo a WhatsApp (sin ir y venir de mensajes)", 2],
  ["Panel de pedidos del día y ruta de entrega", 2],
  ["Pago con tarjeta o transferencia (opcional)", 2],
  ["Suscripción: entrega cada 1, 2 o 4 semanas según lo que come cada mascota", 3],
  ["Cuenta del cliente: sus mascotas, pedidos, pausar o cambiar fecha", 3],
  ["Aviso por WhatsApp 3 días antes de que se acabe el alimento", 3],
  ["Cobro automático de la suscripción", 3],
  ["Reporte mensual de recompra y clientes que dejaron de pedir", 3],
];

export const REDES: { nombre: string; publicaciones: number; cortos: number; largos: number | null; comentarios: string; mensajes: string; reporte: string; mensual: number }[] = [
  { nombre: "Esencial", publicaciones: 8, cortos: 4, largos: null, comentarios: "Lunes a viernes, una revisión al día", mensajes: "Se canalizan al WhatsApp del negocio", reporte: "Básico", mensual: 3500 },
  { nombre: "Activo", publicaciones: 12, cortos: 8, largos: 1, comentarios: "Lunes a sábado, dos revisiones al día", mensajes: "Respuestas aprobadas a preguntas frecuentes; pedidos al WhatsApp", reporte: "Con métricas", mensual: 5800 },
  { nombre: "Crecimiento", publicaciones: 16, cortos: 12, largos: 2, comentarios: "Lunes a sábado, dos revisiones al día", mensajes: "Respuesta en máximo 2 horas en horario de tienda; pedidos al WhatsApp", reporte: "Con métricas, pedidos atribuidos y recomendaciones", mensual: 8900 },
];

export const VIDEOS: { titulo: string; formato: string; idea: string; archivo: string; horizontal?: string }[] = [
  { titulo: "¿Qué es BARF?", formato: "Video largo · 34 s · también en 16:9", idea: "Una presentadora con IA explica en menos de un minuto qué es la dieta BARF y cómo se pide. Para quien todavía no la conoce.", archivo: "01-que-es-barf", horizontal: "01-que-es-barf-16x9" },
  { titulo: "Cinco proteínas", formato: "Corto · 19 s", idea: "El menú completo en veinte segundos, con precio desde. Se repite cada vez que entra una proteína o cambia un precio.", archivo: "02-cinco-proteinas" },
  { titulo: "¿Cuánto le doy?", formato: "Serie de cortos · 22 s", idea: "La calculadora del sitio, animada: un caso por semana (cachorro, adulto, senior, gato) que lleva a calcular la porción propia.", archivo: "03-cuanto-le-doy" },
  { titulo: "Del congelador al plato", formato: "Corto · 14 s", idea: "Cómo se guarda, se descongela y se sirve, con ilustraciones en el estilo del logotipo. Resuelve la duda más común antes del primer pedido.", archivo: "04-congelador-al-plato" },
];

export const EXTRAS_REDES = [
  "Video corto adicional: $400 + IVA",
  "Video largo adicional: $1,200 + IVA",
  "Sesión de fotos de producto en la tienda: $2,500 + IVA",
];

export const mxn = (n: number) => "$" + n.toLocaleString("es-MX");
