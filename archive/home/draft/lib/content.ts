/**
 * All the editable content that repeats on the homepage lives here.
 *
 * Adding photos: put the file in /public/images, then set `image`
 * to its path, e.g. image: "/images/elevro.jpg". While `image` is
 * empty, the coloured placeholder from the design is shown.
 */

export const nav = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#svc" },
  { label: "Approach", href: "#ladder" },
  { label: "About", href: "#hi" },
];

export const contact = {
  phone: "+91 79907 50320",
  whatsapp: "https://wa.me/917990750320",
  instagram: "https://www.instagram.com/eleviastudio_/",
  handle: "@eleviastudio_",
  address: ["A-808, PNTC, Satellite", "Ahmedabad 380015"],
};

export const marqueeWords = [
  "Curate",
  "Create",
  "Elevate",
  "Reels that move",
  "Brands that last",
];

export const projects = [
  { name: "Elevro", tag: "Tech · Website", href: "#work" },
  { name: "KP Wood Craft", tag: "Interiors · Digital", href: "#work" },
  { name: "Anmol Medicare", tag: "Health · App", href: "#work" },
  { name: "Shuruup", tag: "Finance · Website", href: "#work" },
];

export const deck = {
  left: { label: "KP Wood Craft", image: "" },
  right: { label: "Anmol Medicare", image: "" },
  front: { label: "Elevro — hero shot", image: "" },
};

/** `accent` is the part of the title set in Playfair italic. */
export const services = [
  {
    title: "Brand identity",
    accent: "",
    text: "Strategy, logo, palette, brand book — designed with purpose.",
  },
  {
    title: "Social & ",
    accent: "reels",
    text: "Calendars, scripts, shoots, edits. 300+ reels and counting.",
  },
  {
    title: "Websites & apps",
    accent: "",
    text: "Built from scratch around how your customers decide.",
  },
  {
    title: "Campaigns & ",
    accent: "films",
    text: "Launches, festive moments, brand films that feel like one brand.",
  },
  {
    title: "Performance marketing",
    accent: "",
    text: "Ads that amplify a strong brand — never replace one.",
  },
];

export const numbers = [
  { value: "15+", label: "brands elevated", solid: false },
  { value: "300+", label: "reels made", solid: true },
  { value: "10+", label: "websites & apps", solid: false },
];

export const founder = {
  portrait: { label: "Khushi — candid portrait", image: "" },
  bio: "No hand-offs, no templates. You work directly with the person shaping your brand — from the first conversation to the last reel. [ADD A LINE IN YOUR OWN WORDS]",
};
