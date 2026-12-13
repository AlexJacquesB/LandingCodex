import type { LocalImage, SectionKind } from "../types/config.types";
// Separa las dos líneas del titular para conservar el acento de color.
export const home = {
  eyebrow: "Estudio creativo independiente",
  title: "Diseño que",
  accent: "mueve marcas.",
  description:
    "Unimos estrategia, diseño y tecnología para crear identidades y experiencias digitales que dejan huella.",
  primary: { label: "Cuéntanos tu idea", target: "contact" as SectionKind },
  secondary: { label: "Ver proyectos", target: "portfolio" as SectionKind },
  image: {
    src: "images/hero/orbital-knot.webp",
    width: 1200,
    height: 970,
    alt: "Escultura azul cobalto formada por un tubo acanalado que se entrelaza en tres órbitas.",
  } satisfies LocalImage,
  figureLabel: "Laboratorio visual",
  figureTitle: "Nudo orbital",
  figureIndex: "FIG. 001",
  disciplinesLabel: "Disciplinas",
  disciplines: [
    "Estrategia",
    "Identidad visual",
    "Diseño digital",
    "Desarrollo web",
  ],
};
