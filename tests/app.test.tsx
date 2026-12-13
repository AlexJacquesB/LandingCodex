import {
  act,
  fireEvent,
  render,
  screen,
  within,
  waitFor,
} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vitest";
import { App } from "../src/App";
import { ThemeProvider } from "../src/context/ThemeProvider";
import { site } from "../src/config/site.config";
import { visibleSections } from "../src/config/navigation.config";
import { home } from "../src/content/home";
import { portfolio, projects } from "../src/content/projects";
import { contact } from "../src/content/contact";
import { ContactForm } from "../src/components/sections/Contact";
import { themeKey } from "../src/context/theme";
import type { Section } from "../src/types/config.types";
// Los casos de interacción conservan sus datos al personalizar el catálogo real.
const sections: Section[] = [
  { kind: "home", id: "home", label: "Home", visible: true },
  { kind: "about", id: "nosotros", label: "Nosotros", visible: true },
  { kind: "portfolio", id: "trabajo", label: "Nuestro trabajo", visible: true },
  { kind: "contact", id: "contacto", label: "Contacto", visible: true },
];
vi.mock("../src/content/projects", async (importOriginal) => {
  const original =
    await importOriginal<typeof import("../src/content/projects")>();
  const fixture = {
    description: "Descripción de prueba",
    image: {
      src: "images/projects/forma.svg",
      alt: "Portada de prueba",
      width: 720,
      height: 480,
    },
  };
  return {
    ...original,
    projects: [
      { ...fixture, id: "p1", name: "Forma", category: "Identidad visual" },
      { ...fixture, id: "p2", name: "Línea", category: "Identidad visual" },
      { ...fixture, id: "p3", name: "Diseño web", category: "Digital" },
    ],
  };
});
function mount(registry: Section[] = sections) {
  return render(
    <ThemeProvider>
      <App registry={registry} />
    </ThemeProvider>,
  );
}
describe("Página y configuración", () => {
  it("renderiza las secciones con un único H1 y anclas válidas", () => {
    mount();
    expect(screen.getAllByRole("region")).toHaveLength(4);
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(screen.getAllByText(site.name)).toHaveLength(2);
    for (const section of sections) {
      expect(
        screen.getByRole("navigation", { name: "Menú principal" }),
      ).toContainElement(
        screen.getAllByRole("link", { name: section.label })[0],
      );
      expect(document.getElementById(section.id)).toBeVisible();
    }
  });
  it("respeta el orden, las anclas editadas y la desactivación", () => {
    const registry = sections
      .map((s) => ({
        ...s,
        visible: s.kind !== "home" && s.kind !== "contact",
        id: s.kind === "portfolio" ? "archivo" : s.id,
      }))
      .reverse();
    mount(registry);
    expect(screen.getAllByRole("region").map((el) => el.id)).toEqual([
      "archivo",
      "nosotros",
    ]);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      portfolio.title,
    );
    expect(screen.queryByText("Hablemos")).toBeNull();
    for (const link of document.querySelectorAll('a[href^="#"]'))
      expect(
        document.getElementById(link.getAttribute("href")!.slice(1)),
      ).toBeTruthy();
    expect(screen.getByText("Volver al inicio").closest("a")).toHaveAttribute(
      "href",
      "#archivo",
    );
  });
  it("oculta los botones de Home al ocultar sus destinos", () => {
    mount(sections.map((s) => ({ ...s, visible: s.kind === "home" })));
    for (const action of [home.primary, home.secondary])
      expect(screen.queryByRole("link", { name: action.label })).toBeNull();
  });
  it("rechaza registros incoherentes", () => {
    expect(() => visibleSections([...sections, sections[0]])).toThrow(
      /duplicado/,
    );
    expect(() => visibleSections([])).toThrow(/al menos/);
  });
  it("cierra el menú con Escape y al elegir un destino", async () => {
    const user = userEvent.setup();
    mount();
    const toggle = screen.getByRole("button", { name: "Abrir menú" });
    await user.click(toggle);
    await user.keyboard("{Escape}");
    expect(toggle).toHaveFocus();
    await user.click(toggle);
    await user.click(
      within(
        screen.getByRole("navigation", { name: "Menú principal" }),
      ).getByText("Nosotros"),
    );
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(window.location.hash).toBe("#nosotros");
  });
  it("filtra y abre la ficha del proyecto", async () => {
    const user = userEvent.setup();
    mount();
    await user.click(screen.getByRole("button", { name: "Identidad visual" }));
    expect(screen.getAllByRole("article")).toHaveLength(2);
    const card = screen.getByRole("button", { name: "Forma" });
    await user.click(card);
    expect(screen.getByRole("dialog")).toHaveTextContent(
      projects[0].description,
    );
    await user.click(screen.getByRole("button", { name: portfolio.close }));
    expect(card).toHaveFocus();
    await user.click(screen.getByRole("button", { name: portfolio.all }));
    expect(screen.getAllByRole("article")).toHaveLength(projects.length);
  });
  it("retira categorías sin entradas y presenta el estado vacío", () => {
    const saved = projects.splice(0);
    try {
      mount();
      expect(screen.getByText(portfolio.empty)).toBeVisible();
      expect(
        screen.queryByRole("button", { name: saved[0].category }),
      ).toBeNull();
    } finally {
      projects.push(...saved);
    }
  });
});
describe("Tema", () => {
  it("alterna y conserva la elección después de remontar", async () => {
    const user = userEvent.setup();
    const view = mount();
    await user.click(
      screen.getByRole("button", { name: "Activar tema oscuro" }),
    );
    expect(document.documentElement.dataset.theme).toBe("dark");
    expect(localStorage.getItem(themeKey)).toBe("dark");
    view.unmount();
    mount();
    expect(
      screen.getByRole("button", { name: "Activar tema claro" }),
    ).toBeVisible();
  });
  it("tolera almacenamiento bloqueado", async () => {
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw Error();
    });
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw Error();
    });
    mount();
    await userEvent.click(
      screen.getByRole("button", { name: "Activar tema oscuro" }),
    );
    expect(document.documentElement.dataset.theme).toBe("dark");
  });
  it("actualiza una preferencia de sistema sin selección manual", () => {
    let dark = false;
    const media = new EventTarget();
    vi.spyOn(window, "matchMedia").mockImplementation(
      (query) =>
        Object.assign(media, {
          matches: query.includes(dark ? "dark" : "light"),
        }) as MediaQueryList,
    );
    mount();
    dark = true;
    act(() => media.dispatchEvent(new Event("change")));
    expect(document.documentElement.dataset.theme).toBe("dark");
  });
});
function fill() {
  const values = {
    name: "Persona Demo",
    email: "prueba@example.org",
    phone: "",
    subject: "Proyecto",
    message: "Consulta de prueba",
  };
  for (const [field, value] of Object.entries(values))
    fireEvent.change(
      screen.getByLabelText(contact.labels[field as keyof typeof values]),
      { target: { value } },
    );
}
describe("Formulario", () => {
  it("asocia los errores a los campos y enfoca el primero", () => {
    render(<ContactForm />);
    fireEvent.click(screen.getByText(contact.submit));
    expect(screen.getByLabelText(contact.labels.name)).toHaveFocus();
    expect(
      screen.getByLabelText(contact.labels.email),
    ).toHaveAccessibleDescription(contact.errors.required);
    fireEvent.change(screen.getByLabelText(contact.labels.email), {
      target: { value: "incorrecto" },
    });
    fireEvent.change(screen.getByLabelText(contact.labels.phone), {
      target: { value: "ABC" },
    });
    fireEvent.click(screen.getByText(contact.submit));
    expect(screen.getByText(contact.errors.email)).toBeVisible();
    expect(screen.getByText(contact.errors.phone)).toBeVisible();
  });
  it("bloquea envíos duplicados durante la espera y confirma la simulación", async () => {
    let finish!: () => void;
    const send = vi.fn(
      () =>
        new Promise<void>((resolve) => {
          finish = resolve;
        }),
    );
    render(<ContactForm service={{ send }} />);
    fill();
    const form = screen.getByText(contact.submit).closest("form")!;
    fireEvent.submit(form);
    fireEvent.submit(form);
    expect(send).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("button")).toBeDisabled();
    await act(async () => finish());
    expect(screen.getByRole("status")).toHaveTextContent(contact.success);
  });
  it("conserva los datos y permite reintentar tras un fallo", async () => {
    const send = vi
      .fn()
      .mockRejectedValueOnce(Error())
      .mockResolvedValue(undefined);
    render(<ContactForm service={{ send }} />);
    fill();
    fireEvent.click(screen.getByText(contact.submit));
    await waitFor(() =>
      expect(screen.getByRole("status")).toHaveTextContent(contact.failure),
    );
    expect(screen.getByLabelText(contact.labels.subject)).toHaveValue(
      "Proyecto",
    );
    fireEvent.click(screen.getByText(contact.submit));
    await waitFor(() =>
      expect(screen.getByRole("status")).toHaveTextContent(contact.success),
    );
  });
});
