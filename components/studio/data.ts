import servicesData from "../../content/services.json";
import projectsData from "../../content/projects.json";
import articlesData from "../../content/articles.json";
import studioData from "../../content/studio.json";
export const services = servicesData;
export const projects = projectsData.filter((p) => p.published);
export const articles = articlesData.filter((a) => a.published);
export const studio = studioData as Omit<typeof studioData, "testimonials"> & {
  testimonials: {
    quote: string;
    name: string;
    role: string;
    company: string;
  }[];
};
export type Project = (typeof projectsData)[number];
export type Article = (typeof articlesData)[number];
export const siteUrl = "https://www.theeleviastudio.com";
export const nav = [
  ["Home", "/"],
  ["About", "/about"],
  ["Services", "/services"],
  ["Our Work", "/work"],
  ["Insights", "/insights"],
  ["Contact", "/contact"],
];
export const stages = [
  [
    "Curate",
    "Understand before creating.",
    "We explore the business, its audience, its market and the opportunity to find the right direction.",
  ],
  [
    "Create",
    "Give ideas a voice and a form.",
    "We turn strategy into stories, content, campaigns and creative experiences that connect with people.",
  ],
  [
    "Elevate",
    "Bring every effort together.",
    "We build consistency across platforms and touchpoints, helping brands strengthen their presence and move forward with purpose.",
  ],
];
export const pageMeta = (title: string, description: string, path: string) => ({
  title,
  description,
  alternates: { canonical: path },
  openGraph: {
    title,
    description,
    url: path,
    type: "website" as const,
    images: [" /elevia_logo.png"],
  },
  twitter: { card: "summary" as const, title, description },
});
export const readingTime = (a: Article) =>
  Math.max(1, Math.ceil(a.sections.flat().join(" ").split(/\s+/).length / 200));
