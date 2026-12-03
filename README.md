# aclgh's prompts

个人维护的 AI 提示词、设计系统与 Agent Skill 仓库。之后遇到好的设计风格都会保留下来，毕竟这玩意放着让大模型自己生成太神秘了。

也许还会有一些文生图/文生视频的也说不定(?

下文均是ai slop ww

核心理念是 **「一套仓库，两种用法」**：
1. **GitHub / 网页端直接复制**：每条提示词的正文都放在独立代码块中，在 GitHub 页面右上角可一键复制给 ChatGPT / Claude / Gemini 等任意模型使用。
2. **本机 Coding Agent 自动加载**：`skills/` 目录遵循 Antigravity / Agent Skill 标准，执行 `./scripts/sync.sh` 即可软链接到本机配置目录，跨设备 `git pull` 即用。

---

## 目录索引

| 分类 | 名称 | 用途说明 | 入口 |
| :--- | :--- | :--- | :--- |
| Design System | **Fuwari UI** | 源于 （Astro Fuwari）的清新抹茶绿 OKLCH 视觉体系，适合管理后台、工具站与嵌入式 Web UI | [PROMPT.md](./design-systems/fuwari/PROMPT.md) · [tokens.css](./design-systems/fuwari/tokens.css) · [starter.html](./design-systems/fuwari/starter.html) |
| Agent Skill | **fuwari-ui** | 可由 Antigravity / Agent 按需自动加载的 Fuwari UI 工程规范与配套样式 | [SKILL.md](./skills/fuwari-ui/SKILL.md) |
| Template | **Prompt 模板** | 新增单次任务提示词的标准 Markdown 模板 | [TEMPLATE.md](./prompts/TEMPLATE.md) |
| Template | **Rule 模板** | 新项目 `GEMINI.md` / `AGENTS.md` 规则片段模板 | [TEMPLATE.md](./rules/TEMPLATE.md) |

---

## 仓库结构

```text
ai-prompts/
├── README.md                 # 总目录与使用指南
├── design-systems/           # 含配色代码与预览模板的完整视觉资产
│   └── fuwari/
│       ├── PROMPT.md         # 一键复制的提示词
│       ├── tokens.css        # OKLCH 变量与基础组件样式
│       ├── theme.js          # 无依赖明暗模式与色相切换脚本
│       └── starter.html      # 零外部依赖管理后台单页模板
├── prompts/                  # 按场景分类的单次任务提示词（coding / writing / research）
│   └── TEMPLATE.md
├── skills/                   # 符合 Agent Skill 规范的可自动加载技能包
│   └── fuwari-ui/
│       ├── SKILL.md
│       └── resources/
├── rules/                    # 项目级 GEMINI.md / AGENTS.md 规范片段
│   └── TEMPLATE.md
└── scripts/
    └── sync.sh               # 一键软链接 skills/* 到本机 Agent 目录
```



---

## 提示词编写规范

新增内容建议遵守以下约定，保证半年后依然顺手：
1. 统一使用 YAML Frontmatter 标注 `title`、`category`、`tags`、`updated`。
2. 真正发给 AI 的正文放入独立围栏代码块（```` ```text ... ``` ````），变量统一用 `{{变量名}}` 标记。
3. 多写出「硬性指标」（具体色值、圆角、响应式断点、校验命令）和「避坑清单」，少用模糊形容词。
4. **严禁提交敏感信息**：不要在仓库内写入密码、Token、API Key 或真实内网配置。

---

## 本地同步与 GitHub 推送

### 1. 同步 Skills 到本机 Agent
```bash
./scripts/sync.sh            # 软链接 skills/* 到 ~/.gemini/config/skills/（以及 ~/.agents/skills/）
./scripts/sync.sh --dry-run  # 仅预览将执行的操作，不改动文件
./scripts/sync.sh --uninstall
```

### 2. 关联并推送到 GitHub
在 GitHub 创建空仓库（例如 `ai-prompts`）后执行：
```bash
git remote add origin git@github.com:<你的用户名>/ai-prompts.git
git push -u origin main
```
