// Minimal XML well-formedness check for generated SVG markup:
// every opening tag must be closed in the right order.
export function checkWellFormed(markup) {
  const stack = [];
  const tags = /<(\/?)([a-zA-Z][\w:-]*)((?:[^>"']|"[^"]*"|'[^']*')*?)(\/?)>/g;
  for (const m of markup.matchAll(tags)) {
    const [, closing, name, , selfClosing] = m;
    if (selfClosing) continue;
    if (closing) {
      const open = stack.pop();
      if (open !== name) return `</${name}> closes <${open ?? 'nothing'}> at ${m.index}`;
    } else {
      stack.push(name);
    }
  }
  return stack.length ? `unclosed <${stack.join('>, <')}>` : null;
}
