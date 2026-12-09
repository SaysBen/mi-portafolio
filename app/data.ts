// Todo el contenido del sitio vive aquí. Solo hechos verificables
// (tesis, artículo, CV): si algo no está confirmado, no se escribe.

export const SITE_URL = "https://adonay-dev.vercel.app";

export const profile = {
  name: "Adonay Benjamín Culebro García",
  role: "Ingeniero Físico",
  location: "San Luis Potosí / Monterrey, México",
  email: "adonay_benjamin@hotmail.com",
  github: "https://github.com/SaysBen",
  linkedin: "https://linkedin.com/in/adonay-benjamin-culebro-garcia-6204ba358/",
  resumeUrl: "/CV_Adonay_Culebro.pdf",
  resumeUrlEn: "/CV_Adonay_Culebro_EN.pdf",
  photo: "/perf.jpg",
};

export const heroFacts = [
  { k: "Formación", v: "Ingeniero Físico, UASLP" },
  { k: "Supercómputo", v: "Más de 2 años en el LNS" },
  { k: "Publicación", v: "2D Materials, 2026" },
];

/* ---------- 01 Perfil: capacidades con evidencia ---------- */
export const capabilities = [
  {
    n: "A",
    title: "Ciencia y análisis de datos",
    desc: "Llevo datos crudos a algo que se puede leer y defender: extracción, limpieza, análisis y visualización. En investigación eso significó convertir salidas de simulación dispersas en datasets ordenados y en las figuras de un artículo.",
    proof: "Pipeline de bandas a pandas y SQLite → figuras del artículo",
    tools: ["Python", "Pandas", "NumPy", "SciPy", "SQL", "Power BI", "Matplotlib", "Jupyter"],
  },
  {
    n: "B",
    title: "IA y machine learning",
    desc: "Me interesa que un modelo funcione fuera del notebook: evaluarlo con datos que no vio, compararlo contra una línea base y saber cuándo un método barato basta. Calibré un modelo físico de bajo costo contra uno de referencia mucho más caro con la misma lógica.",
    proof: "Validación independiente de una red neuronal multisalida (R² > 0.97)",
    tools: ["TensorFlow", "Regresión ridge", "Train / test", "Validación de modelos", "IA generativa para desarrollo"],
  },
  {
    n: "C",
    title: "Programación y automatización",
    desc: "Escribo el código que hace repetible el trabajo: scripts que lanzan, monitorean y procesan cálculos en serie en un clúster, y aplicaciones web cuando el resultado tiene que llegar a otras personas.",
    proof: "Flujos con Bash y Slurm/PBS en la supercomputadora del LNS",
    tools: ["Python", "Bash", "SQL", "C / C++", "C#", "TypeScript", "React / Next.js", "Git", "Linux"],
  },
  {
    n: "D",
    title: "Física computacional y HPC",
    desc: "La base de todo lo anterior. Sé de dónde salen los números de una simulación basada en cálculos de primeros principios, qué aproximaciones los afectan y cuánto cuesta cada nivel de precisión en horas de cómputo.",
    proof: "Tesis y artículo sobre Sb₂Te₃ con DFT, G₀W₀, BSE y TDDFT",
    tools: ["HPC · MPI / OpenMP", "Slurm / PBS", "Quantum ESPRESSO", "Yambo", "ASE", "DFT · GW · BSE · TDDFT", "SOLCORE", "AESTIMO"],
  },
];

/* ---------- 02 Experiencia ---------- */
export const experience = [
  {
    org: "Laboratorio Nacional de Supercómputo del Sureste de México (LNS)",
    context:
      "Laboratorio Nacional SECIHTI con sede en la BUAP, Puebla. Opera la supercomputadora Cuetlaxcoapan; trabajé en ella de forma remota, por SSH.",
    role: "Asistente de investigación · cómputo de alto rendimiento",
    funding: "Programa SNI · SECIHTI",
    period: "ene 2024 – sep 2026",
    items: [
      "Diseñé y ejecuté el flujo de cálculo completo para la monocapa de Sb₂Te₃: relajación DFT, híbridos B3LYP y Gau-PBE, G₀W₀, BSE y TDDFT-LRC, en seis niveles de deformación y dos polarizaciones.",
      "Automaticé el envío y seguimiento de trabajos con scripts en Bash y archivos de Slurm/PBS, con ejecución paralela MPI y OpenMP.",
      "Escribí el posprocesamiento en Python (pandas, NumPy, SciPy, Matplotlib) para pasar de salidas crudas a datasets y figuras comparables entre métodos.",
      "Resultado: un artículo en 2D Materials, mi tesis de licenciatura y un repositorio público con inputs y scripts.",
    ],
    tags: ["HPC", "Bash", "Slurm / PBS", "MPI", "Python", "Quantum ESPRESSO", "Yambo"],
  },
  {
    org: "Laboratorio de Elipsometría · Universidad Autónoma de San Luis Potosí",
    context:
      "La elipsometría mide cómo cambia la polarización de la luz al reflejarse en una muestra; de esa medición se obtienen sus constantes ópticas.",
    role: "Asistente de investigación · caracterización óptica",
    funding: "Programa SNI · SECIHTI",
    period: "ago 2024 – ago 2026",
    items: [
      "Mantuve y mejoré el sistema de elipsometría para obtener mediciones experimentales más confiables.",
      "Analicé propiedades ópticas de películas delgadas: índice de refracción, permitividad dieléctrica y brecha de energía.",
      "Usé el espectro del silicio como referencia para validar el sistema y apoyé la caracterización de materiales para otros proyectos del laboratorio.",
    ],
    tags: ["Óptica experimental", "Análisis de datos", "Validación"],
  },
];

export const education = {
  school: "Universidad Autónoma de San Luis Potosí · Facultad de Ciencias",
  degree: "Ingeniería Física · titulado por tesis",
  period: "2021 – 2026",
  desc: "Enfoque en física computacional, ciencia de datos y cómputo de alto rendimiento.",
};

export const languages = [
  { name: "Español", level: "Nativo" },
  { name: "Inglés", level: "TOEFL ITP 470" },
  { name: "Alemán", level: "A1" },
];

/* ---------- 03 Tesis ---------- */
export const thesis = {
  title: "Estudio computacional de las propiedades ópticas de 2D-Sb₂Te₃ mediante TDDFT",
  degree: "Tesis de licenciatura en Ingeniería Física",
  institution: "Facultad de Ciencias, Universidad Autónoma de San Luis Potosí",
  date: "Octubre 2026",
  advisors: ["Dr. Oscar Ruiz Cigarrillo", "Dr. Raúl Eduardo Balderas Navarro"],
  pdf: "/Tesis_Adonay_Culebro_Sb2Te3.pdf",
  pdfInfo: "PDF · 59 páginas · 11 MB",
  repo: "https://github.com/SaysBen/Sb2Te3-TDDFT-2DM",
  oneLiner:
    "Calculé qué le pasa a la respuesta óptica de una monocapa de Sb₂Te₃ cuando se estira en una sola dirección, y mostré que un método de bajo costo, bien calibrado, describe esos cambios casi tan bien como uno mucho más caro.",
  layers: [
    {
      label: "La pregunta",
      text: "¿Cómo cambian la brecha de energía y la absorción de luz de la monocapa al aplicarle una tensión uniaxial de 0 a 5 %? ¿Y se puede describir con TDDFT, que es barato, en lugar de con BSE, que es caro?",
    },
    {
      label: "Por qué importa",
      text: "Un material cuya respuesta a la luz se ajusta estirándolo sirve para optoelectrónica flexible y sensores de polarización. El cuello de botella es computacional: BSE da espectros muy precisos, pero repetirlo para cada deformación no es viable.",
    },
    {
      label: "Cómo lo resolví",
      text: "Usé BSE una sola vez, en la estructura sin deformar, como referencia. Contra ella calibré el parámetro del núcleo LRC de TDDFT y luego apliqué ese modelo barato a todo el barrido de deformaciones, en las dos direcciones de polarización.",
    },
  ],
  gaps: [
    { method: "PBE", value: 0.662 },
    { method: "B3LYP", value: 1.296 },
    { method: "Gau-PBE", value: 1.36 },
    { method: "G₀W₀", value: 1.314, ref: true },
  ],
  results: [
    { value: "1.33 → 0.91 eV", label: "La brecha baja casi en línea recta entre 0 % y 5 % de deformación (promedio B3LYP y Gau-PBE)." },
    { value: "α = −0.4", label: "Con este parámetro, TDDFT-LRC reproduce el umbral, la posición y la forma del espectro excitónico de BSE." },
    { value: "~10⁶ cm⁻¹", label: "Orden del coeficiente de absorción; el borde se corre al rojo y la respuesta se vuelve distinta en x y en y." },
  ],
  decisions: [
    {
      title: "Calibrar lo barato contra lo caro",
      text: "Probé valores de α entre −0.7 y −0.1 y me quedé con el que mejor reproducía la referencia BSE. Después lo mantuve fijo para que las diferencias entre deformaciones vinieran del material y no del ajuste.",
    },
    {
      title: "Dejar fuera el SOC, con argumentos",
      text: "El acoplamiento espín-órbita reduce la brecha pero no separa el espín, porque la monocapa conserva la simetría de inversión. Incluirlo en todos los espectros multiplicaba el costo sin cambiar la conclusión, así que lo usé en las bandas y no en la serie óptica, y lo documenté como límite del trabajo.",
    },
    {
      title: "Cada método con su propia convergencia",
      text: "PBE, los híbridos y la preparación de G₀W₀ usan mallas de puntos k y energías de corte distintas. Las mantuve separadas en lugar de forzar una sola configuración para todo.",
    },
  ],
  transferable: [
    "Automatizar barridos de cálculos y llevar control de cada corrida",
    "Validar un modelo barato contra una referencia costosa",
    "Comparar métodos con métricas claras y reportar sus límites",
    "Dejar inputs, scripts y figuras reproducibles en un repositorio",
  ],
  params: [
    ["Estructura inicial", "C2DB · red hexagonal, a ≈ 4.31 Å · vacío ≈ 15 Å"],
    ["Pseudopotenciales", "ONCV SG15 (escalar y totalmente relativistas)"],
    ["DFT-PBE", "50 Ry · malla 21 × 21 × 1 · convergencia 10⁻⁷ Ry"],
    ["Híbridos", "B3LYP y Gau-PBE · 70 Ry · malla 13 × 13 × 1"],
    ["G₀W₀", "Polo de plasmón · truncamiento de Coulomb en lámina (slab z)"],
    ["BSE", "Algoritmo de Haydock sobre energías G₀W₀"],
    ["TDDFT-LRC", "α = −0.4 · polarizaciones E ∥ x y E ∥ y"],
    ["Deformación", "Uniaxial en x, de 0 % a 5 % en pasos de 1 %"],
  ],
  figure: "/projects/tesis-flujo.png",
};

/* ---------- 04 Publicación ---------- */
export const publication = {
  title:
    "Linear optical response of monolayer Sb₂Te₃ under uniaxial strain assessed by time-dependent density functional theory",
  journal: "2D Materials",
  publisher: "IOP Publishing",
  citation: "Vol. 13, núm. 1, 015003 (2026)",
  online: "Publicado en línea el 6 de noviembre de 2025",
  published: "2025-11-06",
  doi: "10.1088/2053-1583/ae1848",
  authors: [
    "O. Ruiz-Cigarrillo",
    "R. E. Balderas-Navarro",
    "B. A. Culebro-García",
    "D. A. Zarazúa-Martínez",
    "U. Zavala-Morán",
    "O. Del Pozo-Zamudio",
    "G. Flores-Rangel",
    "B. Mizaikoff",
  ],
  self: "B. A. Culebro-García",
  roles: ["Metodología", "Visualización"],
  plain:
    "El artículo presenta el estudio completo de la monocapa bajo deformación: brechas con varios niveles de teoría, la calibración de TDDFT-LRC contra BSE y la anisotropía óptica que aparece al estirarla.",
  contribution:
    "Soy el tercero de ocho autores. Según la declaración CRediT del artículo, mis roles fueron metodología y visualización: el flujo de cálculo y la presentación de los resultados. Mi tesis retoma el mismo estudio y lo desarrolla con más detalle.",
};

/* ---------- 05 Proyectos ---------- */
export type Project = {
  title: string;
  kind: string;
  desc: string;
  tags: string[];
  link: string;
  image: { src: string; width: number; height: number };
};

export const researchProjects: Project[] = [
  {
    title: "Sb₂Te₃: respuesta óptica por TDDFT",
    kind: "Repositorio del artículo y la tesis",
    desc: "Inputs de Quantum ESPRESSO y Yambo, scripts de procesamiento y figuras detrás del artículo en 2D Materials. Cualquiera puede revisar o repetir los cálculos.",
    tags: ["DFT", "TDDFT", "Quantum ESPRESSO", "Yambo"],
    link: "https://github.com/SaysBen/Sb2Te3-TDDFT-2DM",
    image: { src: "/projects/sb2te3-tddft.png", width: 588, height: 469 },
  },
  {
    title: "Extracción de bandas desde HPC",
    kind: "Pipeline de datos",
    desc: "Convierte las salidas de bandas de Quantum ESPRESSO, calculadas en el clúster del LNS, en un dataset limpio con pandas: brecha y nivel de Fermi para cada paso de deformación.",
    tags: ["Python", "Pandas", "HPC", "SSH"],
    link: "https://github.com/SaysBen/sb2te3-band-extraction",
    image: { src: "/projects/nanostructures-lns.png", width: 809, height: 616 },
  },
  {
    title: "Visualización y automatización",
    kind: "SQLite + Matplotlib",
    desc: "Carga resultados de simulación en SQLite y grafica la brecha de Sb₂Te₃ contra la deformación de forma automática, sin copiar números a mano.",
    tags: ["Python", "SQL", "SQLite", "Matplotlib"],
    link: "https://github.com/SaysBen/sb2te3-bandgap-viz",
    image: { src: "/projects/data-viz-automation.png", width: 900, height: 675 },
  },
  {
    title: "Predicción óptica en guías de onda",
    kind: "Colaboración · machine learning",
    desc: "Prueba independiente sobre la red neuronal multisalida de Oscar Pimentel para biosensores. Armé una regresión ridge en NumPy, sin TensorFlow, leí el tensor HDF5 sin h5py y validé con un split 80/20: R² > 0.97 en Neff, Keff y pérdidas.",
    tags: ["Python", "NumPy", "HDF5", "ML"],
    link: "https://github.com/SaysBen/waveguide-optical-nn-prediction",
    image: { src: "/projects/waveguide-nn.png", width: 1950, height: 600 },
  },
];

export const uruboros = {
  name: "Uruboros",
  kind: "Proyecto personal · agencia digital",
  desc: "Mi agencia de soluciones digitales para negocios: landing pages, sitios con reservas, auditorías y optimización web. La llevo aparte de mi perfil técnico, pero aquí aplico lo mismo que en investigación: requerimientos claros, código mantenible y cada proyecto documentado como método reutilizable.",
  stack: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "Vercel"],
  link: "https://uruboros.vercel.app",
};

export const nexoVitae = {
  title: "Nexo Vitae",
  kind: "Proyecto de Uruboros · en producción",
  desc: "Renta de consultorios por hora en San Luis Potosí: registro por invitación, reservaciones, panel de administración y bitácora de auditoría.",
  link: "https://nexo-vitae-landing.vercel.app",
  caseStudy: "https://uruboros.vercel.app/proyectos/nexo-vitae",
  image: { src: "/projects/nexo-vitae.jpg", width: 1440, height: 900 },
};
