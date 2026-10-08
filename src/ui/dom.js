// Renders markup authored in this repo (screen templates and SVG art).
// Never pass user input here. DOMParser output does not run scripts.
export function render(el, markup) {
  const doc = new DOMParser().parseFromString(`<!doctype html><body>${markup}`, 'text/html');
  el.replaceChildren(...doc.body.childNodes);
}

// Parses one element from markup, ready to append.
export function el(markup) {
  const doc = new DOMParser().parseFromString(`<!doctype html><body>${markup}`, 'text/html');
  return doc.body.firstElementChild;
}

// Parses SVG markup (a fragment of shapes) into nodes in the SVG namespace.
export function svgNodes(markup) {
  const doc = new DOMParser().parseFromString(
    `<svg xmlns="http://www.w3.org/2000/svg">${markup}</svg>`,
    'image/svg+xml',
  );
  return [...doc.documentElement.childNodes];
}
