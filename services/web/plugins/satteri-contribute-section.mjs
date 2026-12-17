export default function groupContributeSections(context) {
  // No transformar otros archivos Markdown.
  if (!context.fileURL?.pathname.endsWith("/CONTRIBUTING.md")) {
    return null;
  }

  return {
    name: "contribute-sections",

    after(root, ctx) {
      const children = [];
      let currentSection = null;

      for (const node of root.children) {
        if (node.type === "element" && node.tagName === "h2") {
          currentSection = {
            type: "element",
            tagName: "section",
            properties: { className: ["contribute-section"] },
            children: [],
          };

          children.push(currentSection);
        }

        if (currentSection) {
          currentSection.children.push(node);
        } else {
          // Conserva el título y la introducción antes del primer h2.
          children.push(node);
        }
      }

      ctx.setField(root, "children", children);
    },
  };
}