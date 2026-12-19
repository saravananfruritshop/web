// Maps "robusta.webp" -> built URL, so data files only need file names.
const files = import.meta.glob("../assets/images/*", { eager: true, query: "?url", import: "default" });
const byName = Object.fromEntries(Object.entries(files).map(([p, url]) => [p.split("/").pop(), url]));
export const img = (name) => byName[name];
