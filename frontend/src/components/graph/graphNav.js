// Comunicación entre el menú lateral y el grafo, sin estado global:
// el menú emite "graph:select" y el grafo emite "graph:selected" al cambiar.
export const HUB_IDS = ["proyectos", "experiencia", "skills", "investigacion", "voluntariado", "sobre-mi", "contacto"];

export function requestHub(id) {
  window.dispatchEvent(new CustomEvent("graph:select", { detail: id }));
}

export function announceHub(id) {
  window.dispatchEvent(new CustomEvent("graph:selected", { detail: id }));
}
