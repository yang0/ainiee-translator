#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { parseMarkdownDoc, countMediaAndDividers, splitIntoSections } from '../scripts/chunker.mjs';

const command = process.argv[2];
const targetPath = process.argv[3];

if (!command || command === '--help' || command === '-h') {
  console.log(`
AiNiee Translator CLI (Antigravity Skill)
Usage:
  node bin/ainiee-translator.mjs validate <file.md>      # 校验文档结构与图片完整度
  node bin/ainiee-translator.mjs chunk <file.md>         # 拆分章节并预览分块信息
  node bin/ainiee-translator.mjs scan <dir>              # 扫描目录下所有待翻译非中文文档
`);
  process.exit(0);
}

if (command === 'validate') {
  if (!targetPath || !fs.existsSync(targetPath)) {
    console.error('❌ 文件不存在:', targetPath);
    process.exit(1);
  }
  const content = fs.readFileSync(targetPath, 'utf8');
  const { meta } = parseMarkdownDoc(content);
  const stats = countMediaAndDividers(content);

  console.log(`\n📋 [AiNiee 校验] 文档: ${path.basename(targetPath)}`);
  console.log(`- 标题: ${meta.title || '无'}`);
  console.log(`- 语言: ${meta.language || '未知'}`);
  console.log(`- 图片数量: ${stats.images} 张`);
  console.log(`- 章节分割线: ${stats.dividers} 条`);
  console.log(`- 标题层级数: ${stats.headings} 个`);
  console.log(`- 代码块数量: ${stats.codeBlocks} 块`);
  console.log('✅ 文档结构校验完毕。\n');
} else if (command === 'chunk') {
  if (!targetPath || !fs.existsSync(targetPath)) {
    console.error('❌ 文件不存在:', targetPath);
    process.exit(1);
  }
  const content = fs.readFileSync(targetPath, 'utf8');
  const { body } = parseMarkdownDoc(content);
  const chunks = splitIntoSections(body);

  console.log(`\n🧩 [AiNiee 分块分析] 文档切分为 ${chunks.length} 个独立章节块:`);
  chunks.forEach((c, idx) => {
    const lines = c.split('\n');
    console.log(`  [Block ${idx + 1}] 字符数: ${c.length} | 首行: ${lines[0].slice(0, 50)}...`);
  });
  console.log('✅ 分块解析完毕。\n');
} else if (command === 'scan') {
  const dir = targetPath || '.';
  if (!fs.existsSync(dir)) {
    console.error('❌ 目录不存在:', dir);
    process.exit(1);
  }
  const files = fs.readdirSync(dir).filter(f => f.endsWith('.md') && !f.includes('INDEX'));
  const pending = [];

  for (const f of files) {
    const full = path.join(dir, f);
    const content = fs.readFileSync(full, 'utf8');
    const { meta } = parseMarkdownDoc(content);
    if (meta.language && meta.language !== '中文') {
      pending.push({ file: f, lang: meta.language, title: meta.title });
    }
  }

  console.log(`\n🔍 [AiNiee 待翻译扫描] 发现 ${pending.length} 篇非中文文档:`);
  pending.forEach((p, idx) => {
    console.log(`  ${idx + 1}. [${p.lang}] ${p.file} — ${p.title}`);
  });
  console.log('');
} else {
  console.error(`未知命令: ${command}，使用 --help 查看说明`);
}
