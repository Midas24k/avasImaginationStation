const colors = [
  ["Berry pink", "#ed82b0"],
  ["Grape purple", "#b796e2"],
  ["Sunshine yellow", "#ffda75"],
  ["Mint green", "#a0d5bd"],
  ["Sky blue", "#9cd3e8"],
  ["Peach", "#ffb696"],
  ["White", "#ffffff"],
];
/**
 * Build the neighborhood SVG. Interactive shapes are keyboard-focusable buttons;
 * mono starts their fills at white while keeping decorative details colored.
 */
function scene(interactive = false, mono = false) {
  let i = 0;
  // Shared SVG attributes for colorable shapes; labels describe each paint target.
  const paint = (label, color) =>
    `class="${interactive ? "paintable" : ""}" fill="${mono ? "#ffffff" : color}" ${interactive ? `tabindex="0" role="button" aria-label="Color the ${label}" data-piece="${i++}"` : ""}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 310" role="${interactive ? "group" : "img"}" aria-label="A cheerful neighborhood with two houses, a tree, flowers, and sunshine"><g stroke="${mono ? "#493958" : "#705c8c"}" stroke-width="3" stroke-linejoin="round"><circle cx="405" cy="57" r="30" ${paint("sun", "#ffda75")}/><g stroke="#d9aa40" stroke-linecap="round"><path d="M405 10v-7M405 110v-7M357 57h-7M460 57h-7M370 22l-5-5M441 92l5 5M370 92l-5 5M441 22l5-5"/></g><path d="M50 65Q44 42 64 39Q70 16 92 27Q115 13 127 37Q154 37 151 65Z" ${paint("cloud", "#ffffff")}/><path d="M10 271Q110 233 247 255Q397 227 490 271v31H10Z" ${paint("grass", "#a0d5bd")}/><path d="M70 142h132v132H70Z" ${paint("left house", "#ffb696")}/><path d="M55 144l81-73 83 73Z" ${paint("left roof", "#ed82b0")}/><path d="M120 274v-57q17-25 34 0v57Z" ${paint("left door", "#b796e2")}/><circle cx="144" cy="244" r="2" fill="#493958"/><rect x="88" y="167" width="31" height="31" rx="5" ${paint("left window", "#fff0ac")}/><path d="M103 168v29M89 182h29" fill="none"/><rect x="158" y="167" width="27" height="31" rx="5" ${paint("right window", "#fff0ac")}/><path d="M171 168v29M158 182h27" fill="none"/><path d="M260 132h132v141H260Z" ${paint("right house", "#b796e2")}/><path d="M244 134l82-73 83 73Z" ${paint("right roof", "#9cd3e8")}/><path d="M305 274v-64q21-27 42 0v64Z" ${paint("right door", "#ed82b0")}/><circle cx="337" cy="242" r="2" fill="#493958"/><circle cx="326" cy="132" r="15" ${paint("round window", "#ffda75")}/><path d="M311 132h30M326 118v28" fill="none"/><rect x="274" y="163" width="28" height="31" rx="5" ${paint("small left window", "#fff0ac")}/><rect x="352" y="163" width="28" height="31" rx="5" ${paint("small right window", "#fff0ac")}/><path d="M432 268v-80" stroke-width="10" stroke="#bc9877"/><path d="M406 204q-27-24-4-45q-8-32 25-35q33-14 43 21q31 20 3 49q-8 29-38 12q-15 10-29-2" ${paint("tree", "#a0d5bd")}/><path d="M124 302l13-28h189l30 28" ${paint("path", "#ffe9bd")}/><path d="M30 278v-35M222 279v-35M469 282v-27" stroke="#749976"/><path d="M29 264q-18-14-18 0q10 9 18 4M221 263q17-16 20-2q-4 10-19 8" fill="#a0d5bd"/>${[
    [30, 239],
    [222, 239],
    [470, 250],
  ]
    .map(
      ([x, y]) =>
        `<path d="M${x} ${y - 7}c-15-18-25 4-10 10c-10 19 17 22 18 6c22 4 20-23 4-18c4-17-15-20-12 2Z" ${paint("flower", "#ed82b0")}/><circle cx="${x + 2}" cy="${y + 3}" r="5" fill="#ffda75"/>`,
    )
    .join("")}</g></svg>`;
}
document.querySelector("#color-scene").innerHTML = scene(true, true);
// Each undo entry is a batch of [element, previous fill] pairs. A paint action
// changes one shape; a reset can change many. History lasts only for this visit.
let selected = colors[0],
  history = [];
const status = document.querySelector("#paint-status"),
  pieces = [...document.querySelectorAll(".paintable")];
// Saved fills depend on shape order. Bump this version if the scene's paintable
// shapes change order or meaning so old colors are not applied to different shapes.
const storageKey = "avas-station-coloring-v1";
const allowedColors = new Set(colors.map(([, value]) => value));
/** Save the current fills and palette choice, without persisting DOM undo entries. */
function saveProgress() {
  try {
    localStorage.setItem(
      storageKey,
      JSON.stringify({
        fills: pieces.map((piece) => piece.getAttribute("fill")),
        selected: selected[1],
      }),
    );
  } catch {
    // Coloring and SVG downloads still work when browser storage is unavailable.
  }
}
/**
 * Restore only a complete, valid set of palette colors before building the swatches.
 * Missing, incompatible, or unreadable data leaves the initial canvas intact.
 */
function restoreProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (
      !saved ||
      !Array.isArray(saved.fills) ||
      saved.fills.length !== pieces.length ||
      !saved.fills.every((fill) => allowedColors.has(fill))
    )
      return;
    pieces.forEach((piece, index) =>
      piece.setAttribute("fill", saved.fills[index]),
    );
    selected =
      colors.find(([, value]) => value === saved.selected) || colors[0];
    status.textContent = "Your colors are back! " + selected[0] + " selected.";
  } catch {
    // Ignore malformed saved data or unavailable browser storage.
  }
}
restoreProgress();
const palette = document.querySelector(".palette");
// Build the palette after restoration so its pressed state matches the saved color.
colors.forEach((color, index) => {
  let button = document.createElement("button");
  button.className = "swatch";
  button.style.setProperty("--color", color[1]);
  button.setAttribute("aria-label", color[0]);
  button.setAttribute("aria-pressed", String(color === selected));
  button.title = color[0];
  button.onclick = () => {
    selected = color;
    saveProgress();
    palette
      .querySelectorAll("button")
      .forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
    status.textContent = color[0] + " selected. Tap a shape to color it.";
  };
  palette.append(button);
});
/** Color one shape and record its old fill; unchanged fills do not consume undo. */
function paint(piece) {
  if (piece.getAttribute("fill") === selected[1]) return;
  history.push([[piece, piece.getAttribute("fill")]]);
  piece.setAttribute("fill", selected[1]);
  saveProgress();
  status.textContent = "A little " + selected[0].toLowerCase() + " magic!";
}
// SVG button roles need explicit keyboard behavior; prevent Space from scrolling.
pieces.forEach((piece) => {
  piece.addEventListener("click", () => paint(piece));
  piece.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      paint(piece);
    }
  });
});
// Restore the most recent batch and persist the result, including an undone reset.
document.querySelector("#undo").onclick = () => {
  const last = history.pop();
  if (last) {
    last.forEach(([el, c]) => el.setAttribute("fill", c));
    saveProgress();
    status.textContent = "Last change undone.";
  } else status.textContent = "Your canvas is ready for its first color.";
};
// Keep all changed shapes in one undo entry so Start fresh can be reversed at once.
document.querySelector("#reset").onclick = () => {
  const changed = pieces
    .filter((p) => p.getAttribute("fill") !== "#ffffff")
    .map((p) => [p, p.getAttribute("fill")]);
  if (changed.length) history.push(changed);
  pieces.forEach((p) => p.setAttribute("fill", "#ffffff"));
  saveProgress();
  status.textContent = "A fresh canvas. Another possibility.";
};
// Export a clone so removing interactive attributes does not alter the live canvas.
// Inline SVG fills preserve the artwork without depending on the page stylesheet.
document.querySelector("#save").onclick = () => {
  const copy = document.querySelector("#color-scene svg").cloneNode(true);
  copy.querySelectorAll("[tabindex]").forEach((el) => {
    el.removeAttribute("tabindex");
    el.removeAttribute("role");
    el.removeAttribute("class");
  });
  const blob = new Blob([new XMLSerializer().serializeToString(copy)], {
    type: "image/svg+xml",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "avas-station-my-color-magic.svg";
  a.click();
  // Release the temporary download URL after the browser has had time to use it.
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  status.textContent = "Your artwork is ready to save as an SVG image.";
};
const dialog = document.querySelector("dialog"),
  content = document.querySelector("#dialog-content");
document.querySelector(".close").onclick = () => dialog.close();
// Backdrop clicks target the dialog too. Check bounds to avoid closing on clicks
// in the dialog's own padding or other empty space inside it.
dialog.addEventListener("click", (e) => {
  if (e.target === dialog) {
    const r = dialog.getBoundingClientRect();
    if (
      e.clientX < r.left ||
      e.clientX > r.right ||
      e.clientY < r.top ||
      e.clientY > r.bottom
    )
      dialog.close();
  }
});
// Insert the heading referenced by aria-labelledby before opening the native modal.
// showModal supplies modal focus handling and the browser's Escape-to-close behavior.
document.querySelector("#grownups").onclick = () => {
  content.innerHTML =
    '<p class="eyebrow">FOR THE GROWN-UPS</p><h2 id="dialog-title">Big imagination.<br>Simple beginnings.</h2><p>Dreamberry Street Girls is available on Amazon. Our shop buttons open the book’s Amazon listing in a new tab, where you can see current pricing and complete your purchase if you would like to support Ava’ s Imagination Station.</p><p>The coloring activity runs in your browser. It does not ask for a name, email, photo, or account. Your coloring progress is saved in this browser when storage is available. Saved artwork downloads to your device.</p><p>Visit Amazon for book details, current pricing, availability, and delivery information.</p>';
  dialog.showModal();
};
