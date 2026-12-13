export type Theme = "light" | "dark";
export type SectionKind = "home" | "about" | "portfolio" | "contact";
export interface Section {
  kind: SectionKind;
  id: string;
  label: string;
  visible: boolean;
}
export interface Site {
  name: string;
  defaultTheme: Theme;
  language: string;
}
export interface LocalImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}
export interface ExternalLink {
  label: string;
  url: string;
}
export interface Project {
  id: string;
  name: string;
  description: string;
  category: string;
  image: LocalImage;
  tags?: string[];
  url?: string;
}
export interface SectionProps {
  section: Section;
  sections: Section[];
  primary: boolean;
}
