export function parseMarkdown(content: string, filename: string) {
  // Extract title from filename (remove .md extension)
  const title = filename.replace(/\.md$/, '').replace(/[-_]/g, ' ');

  // Clean content
  let cleanedContent = content;

  // Remove frontmatter if present (YAML between --- markers)
  cleanedContent = cleanedContent.replace(/^---\n[\s\S]*?\n---\n/, '');

  // Remove the first h1 if it matches the title
  const h1Regex = /^#\s+(.+)$/m;
  const h1Match = cleanedContent.match(h1Regex);
  if (h1Match && h1Match[1].trim().toLowerCase() === title.toLowerCase()) {
    cleanedContent = cleanedContent.replace(h1Regex, '').trim();
  }

  return {
    title,
    content: cleanedContent.trim()
  };
}
