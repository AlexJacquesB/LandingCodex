import type { Section } from "../types/config.types";
// El orden de este registro también ordena el menú y el pie.
export const sections: Section[] = [
  { kind: "home", id: "home", label: "Home", visible: true },
  { kind: "about", id: "nosotros", label: "Nosotros", visible: true },
  { kind: "portfolio", id: "trabajo", label: "Nuestro trabajo", visible: true },
  { kind: "contact", id: "contacto", label: "Contacto", visible: true },
];
