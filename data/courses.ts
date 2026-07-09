export type Language = "en" | "es";

export const studentDemo = {
  name: "Founding Student",
  language: "en" as Language,
  progress: 6,
  xp: 240,
  streak: 1
};

export const courseModules = [
  {
    id: "module-01",
    title: {
      en: "Welcome to the Lash Industry",
      es: "Bienvenida a la Industria de Pestañas"
    },
    description: {
      en: "Understand the lash industry, services, career paths, and your first goals.",
      es: "Entiende la industria, servicios, caminos profesionales y tus primeras metas."
    },
    lessons: [
      {
        id: "lesson-01",
        title: {
          en: "What is a Lash Artist?",
          es: "¿Qué es una Lash Artist?"
        },
        video: {
          en: "https://www.youtube.com/embed/Rhpubx3o420",
          es: "https://www.youtube.com/embed/UfJ5-cE6aIs"
        },
        xp: 120
      },
      {
        id: "lesson-02",
        title: {
          en: "Types of Lash Services",
          es: "Tipos de Servicios de Pestañas"
        },
        video: {
          en: "https://www.youtube.com/embed/BAkaxcscAPw",
          es: "https://www.youtube.com/embed/UfJ5-cE6aIs"
        },
        xp: 120
      }
    ]
  },
  {
    id: "module-02",
    title: {
      en: "Safety & Sanitation",
      es: "Seguridad y Sanitización"
    },
    description: {
      en: "Learn hygiene, clean setup, disinfection, and client safety.",
      es: "Aprende higiene, preparación limpia, desinfección y seguridad."
    },
    lessons: []
  },
  {
    id: "module-03",
    title: {
      en: "Tools & Products",
      es: "Herramientas y Productos"
    },
    description: {
      en: "Understand tools, adhesive, trays, tweezers, lighting, and setup.",
      es: "Entiende herramientas, adhesivo, bandejas, pinzas, iluminación y preparación."
    },
    lessons: []
  }
];
