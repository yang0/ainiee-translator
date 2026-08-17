# ainiee-translator

> 基于 [AiNiee](https://github.com/NEKOparapa/AiNiee) 核心翻译方法论构建的 Antigravity Skill。用于高保真翻译 AI 工作流、长文与技术实操 Markdown 文档。

## 🌟 特性

* 🚀 **Agent 原生运行**：无需配置 API Key，无需额外开启后台进程，直接调用 Agent 自身大模型推理能力或子 Agent 翻译；
* 🛡️ **100% 格式保真**：完整保留 YAML Frontmatter、图片链接 `![alt](url)`、代码块、`---` 章节分割线；
* 🎯 **AI 专有词与 Prompt 保护**：Prompt 英文参数原文保留，运镜术语（Tracking / Arc Shot / POV）精准本地化；
* 🧩 **智能章节分块**：支持对超长技术实操文章进行平滑分块与上下文对齐。

## 📁 目录结构

```
ainiee-translator/
├── SKILL.md                 # Antigravity Skill 主定义文件
├── prompts/                 # AiNiee 核心提示词与保护规则
│   ├── system_common_zh.md  # 通用翻译系统提示词
│   ├── system_cot_zh.md     # CoT 三步推理提示词
│   └── workflow_rules.md    # 自媒体工作流与运镜术语规则
├── scripts/
│   └── chunker.mjs          # Markdown 解析与分块辅助工具
├── bin/
│   └── ainiee-translator.mjs # 命令行接口 (CLI)
└── package.json
```

## 🛠️ CLI 命令速查

```bash
# 校验 Markdown 文档结构与媒体完整度
node bin/ainiee-translator.mjs validate <path_to_file.md>

# 智能分块分析
node bin/ainiee-translator.mjs chunk <path_to_file.md>

# 扫描指定目录下待翻译文章
node bin/ainiee-translator.mjs scan <dir_path>
```

## 📄 开源许可

[MIT License](LICENSE)
