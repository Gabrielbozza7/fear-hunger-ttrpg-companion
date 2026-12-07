/**
 * Turns every h2-h4 in Markdown into a link to itself, so any rule can be linked to directly.
 * <h2 id="armour">Armour</h2>  ->  <h2 id="armour"><a class="heading-link" href="#armour">Armour</a></h2>
 * Runs after the heading-id plugin, so ids already exist.
 */
const LINKED = new Set(['h2', 'h3', 'h4']);

export default function rehypeHeadingLinks() {
  return (tree) => {
    const walk = (node) => {
      if (node.type === 'element' && LINKED.has(node.tagName) && node.properties?.id) {
        node.children = [
          {
            type: 'element',
            tagName: 'a',
            properties: { className: ['heading-link'], href: `#${node.properties.id}` },
            children: node.children,
          },
        ];
        return;
      }
      node.children?.forEach(walk);
    };
    walk(tree);
  };
}
