import { defineConfig } from "vitest/config";
import { loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwind from "@tailwindcss/vite";
import { site } from "./src/config/site.config";
import { seo } from "./src/config/seo.config";
import { brand } from "./src/config/brand.config";
import { sections } from "./src/config/sections.config";
import { visibleSections } from "./src/config/navigation.config";
import { projects } from "./src/content/projects";
import { home } from "./src/content/home";
import { themeKey, systemTheme, storedTheme } from "./src/context/theme";
const escape = (value: string) =>
  value.replace(
    /[&<>"']/g,
    (char) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        char
      ]!,
  );
export default defineConfig(({ mode }) => {
  const firstSection = visibleSections(sections)[0];
  if (new Set(projects.map((project) => project.id)).size !== projects.length)
    throw Error(
      "Identificador de proyecto duplicado. Revisa src/content/projects.ts.",
    );
  const env = loadEnv(mode, process.cwd(), "SITE_");
  const base = env.SITE_BASE || "/";
  if (!/^\/(?:[\w.-]+\/)*$/.test(base) || base.split("/").includes(".."))
    throw Error("SITE_BASE debe ser una ruta con barras inicial y final.");
  let canonical = "";
  if (env.SITE_ORIGIN) {
    const origin = new URL(env.SITE_ORIGIN);
    if (
      !["https:", "http:"].includes(origin.protocol) ||
      origin.pathname !== "/" ||
      origin.search ||
      origin.hash ||
      origin.username ||
      origin.password
    )
      throw Error("SITE_ORIGIN debe ser un origen HTTP(S) sin ruta.");
    canonical = new URL(base, origin).href;
  }
  const title = site.name + " — " + seo.title;
  const image = canonical
    ? new URL(seo.image, canonical).href
    : base + seo.image;
  // El mismo cálculo se ejecuta en el encabezado antes de cargar React.
  const themeScript =
    "document.documentElement.dataset.theme=(" +
    storedTheme.toString() +
    ")(" +
    JSON.stringify(themeKey) +
    ")||(" +
    systemTheme.toString() +
    ")(" +
    JSON.stringify(site.defaultTheme) +
    ");";
  const meta = (key: string, value: string) =>
    "<meta " +
    (key.startsWith("og:") ? "property" : "name") +
    '="' +
    key +
    '" content="' +
    escape(value) +
    '">';
  const head = [
    "<title>" + escape(title) + "</title>",
    meta("description", seo.description),
    firstSection.kind === "home"
      ? '<link rel="preload" as="image" fetchpriority="high" href="' +
        base +
        escape(home.image.src) +
        '">'
      : "",
    '<link rel="icon" href="' + base + escape(brand.favicon) + '">',
    meta("og:type", "website"),
    meta("og:site_name", site.name),
    meta("og:title", title),
    meta("og:description", seo.description),
    meta("og:image", image),
    meta("twitter:card", seo.card),
    meta("twitter:title", title),
    meta("twitter:description", seo.description),
    meta("twitter:image", image),
    canonical
      ? '<link rel="canonical" href="' +
        escape(canonical) +
        '">' +
        meta("og:url", canonical)
      : "",
    "<script>" + themeScript + "</script>",
  ].join("\n");
  return {
    base,
    plugins: [
      react(),
      tailwind(),
      {
        name: "studio-html",
        transformIndexHtml(html) {
          return html
            .replace('lang="es"', 'lang="' + escape(site.language) + '"')
            .replace("<!--site-head-->", head);
        },
        generateBundle() {
          this.emitFile({
            type: "asset",
            fileName: "robots.txt",
            source:
              "User-agent: *\nAllow: /\n" +
              (canonical ? "Sitemap: " + canonical + "sitemap.xml\n" : ""),
          });
          if (canonical)
            this.emitFile({
              type: "asset",
              fileName: "sitemap.xml",
              source:
                '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>' +
                escape(canonical) +
                "</loc></url></urlset>",
            });
        },
      },
    ],
    test: {
      environment: "jsdom",
      setupFiles: ["./tests/setup.ts"],
      include: ["tests/**/*.test.tsx"],
    },
  };
});
