/** 段落内の単一改行を <br> にする。行末スペースがなくても原稿の改行を残す。 */
export const markdownBreaks = {
  name: "markdown-breaks",
  text(node, ctx) {
    if (!node.value.includes("\n")) return;

    const parts = node.value.split(/\r?\n/);
    const nodes = [];

    for (const [index, part] of parts.entries()) {
      if (index > 0) nodes.push({ type: "break" });
      if (part) nodes.push({ type: "text", value: part });
    }

    if (nodes.length === 0) return;
    ctx.replaceNode(node, nodes);
  },
};
