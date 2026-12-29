export function wantsTable(question = "") {
  if (/\b(?:no|avoid|without|skip|don't|do not|not)\b[^.!?\n]{0,30}\b(?:tables?|tabular)\b/i.test(question)) return false;
  return /\b(?:table format|tabular|(?:in|as|using|make|create|use|give|show|generate|provide|build|draw|format)\s+(?:(?:me|a|the|markdown|comparison|simple|short|data|results)\s+)*tables?|table please)\b|^table[.!?]?$/i.test(question.trim());
}

// Transform parsed Markdown so links, inline formatting and fenced code survive.
export function tableToList(table) {
  const [head, ...rows] = table.children;
  return {
    type: "list", ordered: false, spread: false,
    children: rows.map(row => {
      const children = [];
      row.children.forEach((cell, index) => {
        if (!cell.children.length) return;
        if (children.length) children.push({ type: "text", value: " · " });
        if (!index) {
          children.push({ type: "strong", children: cell.children });
          return;
        }
        if (head.children[index]?.children.length && head.children.length > 2) {
          children.push(...head.children[index].children, { type: "text", value: " " });
        }
        children.push(...cell.children);
      });
      return { type: "listItem", children: [{ type: "paragraph", children }] };
    })
  };
}

export function readableTables() {
  function walk(node) {
    if (node.type === "table") return tableToList(node);
    if (node.children) node.children = node.children.map(walk);
    return node;
  }
  return walk;
}
