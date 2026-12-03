---
title: Fuwari UI 设计风格（管理后台 / 工具页 / 嵌入式 Web UI）
category: design-system
tags: [ui, fuwari, oklch, dashboard, light-dark]
reference: https://blog.aclgh.top/
updated: 2026-12-03
---

## 适用场景
- **适用**：个人管理后台、设备控制面板、运维监控页、效率工具站、嵌入式单页 Web UI（如 ESP32 / 路由器 / NAS 控制页）
- **不适用**：有严格既有品牌 VI 规范的企业 B 端系统、强拟物或重霓虹赛博风展示页

## Prompt（右上角一键复制）
````text
请严格按照 Fuwari（Astro Fuwari / blog.aclgh.top）视觉设计规范，构建或重构 {{目标页面或项目}}（技术栈：{{技术栈}}，默认主色相 --hue: {{主色相}}）。

一、核心设计令牌（OKLCH + 单色相参数化）
1. 通过单一 CSS 变量 `--hue`（默认 `130` 抹茶绿，支持 0–360 动态调节）驱动全站色彩，提供浅色 `:root`（默认）与深色 `:root.dark` 双主题：
   - 浅色 `:root`：
     - `--primary: oklch(0.70 0.14 var(--hue))`
     - `--primary-strong: oklch(0.60 0.14 var(--hue))`（浅色模式下实心按钮/激活卡片背景，保证白字高对比度）
     - `--primary-strong-hover: oklch(0.54 0.14 var(--hue))`
     - `--page-bg: oklch(0.95 0.01 var(--hue))`
     - `--card-bg: #ffffff`；`--float-panel-bg: #ffffff`
     - `--btn-content: oklch(0.55 0.12 var(--hue))`
     - `--btn-regular-bg: oklch(0.95 0.025 var(--hue))`（hover `0.90 0.05`，active `0.85 0.08`）
     - `--btn-plain-bg-hover: oklch(0.95 0.025 var(--hue))`
     - `--codeblock-bg: oklch(0.20 0.015 var(--hue))`（代码框、终端或深色预览区在浅色模式下也保持深色底）
     - `--line-divider: rgba(0,0,0,0.08)`；文字层级 `--text-90 / --text-75 / --text-50 / --text-30`
     - `--float-shadow: 0 20px 25px -5px rgba(0,0,0,0.10), 0 8px 10px -6px rgba(0,0,0,0.10)`
   - 深色 `:root.dark`：
     - `--primary: oklch(0.75 0.14 var(--hue))`；`--primary-strong: oklch(0.75 0.14 var(--hue))`
     - `--page-bg: oklch(0.16 0.014 var(--hue))`；`--card-bg: oklch(0.23 0.015 var(--hue))`；`--float-panel-bg: oklch(0.19 0.015 var(--hue))`
     - `--btn-content: oklch(0.75 0.10 var(--hue))`
     - `--btn-regular-bg: oklch(0.33 0.035 var(--hue))`（hover `0.38 0.04`，active `0.43 0.045`）
     - `--deep-text: oklch(0.25 0.02 var(--hue))`（深色模式下实心高亮按钮文字颜色）
     - `--line-divider: rgba(255,255,255,0.08)`；`--float-shadow: none`

二、表面质感、圆角与字体
1. 卡片 `.card-base` 必须**无边框（border: none）、无投影（box-shadow: none）**、圆角 `1rem`（16px），仅依靠 `--card-bg` 与 `--page-bg` 的明度差区分层级。
2. 阴影仅用于悬浮弹出面板 `.float-panel`（且深色模式下移除阴影改用 `--line-divider` 细线）。
3. 字体栈：无衬线优先 `Roboto, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", system-ui, sans-serif`；数值/IP/指标/代码使用等宽字体 + `font-variant-numeric: tabular-nums`。

三、页面结构与招牌组件
1. **顶部横幅 + 贴边导航栏**：
   - 全宽日/夜风格风景或氛围横幅（桌面高约 200px，移动端约 135px）。
   - `#navbar`（`max-width: 75rem`、`height: 4.5rem`）紧贴页面顶部、仅保留底部 `1rem` 圆角，包含：左侧品牌按钮、中间导航链接、右侧状态芯片 + 主题色滑块弹窗（0–360 彩虹滑块 + 重置为 130）+ 明暗模式弹窗（浅色 / 深色 / 跟随系统）。
2. **双栏重叠主网格 `#main-grid`**：
   - `max-width: 75rem`，负顶部外边距（如 `-48px`）自然压在横幅下沿之上；`17.5rem` 左侧边栏 + 自适应主内容区（`gap: 1rem`），`< 960px` 折叠为单列。
   - **侧边栏**：概览卡片（圆角展示图 + 居中标题 + `20px×4px` 主色短横条 + 副标题 + 快捷圆形/方形操作按钮）、遥测指标列表（hover 缩进 + 右侧浅色等宽数值胶囊）、控制/筛选卡片。
   - **主栏卡片**：所有卡片/模块标题左侧放置标志性的 **`4px` 宽圆角竖向主色条**；标题下方用 `32×32px` 圆角浅色底图标方块（`.meta-icon`）配元信息条与 `--line-divider` 底部分隔线。
3. **按钮与微交互**：
   - `.btn-plain.scale-animation`：使用 `::before` 伪元素在 hover 时从 `scale(0.85)` 展开到 `scale(1)`，点击时 `scale(0.95)`。
   - `.btn-regular`：浅色相底 + `--btn-content` 文字，用于次级操作、标签、快捷网格按钮；选中/主操作切换为 `.btn-solid` / `.active`。
   - 卡片支持轻量错峰上浮入场动效（`fade-in-up`, `0.3s`），过渡统一使用 `0.15s cubic-bezier(0.4, 0, 0.2, 1)`。
4. **防闪烁与资源独立**：
   - 在 `<head>` 最前方注入轻量同步脚本读取 `localStorage` 并提前写入 `.dark` 与 `--hue`，避免刷新闪烁。
   - 不依赖外部不可控 CDN；图标优先内联简洁 SVG。
````

## 参数说明
- `{{目标页面或项目}}`：需要创建或重构的后台页面、面板名称或仓库路径
- `{{技术栈}}`：如 `原生单页 HTML`、`React + Vite`、`Vue 3`、`Next.js`
- `{{主色相}}`：默认 `130`（抹茶绿），常用参考：`210`（海盐蓝）、`270`（淡紫）、`350`（樱花粉）

## 避坑与校验要点
1. **浅色模式实心按钮对比度**：`oklch(0.70 0.14 130)` 直接配白字偏亮，务必定义 `--primary-strong: oklch(0.60 0.14 var(--hue))` 用于实心按钮/激活态。
2. **JS 动态状态不要覆盖基础类名**：切换激活态请用 `el.classList.toggle("active", cond)`，不要直接 `el.className = "active"`。
3. **色相 `0` 的边界处理**：读取 `--hue` 时用 `Number.isNaN(...)` 判断，避免 `0 || 130` 把红色色相 `0` 重置成 `130`。
4. **弹窗防裁剪**：`.card-base` 通常带 `overflow: hidden`，悬浮菜单 `.float-panel` 不要直接放在会被裁剪的容器内部。
5. **移动端与双主题验收**：需同时验证 `1440×900` 与 `390×844` 无横向溢出，并在浅色/深色两种模式下逐一检查输入框、开关、图标与分隔线对比度。
