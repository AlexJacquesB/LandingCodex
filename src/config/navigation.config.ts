import type { Section, SectionKind } from "../types/config.types";
// Los destinos usan el tipo de sección, por lo que puedes cambiar sus anclas.
export const navigation = {
  cta: "Hablemos",
  target: "contact" as SectionKind,
  menu: "Menú principal",
  skip: "Saltar al contenido",
  open: "Abrir menú",
  close: "Cerrar menú",
  light: "Activar tema claro",
  dark: "Activar tema oscuro",
};
export function visibleSections(registry: Section[]) {
  const ids = new Set<string>();
  const kinds = new Set<SectionKind>();
  for (const section of registry) {
    if (
      !/^[a-z][a-z0-9-]*$/.test(section.id) ||
      ["contenido", "menu-principal"].includes(section.id)
    )
      throw Error("Identificador de sección no válido: " + section.id);
    if (ids.has(section.id) || kinds.has(section.kind))
      throw Error("Identificador o tipo de sección duplicado: " + section.id);
    ids.add(section.id);
    kinds.add(section.kind);
  }
  const visible = registry.filter((section) => section.visible);
  if (!visible.length) throw Error("Activa al menos una sección.");
  return visible;
}
export function destination(items: Section[], kind: SectionKind) {
  const item = items.find((section) => section.kind === kind);
  return item ? "#" + item.id : undefined;
}
