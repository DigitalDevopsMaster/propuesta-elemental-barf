/* ============================================================
   DATOS DE ELEMENTAL BARF · tomados de elementalbarf.com (5 dic 2026).
   null = no aparece en el sitio; hay que pedirlo al negocio.
   ============================================================ */
export const NEGOCIO = {
  nombre: "Elemental BARF",
  lema: "Alimentación real para una vida extraordinaria.",
  compromiso: "Fuertes, sanos y felices.",
  direccion: "C. 26 #254-A, Vista Alegre, 97130 Mérida, Yuc.",
  telefono: "999 230 4253",
  whatsapp: "529992304253",
  horario: "Lunes a sábado, 8:00 a 19:00",
  resenas: { calificacion: 4.9, total: 35 },
  correo: null as string | null,
  instagram: null as string | null,
  facebook: "https://www.facebook.com/elementalBARF",
  zonas: null as string | null,
  pagos: null as string | null,
  pedidoMinimo: null as string | null,
};

export type Proteina = { id: string; nombre: string; precio: number; texto: string };
export const PROTEINAS: Proteina[] = [
  { id: "pollo", nombre: "Pollo", precio: 60, texto: "Fácil de digerir y muy palatable. Para el día a día de perros de todas las edades." },
  { id: "res", nombre: "Res", precio: 70, texto: "Rica en hierro y proteína de alta calidad." },
  { id: "caballo", nombre: "Caballo", precio: 70, texto: "Proteína baja en grasa, una opción para perros sensibles." },
  { id: "cerdo", nombre: "Cerdo", precio: 70, texto: "Aporta vitaminas del complejo B y minerales." },
  { id: "pescado", nombre: "Pescado", precio: 70, texto: "Fuente natural de omega 3." },
];

/** % del peso corporal al día (tabla del sitio actual). */
export const PORCENTAJES = {
  cachorro: [["2 a 4 meses", 10], ["4 a 6 meses", 8], ["6 a 8 meses", 6], ["8 a 10 meses", 4], ["10 a 12 meses", 3]] as [string, number][],
  adulto: { alta: 3, media: 2.5, baja: 2 },
  senior: 3,
  gato: 5,
};

export const RESENAS = [
  { texto: "La calidad del alimento es excelente y mantiene a la perrita bien nutrida, en un peso saludable y a ella le fascina.", autor: "Ursula S." },
  { texto: "Me encantó ver cómo mi perra ganaba músculo y mejoraba en todo, su pelo hermoso y brillante.", autor: "Ana María D." },
  { texto: "Son muy cumplidos y de muy buena calidad. Mis perros lo agradecen y aman su alimento.", autor: "Laura V." },
];

export const wa = (texto: string) => `https://wa.me/${NEGOCIO.whatsapp}?text=${encodeURIComponent(texto)}`;
