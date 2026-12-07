# AI 自助安装指引（把仓库地址丢给 AI 即可）

这份文件是给 AI 看的。用户只要把仓库地址（或压缩包）发给你，你按下面步骤就能自己完成安装。

仓库地址：`https://github.com/web-Josson/dsh-heihua-awakening`

## 给 AI 的提示词（用户直接复制）

```
请从这个仓库安装 DSH 插件：https://github.com/web-Josson/dsh-heihua-awakening
（DeepSeek Harness「黑化觉醒」会话界面皮肤）

你当前就运行在 DSH 里，按下面做：
1. 先读仓库里的 README.md / AI_INSTALL.md / package.json，确认这是 dsh-heihua-awakening 皮肤插件。
2. 判断当前运行形态：桌面端（Electron）用 desktop profile，dsh web 用 web profile。
3. 先核对当前 profile 的 package.json：是否已有 dsh-heihua-awakening；若有，报告其版本与来源，
   不要在不清楚的情况下覆盖用户数据或用户配置。
4. git clone 到固定目录（例如 %USERPROFILE%\.dsh\plugins\dsh-heihua-awakening），装完不要删，
   link: 指向的源目录需要长期存在。
5. 用宿主内置的 plugin_manager / 插件管理能力安装：
     dsh plugin --profile desktop add link:<clone 后的目录>
   （web 用 --profile web）。若 desktop profile 被 CLI 拒绝，改用宿主内置 plugin_manager，
   不要在 node_modules 里手动 npm install，也不要改 pnpm-lock.yaml。
6. 注意：desktop profile 由 Electron 进程加锁，安装前需完全退出桌面端（含托盘）。
7. 装完报告：装到哪个 profile、是否需要重启桌面端 / 刷新 dsh web。
   提醒我按 Ctrl+Alt+D 可开关皮肤、Ctrl+Alt+I 切换强度。
```

## AI 应遵循的判断

- **桌面端 profile**：默认 `%USERPROFILE%\.dsh\profiles\desktop`；便携版在 `<DSH_HOME>\profiles\desktop`。桌面端读的是 desktop profile，装到 web profile 会「界面上什么都没有」。
- **desktop 被 CLI 拒绝**：部分宿主明确拒绝 `dsh plugin --profile desktop`。这时用宿主内置 `plugin_manager`，不要绕过限制去手改宿主管理的 profile 文件。
- **不要手动改依赖**：本插件零依赖、零 `pnpm install`。不要在 `node_modules` 里手动装包，也不要改 `pnpm-lock.yaml`。
- **link 方式**：`link:` 是软链，源目录后续不能移动 / 重命名；移动了要重新 add。也可以先复制到固定目录再 link。
- **隔离性**：本插件不 provide / inject 任何服务、不占任何 slot / Remote 命名空间，所有 DOM 都带 `data-heihua-awakening` 标记，CSS 全在 `body[data-heihua-on]` 下，关闭即还原。与其它插件无冲突。

## 手动命令备查

```bash
git clone https://github.com/web-Josson/dsh-heihua-awakening.git "%USERPROFILE%\.dsh\plugins\dsh-heihua-awakening"

# 桌面端（先退出桌面端）
dsh plugin --profile desktop add link:%USERPROFILE%\.dsh\plugins\dsh-heihua-awakening

# Web
dsh plugin --profile web add link:%USERPROFILE%\.dsh\plugins\dsh-heihua-awakening

# 卸载
dsh plugin --profile desktop remove dsh-heihua-awakening
dsh plugin --profile web     remove dsh-heihua-awakening
```

装完按 `Ctrl+Alt+D` 开关皮肤；状态存在浏览器 `localStorage`，重启保持。
