// Todo el contenido del sitio vive aquí. Solo hechos verificables:
// si algo no está confirmado (fechas, métricas), no se escribe.

export const SITE_URL = "https://adonay-dev.vercel.app";

export const profile = {
  name: "Adonay Benjamín Culebro García",
  shortName: "Adonay Culebro García",
  role: "Ingeniero Físico",
  focus: "Ciencia de datos · Computación científica · Desarrollo web",
  location: "San Luis Potosí / Monterrey, México",
  email: "adonay_benjamin@hotmail.com",
  github: "https://github.com/SaysBen",
  linkedin: "https://linkedin.com/in/adonay-benjamin-culebro-garcia-6204ba358/",
  resumeUrl: "/CV_Adonay_Culebro.pdf",
  photo: "/perf.jpg",
};

export const thesis = {
  title: "Estudio computacional de las propiedades ópticas de 2D-Sb₂Te₃ mediante TDDFT",
  degree: "Tesis de licenciatura en Ingeniería Física",
  institution: "Facultad de Ciencias, Universidad Autónoma de San Luis Potosí",
  year: "Octubre 2026",
  advisors: ["Dr. Oscar Ruiz Cigarrillo", "Dr. Raúl Eduardo Balderas Navarro"],
  pdf: "/Tesis_Adonay_Culebro_Sb2Te3.pdf",
  pdfInfo: "PDF · 59 páginas · 11 MB",
  summary:
    "Calculé cómo cambian las propiedades electrónicas y ópticas de una monocapa de Sb₂Te₃ cuando se estira en una sola dirección. Estirarla hasta 5 % reduce su brecha de energía de forma casi lineal y hace que absorba la luz de manera distinta según la polarización, así que es un material que se puede ajustar mecánicamente.",
  results: [
    {
      value: "1.33 → 0.91 eV",
      label: "Brecha de energía entre 0 % y 5 % de strain uniaxial (promedio B3LYP y Gau-PBE).",
    },
    {
      value: "1.4 % · 3.5 %",
      label: "Desviación de B3LYP y Gau-PBE frente a la brecha G₀W₀ de referencia (1.314 eV).",
    },
    {
      value: "α = −0.4",
      label: "Kernel LRC de TDDFT calibrado contra BSE: reproduce el excitón a una fracción del costo.",
    },
  ],
  methods: ["DFT (PBE)", "Híbridos B3LYP / Gau-PBE", "G₀W₀", "BSE", "TDDFT-LRC", "Quantum ESPRESSO", "Yambo", "HPC · LNS"],
  behind:
    "Detrás de los resultados hay un flujo de cálculo en el Laboratorio Nacional de Supercómputo, operado por SSH, scripts de Python para extraer y graficar datos de cada nivel de strain, y validación cruzada entre métodos con costos muy distintos.",
  figure: "/projects/tesis-flujo.png",
  repo: "https://github.com/SaysBen/Sb2Te3-TDDFT-2DM",
};

export const publication = {
  title:
    "Linear optical response of monolayer Sb₂Te₃ under uniaxial strain assessed by time-dependent density functional theory",
  journal: "2D Materials",
  citation: "Vol. 13, núm. 1, 015003 (2026)",
  year: "2026",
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
  contribution:
    "Tercer autor de ocho. Mis roles, según la declaración CRediT del artículo, fueron metodología y visualización. La tesis desarrolla ese mismo estudio a detalle.",
};

export type Project = {
  title: string;
  kind: string;
  desc: string;
  tags: string[];
  link?: string;
  linkLabel?: string;
  secondary?: { href: string; label: string };
  status?: string;
  image?: { src: string; width: number; height: number; light?: boolean };
};

export const webProjects: Project[] = [
  {
    title: "Nexo Vitae",
    kind: "Cliente de Uruboros · Sitio con reservas",
    desc: "Renta de consultorios por hora para profesionales de la salud en San Luis Potosí. El registro y las reservaciones pasaron de WhatsApp y control manual a una plataforma propia con registro por invitación, portal de usuario, panel de administración y bitácora de auditoría.",
    tags: ["Next.js", "TypeScript", "Supabase", "RLS", "Vercel"],
    link: "https://nexo-vitae-landing.vercel.app",
    linkLabel: "Ver sitio",
    secondary: {
      href: "https://uruboros.vercel.app/proyectos/nexo-vitae",
      label: "Caso de estudio",
    },
    status: "En producción",
    image: { src: "/projects/nexo-vitae.jpg", width: 1440, height: 900 },
  },
  {
    title: "ISWA Web App",
    kind: "Plataforma de física computacional · 2024",
    desc: "Aplicación web para simular propiedades eléctricas y ópticas de pozos cuánticos semiconductores. Integra SOLCORE y AESTIMO en una interfaz interactiva en Streamlit.",
    tags: ["Python", "Streamlit", "NumPy", "SOLCORE", "AESTIMO"],
    status: "Código no publicado",
  },
];

export const researchProjects: Project[] = [
  {
    title: "Sb₂Te₃: respuesta óptica por TDDFT",
    kind: "Repositorio del artículo y la tesis",
    desc: "Inputs de Quantum ESPRESSO y Yambo, scripts de procesamiento y figuras detrás del artículo en 2D Materials.",
    tags: ["DFT", "TDDFT", "Quantum ESPRESSO", "Yambo"],
    link: "https://github.com/SaysBen/Sb2Te3-TDDFT-2DM",
    image: { src: "/projects/sb2te3-tddft.png", width: 588, height: 469, light: true },
  },
  {
    title: "Extracción de bandas desde HPC",
    kind: "Pipeline de datos",
    desc: "Convierte las salidas de bandas de Quantum ESPRESSO, calculadas en el clúster del LNS, en un dataset limpio con pandas: brecha y nivel de Fermi para cada paso de strain.",
    tags: ["Python", "Pandas", "HPC", "SSH"],
    link: "https://github.com/SaysBen/sb2te3-band-extraction",
    image: { src: "/projects/nanostructures-lns.png", width: 809, height: 616, light: true },
  },
  {
    title: "Visualización y automatización",
    kind: "SQLite + Matplotlib",
    desc: "Carga resultados de simulación en SQLite y grafica la brecha de Sb₂Te₃ contra el strain. Es la figura que respalda las conclusiones del artículo.",
    tags: ["Python", "SQL", "Matplotlib"],
    link: "https://github.com/SaysBen/sb2te3-bandgap-viz",
    image: { src: "/projects/data-viz-automation.png", width: 900, height: 675, light: true },
  },
  {
    title: "Predicción óptica en guías de onda",
    kind: "Colaboración · 2025 – 2026",
    desc: "Prueba independiente sobre la red neuronal multisalida de Oscar Pimentel, que predice parámetros ópticos de guías de onda para biosensores. Hice una regresión ridge en NumPy, sin TensorFlow, sobre el mismo dataset real (incluida la lectura del tensor HDF5 sin h5py) y obtuve R² > 0.97 en Neff, Keff y pérdidas con un split 80/20.",
    tags: ["Python", "NumPy", "HDF5", "Fotónica"],
    link: "https://github.com/SaysBen/waveguide-optical-nn-prediction",
    image: { src: "/projects/waveguide-nn.png", width: 1950, height: 600, light: true },
  },
];

export const experience = [
  {
    org: "Uruboros",
    role: "Fundador",
    period: "2026 – presente",
    href: "https://uruboros.vercel.app",
    items: [
      "Agencia de soluciones digitales para negocios: landing pages, sitios con reservas, auditorías y optimización web.",
      "Diseño, desarrollo y despliegue con Next.js, TypeScript, Supabase y Vercel. También escribo las propuestas, defino precios y documento cada proyecto como método reutilizable.",
    ],
  },
  {
    org: "Universidad Autónoma de San Luis Potosí",
    role: "Asistente de Investigación (SNI)",
    period: "ago 2024 – ago 2026",
    items: [
      "Laboratorio de Elipsometría: mantenimiento y mejora del sistema de medición; análisis de índice de refracción, permitividad y brecha de películas delgadas, con el espectro del silicio como referencia.",
      "Laboratorio Nacional de Supercómputo del Sureste (LNS): diseño y análisis de nanoestructuras con DFT, TD-DFT, GW y BSE; automatización de simulaciones por SSH y procesamiento de resultados ópticos y magnéticos.",
    ],
  },
];

export const skillGroups = [
  { label: "Datos", items: ["Python", "SQL", "Pandas", "NumPy", "Matplotlib", "TensorFlow", "Power BI", "Streamlit", "Jupyter"] },
  { label: "Computación científica", items: ["HPC", "Linux / SSH", "Quantum ESPRESSO", "Yambo", "DFT · TDDFT · GW · BSE", "SOLCORE", "AESTIMO", "LaTeX"] },
  { label: "Web", items: ["Next.js", "React", "TypeScript", "JavaScript", "Tailwind CSS", "Supabase", "Vercel"] },
  { label: "Otros", items: ["C / C++", "C#", "Git / GitHub", "VS Code"] },
];

export const education = {
  school: "Universidad Autónoma de San Luis Potosí",
  degree: "Ingeniería Física · titulado",
  period: "2021 – 2025",
  desc: "Enfoque en física computacional, ciencia de datos y cómputo de alto rendimiento. Titulación por tesis en 2026.",
};

export const languages = [
  { name: "Español", level: "Nativo" },
  { name: "Inglés", level: "TOEFL ITP 470" },
  { name: "Alemán", level: "A1" },
];
