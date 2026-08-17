import fs from 'node:fs';

export function parseMarkdownDoc(content) {
  const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!match) {
    return { frontmatter: '', meta: {}, body: content };
  }

  const rawMeta = match[1];
  const body = match[2];
  const meta = {};

  for (const line of rawMeta.split('\n')) {
    const kv = line.match(/^([a-zA-Z0-9_-]+):\s*(.*)$/);
    if (kv) {
      let val = kv[2].trim();
      if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
        val = val.slice(1, -1);
      }
      meta[kv[1]] = val;
    }
  }

  return {
    frontmatter: `---\n${rawMeta.trim()}\n---`,
    meta,
    body
  };
}

export function countMediaAndDividers(markdown) {
  const images = (markdown.match(/!\[.*?\]\(.*?\)/g) || []).length;
  const dividers = (markdown.match(/\n---\n/g) || []).length;
  const headings = (markdown.match(/^#{1,4}\s+.*$/gm) || []).length;
  const codeBlocks = (markdown.match(/```[\s\S]*?```/g) || []).length;

  return {
    images,
    dividers,
    headings,
    codeBlocks
  };
}

export function splitIntoSections(body, maxTokensPerChunk = 2500) {
  // 按二级标题 ## 切分，若某章节过长再按三级标题或段落拆分
  const lines = body.split('\n');
  const chunks = [];
  let currentChunk = [];
  let currentLen = 0;

  for (const line of lines) {
    if (line.startsWith('## ') && currentChunk.length > 0 && currentLen > 800) {
      chunks.push(currentChunk.join('\n'));
      currentChunk = [line];
      currentLen = line.length;
    } else {
      currentChunk.push(line);
      currentLen += line.length;
    }
  }

  if (currentChunk.length > 0) {
    chunks.push(currentChunk.join('\n'));
  }

  return chunks;
}
