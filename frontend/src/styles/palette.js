// Las dos paletas del sitio viven en tokens.css; aquí solo se elige cuál.
export const PALETTE_EVENT = "palette:change";
const KEY = "portfolio-palette";
const root = document.documentElement;

export const getPalette = () => (root.dataset.palette === "neon" ? "neon" : "rosa");
export const readColor = (name) => getComputedStyle(root).getPropertyValue(name).trim();

export function setPalette(name) {
  if (name === "neon") root.dataset.palette = "neon";
  else delete root.dataset.palette;
  try { localStorage.setItem(KEY, name); } catch { /* sin almacenamiento */ }
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", name === "neon" ? "#07070a" : "#160a18");
  // canvas y radar 3D no leen CSS: se les avisa
  window.dispatchEvent(new Event(PALETTE_EVENT));
}
