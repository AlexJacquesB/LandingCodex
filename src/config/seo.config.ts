import { home } from "../content/home";
// SITE_ORIGIN en .env.local activa la URL canónica. La imagen se resuelve desde public/.
export const seo = {
  title: "Estudio de diseño y tecnología",
  description:
    "Diseñamos identidades, sitios web y productos digitales para marcas que buscan dar el siguiente paso.",
  image: home.image.src,
  card: "summary_large_image",
};
