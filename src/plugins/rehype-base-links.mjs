/**
 * Makes site-internal links in Markdown respect the configured base path.
 * In a .md file, write links from the site root: [Combat](/rules/combat/)
 * With base "/my-repo" that becomes href="/my-repo/rules/combat/".
 * Links that are relative, external (https://...), anchors (#...) or protocol-relative (//...) are untouched.
 */
export default function rehypeBaseLinks(options = {}) {
  const base = (options.base || '/').replace(/\/+$/, '');
  if (!base) return () => {};

  const fix = (value) =>
    typeof value === 'string' && value.startsWith('/') && !value.startsWith('//') && !value.startsWith(`${base}/`)
      ? `${base}${value}`
      : value;

  return (tree) => {
    const walk = (node) => {
      if (node.type === 'element') {
        if (node.tagName === 'a') node.properties.href = fix(node.properties.href);
        if (node.tagName === 'img') node.properties.src = fix(node.properties.src);
      }
      node.children?.forEach(walk);
    };
    walk(tree);
  };
}
