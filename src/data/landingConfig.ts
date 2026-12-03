export interface DemoQuestion {
  id: string;
  subtema: string;
  enunciado: string;
  hasDiagramNote: boolean;
  opciones: string[];
  correctIndex: number;
  explicacion: string;
}

export interface ModuleProgressDemo {
  label: string;
  shortLabel: string;
  progreso: number;
  precision: number;
}

export interface AdmittedStudent {
  rank: number;
  fullName: string;
}

export interface CpiResultImage {
  id: string;
  url: string;
  verifiedStudentName: string | null;
  alt: string;
}

export interface FaqItem {
  id: string;
  pregunta: string;
  respuesta: string;
}

export const DEMO_HIERARCHY = {
  modulo: "Módulo de Anatomía 01 (Demostración)",
  tema: "Tema seleccionado (Demostración)",
  subtemas: [
    { id: "sub-a", nombre: "Subtema A · Osteología y reparos" },
    { id: "sub-b", nombre: "Subtema B · Vascularización regional" },
    { id: "sub-c", nombre: "Subtema C · Trayectos nerviosos" },
  ],
};

export const DEMO_QUESTIONS: DemoQuestion[] = [
  {
    id: "q-1",
    subtema: "Subtema A · Osteología y reparos",
    enunciado:
      "Pregunta demostrativa: ¿Qué accidente anatómico del húmero aloja directamente al nervio radial en su trayecto por la cara posterior de la diáfisis?",
    hasDiagramNote: true,
    opciones: [
      "Surco del nervio radial (canal de torsión)",
      "Surco del nervio ulnar (epitrocleo-olecraniano)",
      "Surco intertubercular (corredera bicipital)",
      "Cuello anatómico del húmero",
    ],
    correctIndex: 0,
    explicacion:
      "Corrección demostrativa: El nervio radial desciende por la cara posterior de la diáfisis humeral a través del surco del nervio radial, acompañado por la arteria braquial profunda.",
  },
  {
    id: "q-2",
    subtema: "Subtema B · Vascularización regional",
    enunciado:
      "Pregunta demostrativa: ¿Qué arteria atraviesa el hiato aductor (anillo del tercer aductor) para continuar su trayecto hacia la fosa poplítea?",
    hasDiagramNote: false,
    opciones: [
      "Arteria femoral profunda",
      "Arteria femoral",
      "Arteria obturatriz",
      "Arteria ilíaca externa",
    ],
    correctIndex: 1,
    explicacion:
      "Corrección demostrativa: Al atravesar el hiato del músculo aductor mayor, la arteria femoral cambia de denominación y pasa a llamarse arteria poplítea.",
  },
  {
    id: "q-3",
    subtema: "Subtema C · Trayectos nerviosos",
    enunciado:
      "Pregunta demostrativa: ¿Cuál de los siguientes pares craneales abandona la cavidad craneal atravesando el foramen estilomastoideo?",
    hasDiagramNote: true,
    opciones: [
      "Nervio trigémino (V par)",
      "Nervio glosofaríngeo (IX par)",
      "Nervio facial (VII par)",
      "Nervio accesorio (XI par)",
    ],
    correctIndex: 2,
    explicacion:
      "Corrección demostrativa: El nervio facial (VII par) emerge del hueso temporal a través del foramen estilomastoideo antes de ingresar a la glándula parótida.",
  },
];

export const DEMO_DASHBOARD_MODULES: ModuleProgressDemo[] = [
  { label: "Módulo de Anatomía 01", shortLabel: "Mód. 01", progreso: 85, precision: 78 },
  { label: "Módulo de Anatomía 02", shortLabel: "Mód. 02", progreso: 64, precision: 72 },
  { label: "Módulo de Anatomía 03", shortLabel: "Mód. 03", progreso: 48, precision: 69 },
  { label: "Módulo de Anatomía 04", shortLabel: "Mód. 04", progreso: 30, precision: 74 },
  { label: "Módulo de Anatomía 05", shortLabel: "Mód. 05", progreso: 0, precision: 0 },
];

export const SIMULADO_ANATOPLUS_3 = {
  nombre: "Simulado AnatoPlus 3",
  preguntas: 30,
  duracionMinutos: 90,
  intentosPredeterminados: 1,
  caracteristicas: [
    "Modo examen cronometrado de 90 minutos con entrega automática al finalizar el tiempo.",
    "Un intento oficial de forma predeterminada (con opción administrativa de habilitar intentos adicionales).",
    "Guardado automático de respuestas y continuidad del intento si se cierra la página accidentalmente.",
    "Modo de práctica sin límite de tiempo, con corrección inmediata y explicaciones.",
    "Documento PDF comentado para revisar los fundamentos de cada pregunta.",
  ],
};

export const CPI_2026_ADMITTED_STUDENTS: AdmittedStudent[] = [
  { rank: 1, fullName: "Mariana Luján Moreno Ramírez" },
  { rank: 6, fullName: "Fernanda Aylén Ayala Ruiz Diaz" },
  { rank: 11, fullName: "Anahí María Antonella Aguilar Vera" },
  { rank: 13, fullName: "Gian Alexandre Jara Vázquez" },
  { rank: 16, fullName: "Victoria Duarte González" },
  { rank: 23, fullName: "Juan Fernando Cáceres Salvioni Céspedes" },
  { rank: 27, fullName: "Saul Benjamín Meza Zenteno" },
  { rank: 30, fullName: "Renán Gabriel Kelm Pellenz" },
];

const CPI_RESULTS_STORAGE_URL =
  "https://opszqrjbygrdmiwgbdyj.supabase.co/storage/v1/object/public/Ingrresantes";

export const CPI_2026_RESULT_IMAGES: CpiResultImage[] = [
  {
    id: "cpi-2026-1",
    url: `${CPI_RESULTS_STORAGE_URL}/1.webp`,
    verifiedStudentName: "Mariana Luján Moreno Ramírez",
    alt: "Mariana Luján Moreno Ramírez, primer puesto del CPI 2026",
  },
  ...["2", "4", "5", "6", "7", "8", "9"].map((fileNumber) => ({
    id: `cpi-2026-${fileNumber}`,
    url: `${CPI_RESULTS_STORAGE_URL}/${fileNumber}.webp`,
    verifiedStudentName: null,
    alt: "Estudiante de AnatoPlus admitido en Medicina en el CPI 2026",
  })),
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "faq-1",
    pregunta: "¿Qué datos solicita el registro para crear mi cuenta?",
    respuesta:
      "Al registrarte en la aplicación completás tu nombre completo, fecha de nacimiento, universidad o facultad, correo electrónico y contraseña, con confirmación de correo cuando está habilitada.",
  },
  {
    id: "faq-2",
    pregunta: "¿Cómo se activan los planes de suscripción?",
    respuesta:
      "Los planes se gestionan en guaraníes dentro de la aplicación. Seleccionás el plan disponible, realizás una transferencia bancaria local o pago vía PIX según corresponda, adjuntás el comprobante en imagen o PDF y enviás la solicitud para su verificación y activación administrativa.",
  },
  {
    id: "faq-3",
    pregunta: "¿Qué ocurre si se cierra la página mientras rindo un simulado?",
    respuesta:
      "Los simulados cuentan con guardado automático de respuestas. Si cerrás la pestaña o perdés conexión accidentalmente, podés retomar tu intento en curso sin perder lo respondido, y al finalizar el tiempo se realiza la entrega automática.",
  },
  {
    id: "faq-4",
    pregunta: "¿Ya están disponibles Física, Química y Matemática?",
    respuesta:
      "Actualmente la oferta académica comprobada y activa en AnatoPlus es Anatomía. Física, Química y Matemática se encuentran en preparación como futuras áreas de expansión y todavía no están habilitadas para cursar.",
  },
  {
    id: "faq-5",
    pregunta: "¿Puedo iniciar sesión en varios dispositivos al mismo tiempo?",
    respuesta:
      "Por seguridad de la cuenta, la plataforma mantiene el control de una sesión activa por estudiante. Si necesitás cambiar de equipo o navegador, podés recuperar la sesión en el dispositivo actual.",
  },
];
