export const esc = (value) =>
  String(value ?? "").replace(
    /[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c],
  );
export const action = (id, label, value = "", cls = "", attrs = "") =>
  `<button type="button" class="fp-btn ${cls}" data-act="${esc(id)}" data-arg="${esc(value)}" ${attrs}>${esc(label)}</button>`;
export const link = (href, text, cls = "") =>
  `<a class="fp-btn ${cls}" href="#${esc(href)}">${esc(text)}</a>`;
export const say = (text, label) =>
  `<button class="fp-btn" type="button" data-do="say" data-value="${esc(text)}">${esc(label)}</button>`;
export const recordVoice = (text, label) =>
  `<button class="fp-btn" type="button" data-do="shadow" data-value="${esc(text)}">${esc(label)}</button>`;
export const symbol = (id, cls = "", alternate = false) =>
  `<svg viewBox="0 0 36 36" class="fp-symbol ${cls}" aria-hidden="true"><use href="./assets/${alternate ? "alternate" : "objects"}.svg#obj-${esc(id)}"></use></svg>`;
export const tabs = (names, current, id) =>
  `<div class="fp-tabs">${names.map((s, i) => action(id, s, i, "", `aria-pressed="${current === i}"`)).join("")}</div>`;
export const plainTitle = (title, aside = "") => `<div class="fp-title"><h1>${esc(title)}</h1>${aside}</div>`;
export const meter = (value, max) =>
  `<progress value="${value}" max="${max || 1}" aria-label="${value} / ${max}"></progress>`;
export const htmlChoice = (names, id, selected = -1) =>
  names.map((s, i) => action(id, s, i, "fp-option", `aria-pressed="${selected === i}"`)).join("");
export const picture = (id) => `<img src="./assets/${id}.png" alt="" class="pixel">`;
