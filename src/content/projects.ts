import type { Project } from "../types/config.types";
// Cada categoría presente genera un filtro. Guarda las portadas en public/images/projects/.
export const portfolio = {
  eyebrow: "Nuestro trabajo",
  title: "Proyectos seleccionados.",
  description:
    "Una selección de identidades, interfaces y herramientas que hemos llevado del concepto a la realidad.",
  all: "Todos",
  empty: "Estamos preparando nuevos proyectos.",
  close: "Cerrar proyecto",
  visit: "Visitar proyecto",
};
export const projects: Project[] = [
  {
    id: "forma",
    name: "Forma",
    category: "Identidad visual",
    description:
      "Sistema gráfico modular para un taller de mobiliario contemporáneo.",
    image: {
      src: "images/projects/forma.svg",
      width: 720,
      height: 480,
      alt: "Dos carteles de Forma en coral y tinta.",
    },
    tags: ["Dirección de arte"],
  },
  {
    id: "onda",
    name: "Onda Radio",
    category: "Diseño digital",
    description:
      "Una plataforma de escucha que conecta programación independiente y cultura sonora.",
    image: {
      src: "images/projects/onda.svg",
      width: 720,
      height: 480,
      alt: "Cartel violeta con una onda de sonido.",
    },
    tags: ["UI / UX"],
  },
  {
    id: "trama",
    name: "Trama",
    category: "Desarrollo web",
    description:
      "Catálogo editorial rápido y accesible para una biblioteca de publicaciones independientes.",
    image: {
      src: "images/projects/trama.svg",
      width: 720,
      height: 480,
      alt: "Composición de cubiertas editoriales en verde.",
    },
    tags: ["React"],
  },
  {
    id: "norte",
    name: "Norte",
    category: "Identidad visual",
    description:
      "Identidad y señalética para una residencia creativa de montaña.",
    image: {
      src: "images/projects/norte.svg",
      width: 720,
      height: 480,
      alt: "Cartel con montañas y un sol naranja.",
    },
    tags: ["Branding"],
  },
  {
    id: "marea",
    name: "Marea",
    category: "Diseño digital",
    description:
      "Una experiencia de reserva sencilla para un espacio de bienestar junto al mar.",
    image: {
      src: "images/projects/marea.svg",
      width: 720,
      height: 480,
      alt: "Curvas de marea sobre una composición azul.",
    },
    tags: ["Prototipo"],
  },
  {
    id: "pulso",
    name: "Pulso",
    category: "Desarrollo web",
    description:
      "Panel de programación para coordinar conciertos y espacios culturales.",
    image: {
      src: "images/projects/pulso.svg",
      width: 720,
      height: 480,
      alt: "Póster negro con barras de ritmo amarillas.",
    },
    tags: ["TypeScript"],
  },
];
