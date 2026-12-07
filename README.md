# dsh-heihua-awakening · 黑化觉醒皮肤

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
![DSH](https://img.shields.io/badge/DSH-0.2.1--rc.5-blue)
![dependencies](https://img.shields.io/badge/dependencies-0-brightgreen)

一个 DeepSeek Harness（DSH）会话界面皮肤：暖黑 / 咖啡色系，静态「恶魔鲸鱼」作为对话区底层图案，磨砂玻璃隔离，文字清晰。

纯展示层插件 —— 不改任何服务、不占任何 slot、**零依赖**，开关式启用，关闭即还原。

![黑化觉醒](assets/dsh-awakening-logo.png)

## 效果

![黑化觉醒 · 实机界面](assets/dsh-awakening-preview.png)

- **统一深色调**：会话区、输入框、底部栏统一为 `#1a1518`，消除上下色差分界；侧栏保留 DSH 原生深灰，整体是克制的暖黑咖啡色。
- **静态恶魔鱼底图**：严格抠图的透明鲸鱼（深色鲸体 + 橙裂纹 + 红眼），作为对话消息**底层图案**居中偏右放置，固定在视口、不随消息滚动、不覆盖文字。
- **磨砂隔离**：鱼上叠半透明蒙层，只透出淡淡轮廓，保证对话文字阅读体验。
- **辅助氛围**：黑化配色的强调色（橙红 `#ff5a24`）、亮色文字 token、弹层深色化、输入框热粒子（发送消息时迸发光影）。
- **静态**：鱼**不带**游动 / 呼吸 / 闪烁动画，是安静的静态背景。

## 快捷键

| 操作 | 效果 |
| --- | --- |
| `Ctrl + Alt + D` | 开 / 关皮肤 |
| `Ctrl + Alt + I` | 循环强度：低 / 标准 / 最强 |

状态存浏览器 `localStorage`，重启保持，默认开启。

## 安装

### 方式 A：一句话让 AI 自己装（推荐）

把仓库地址 + 下面这段话，丢给任意能执行命令的 AI（在 DSH 会话里最合适）：

> 请从这个仓库安装 DSH 插件：`https://github.com/web-Josson/dsh-heihua-awakening`
> 先 `git clone` 到固定目录（如 `%USERPROFILE%\.dsh\plugins\dsh-heihua-awakening`），
> 再执行 `dsh plugin --profile desktop add link:<该目录>`（web 版用 `--profile web`）。
> 装之前先核对当前 profile 是否已装同名插件，不要覆盖我的配置；装完告诉我结果和是否需要重启。

AI 可以直接读仓库里的 [`AI_INSTALL.md`](AI_INSTALL.md)，那里面有完整提示词和判断规则。

### 方式 B：命令行（clone + link）

```bash
git clone https://github.com/web-Josson/dsh-heihua-awakening.git "%USERPROFILE%\.dsh\plugins\dsh-heihua-awakening"

# 桌面端：先完全退出桌面端（含托盘）
dsh plugin --profile desktop add link:%USERPROFILE%\.dsh\plugins\dsh-heihua-awakening

# Web
dsh plugin --profile web add link:%USERPROFILE%\.dsh\plugins\dsh-heihua-awakening
```

`link:` 是软链，**目录之后不能移动 / 改名**；要挪位置，重新 `add link:` 一次。

### 方式 C：下载 ZIP 手动装

1. 下载本仓库 ZIP，解压到一个固定路径，例如 `D:\Plugins\dsh-heihua-awakening`。
2. 完全退出桌面端（含托盘）。
3. `dsh plugin --profile desktop add link:D:\Plugins\dsh-heihua-awakening`
4. 重新打开桌面端，`Ctrl+F5` 刷新。

装完在设置页确认皮肤生效；`Ctrl+Alt+D` 可开关。

> **装错 profile 的症状**：安装提示成功，但界面没变化。桌面端读的是 `desktop` profile，装到 `web` profile 等于没装。便携版的 `DSH_HOME` 在便携目录的 `home\` 下，需先设环境变量。

## 它怎么接进 DSH

纯 Cordis bundle 插件：

- `cordis.patch.yml` 只做一件事 —— 把本插件插入配置树（`id: heihua-awakening`）。不修改、不禁用、不重排任何既有 entry。
- **Host 半（`lib/index.js`）刻意留空**：不 provide 任何服务、不注册任何路由 / slot / Remote 命名空间。
- **Client 半（`lib/client.js`）** 在浏览器注入一组全局样式和一个带 `data-heihua-awakening` 标记的 DOM 层；所有 CSS 都挂在 `body[data-heihua-on]` 之下，`data-heihua-intensity` 控制强度。

所以它和别的插件不抢 slot、不抢路由，关掉即完全还原。

## 结构

```
dsh-heihua-awakening/
├── lib/
│   ├── index.js        Host 半：空实现，仅让 Loader 正常导入
│   └── client.js       浏览器半：样式表 + DOM 层 + 快捷键 + 状态持久化
├── assets/
│   ├── whale-devil-transparent.png  静态恶魔鱼透明底图（严格抠图）
│   ├── dsh-awakening-logo.png       Logo
│   └── whale-transparent.png        早期透明鲸鱼图（可选）
├── icon.png            插件列表图标
├── cordis.patch.yml    bundle patch
├── package.json
├── AI_INSTALL.md       给 AI 的安装指引
└── README.md
```

恶魔鱼底图以 base64 data URI 内嵌在 `lib/client.js` 里随皮肤加载（`assets/` 里的 PNG 是同源备份），因此不依赖额外的静态资源路由，装上就有图。

## 卸载

```bash
dsh plugin --profile desktop remove dsh-heihua-awakening
dsh plugin --profile web     remove dsh-heihua-awakening
```

再移除 profile `package.json` 里的依赖与 bundle 项、`node_modules\dsh-heihua-awakening` 链接即可。无残留、无全局副作用。配置只存在浏览器 `localStorage`，清掉对应 key 即完全还原。

## 许可

本插件代码 MIT，见 [LICENSE](LICENSE)。`assets/` 下图片为项目自有素材，随插件运行使用。
