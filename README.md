<div align="center">

<img src="web/public/icon.png" width="72" alt="QQ Farm Bot 农场图标">

# QQ Farm Bot

**把日常农活交给小帮手，给每一次丰收留点期待。**

多账号管理 · 日常农活 · 作物图鉴 · Web 控制面板

<kbd>🌱 Node.js 20.19+</kbd> &nbsp; <kbd>📦 pnpm 10</kbd> &nbsp; <kbd>💚 Vue 3</kbd> &nbsp; <kbd>🐳 Docker Compose</kbd>

<br><br>
<img src="web/public/activity/star-festival/star-farm.png" width="320" alt="农场主题插画：绿植环绕的小屋与庭院">

[🌾 看看功能](#功能) · [🤖 AI 安装](#ai安装) · [🚜 源码部署](#源码部署) · [🐳 Docker 部署](#docker-部署) · [🔑 账号登录](#账号登录) · [📖 使用文档](#文档)

</div>

> [!WARNING]
> 本项目仅供学习和研究。自动化操作可能违反游戏服务条款，账号限制、数据丢失等风险由使用者自行承担。请勿用于商业运营、破坏游戏公平性或其他违法违规用途。

> [!IMPORTANT]
> 首次启动会创建默认管理员 `admin` / `admin`，Web 面板默认端口 `3007`。登录后请立即修改密码，不要把未加防护的管理端口直接暴露到公网。

基于 Node.js 的 QQ 农场自动化工具：TypeScript 后端直接对接游戏 WebSocket 与 Protobuf 协议，Vue 3 单页面板兼顾桌面与移动端。账号、策略、日志和数据都保存在本机，不依赖任何第三方托管服务。

<a name="功能"></a>

## 🌾 能做什么

<table>
<tr>
<td align="center" width="33%">
<img src="core/src/gameConfig/seed_images_named/10007_浇水_icon_watering.png" height="64" alt="浇水壶图标">
<br><br><b>🌱 打理日常农活</b>
<p>收获、种植、浇水、除草、除虫<br>自动施肥、批量操作与多种种植策略</p>
</td>
<td align="center" width="33%">
<img src="core/src/gameConfig/seed_images_named/42254.png" height="64" alt="作物图鉴图标">
<br><br><b>🌻 认识每株作物</b>
<p>作物图鉴、超变图鉴与土地状态<br>等级、进度、收藏与属性加成一目了然</p>
</td>
<td align="center" width="33%">
<img src="web/public/activity/star-festival/star-token.png" height="64" alt="活动道具图标">
<br><br><b>🎉 看看任务与活动</b>
<p>任务、商城、背包与已适配活动<br>奖励预览、领取和兑换都能操作</p>
</td>
</tr>
</table>

- 👨‍🌾 **照看多座农场**：账号独立运行、分别配置策略与间隔，支持启停、状态监控、实时日志和下线提醒。
- 🤝 **串门与帮忙**：自动拜访好友、帮忙与偷菜，支持好友黑名单、安静时段和互动经验上限。
- 🎒 **背包与交易**：查看和使用背包物品，浏览商城限购与折扣并执行购买。
- ⚙️ **Web 控制面板**：概览、个人、活动、好友、分析、商城与设置等页面，Socket.IO 实时状态，桌面与移动端均已适配。

活动支持随游戏更新而变化，部分活动仅提供只读展示；可用的领取与兑换操作以面板为准。

<a name="ai安装"></a>

## 🤖 让 AI 帮你安装

不想逐项配置？把下面这段话发给能操作本机终端的 AI 助手（Claude Code、Codex、Cursor、WorkBuddy 等），让它先读仓库里的说明，再完成安装和验证：

```text
请帮我在当前机器安装 GitHub 项目 602832789/qq-farm-bot。

先克隆仓库，阅读根目录 README.md 与 AGENTS.md，按「源码部署」章节执行：
1. 检查 Node.js >= 20.19、pnpm 10.x，缺失时用 corepack enable 启用；
2. 执行 pnpm install 与 pnpm build:web；
3. 后台常驻启动：Linux/macOS 用 bash ./start.sh，Windows 用 start.bat；
   确认 3007 端口已监听、日志无报错；
4. 告诉我访问地址、进程怎么停、运行数据存在哪个目录；
5. 提醒我首次登录用 admin / admin，并在面板里改掉默认密码。

注意：不要删除仓库根目录的 .npmrc（node-linker=hoisted），
否则 core 的 tsc 会因 TS2742 无法推断类型而构建失败。
```

助手会复用已有依赖和构建产物，只重建缺失或过期的部分；修改密码、微信扫码和账号登录仍由你在面板里完成。

<a name="源码部署"></a>

## 🚜 源码部署

需要 Node.js 20.19+、Git 和 pnpm 10（本项目锁定 `10.30.2`），推荐 Node.js 24 LTS 或 22 LTS。

> [!NOTE]
> 本仓库是私密仓库，clone 与 pull 都需要认证：SSH 用 `git@github.com:602832789/qq-farm-bot.git`（需先配好密钥）；走 HTTPS 则在提示时填写个人访问令牌（PAT，需 `repo` 读权限）。

```bash
git clone git@github.com:602832789/qq-farm-bot.git
cd qq-farm-bot

corepack enable
corepack prepare pnpm@10.30.2 --activate
pnpm install
pnpm build:web
pnpm dev:core
```

启动后访问 `http://localhost:3007`，用 `admin` / `admin` 登录。

| 场景 | 做法 |
| --- | --- |
| 后台常驻（Linux / macOS） | `bash ./start.sh`，日志 `tail -f app_dev.log`，停止 `bash ./stop.sh` |
| 后台常驻（Windows） | 双击 `start.bat`，用 `stop.bat` 停止 |
| 完整重建 | `bash ./start.sh --rebuild` |
| 开发模式 | 两个终端分别跑 `pnpm dev:web` 与 `pnpm dev:core` |
| 免装 Node.js | 从 [Releases](https://github.com/602832789/qq-farm-bot/releases)（仅仓库成员可见）下载二进制，或执行 `pnpm package:release` 自行构建 |

`pnpm dev:core` 只启动后端，需先构建一次前端；`pnpm dev` 会先构建前端再启动后端。更新时先停服务，`git pull --ff-only` 后重新执行 `pnpm install` 与 `pnpm build:web`。

> [!TIP]
> 根目录 `.npmrc` 的 `node-linker=hoisted` 让 `node_modules` 使用扁平布局。删除后 `tsc` 会因 TS2742 无法推断 Express 类型而中断 `core` 构建，请保留它。

<a name="docker-部署"></a>

## 🐳 Docker 部署

需要 Git 和 Docker Compose。

```bash
git clone git@github.com:602832789/qq-farm-bot.git
cd qq-farm-bot
docker compose up -d --build
```

启动后访问 `http://localhost:3007`，用 `admin` / `admin` 登录，并立即修改默认密码。

| 项目 | 位置 |
| --- | --- |
| 管理面板 | 端口 `3007`，由根目录 `.env` 的 `PORT` 控制宿主机映射 |
| 持久化数据 | `qq-farm-data` 命名卷（容器内 `/app/core/data`） |
| 运行日志 | `qq-farm-logs` 命名卷 |

常用操作：

```bash
docker compose ps          # 查看运行状态
docker compose logs -f     # 查看实时日志
docker compose down        # 停止并移除容器
```

`docker compose down` 不会删除命名卷；加 `-v` 会连账号数据一起删掉，请勿使用。备份与迁移见[数据与备份](#数据)。

QQ 扫码登录所需的 NapCat 服务默认不随 Compose 启动，需要时用 `napcat/Dockerfile` 自行构建。其余环境变量、构建参数与镜像细节见 [详细参考](docs/detailed-reference.md#部署细节)。

<a name="账号登录"></a>

## 🔑 账号登录

1. 打开面板，用 `admin` / `admin` 登录，先到「设置 → 系统设置」修改管理员密码。
2. 在「添加账号」选择登录方式，配置种植、自动化与好友策略。
3. 启动账号，在概览页确认连接状态、农场数据和实时日志。

| 方式 | 说明 |
| --- | --- |
| 抓包 Code | 填入游戏 Code，或粘贴包含 Code 的 WebSocket 地址 |
| 微信扫码 | 面板内直接扫码授权，无需另行部署扫码服务 |
| QQ 扫码 | 需自建 [qq-miniapp-auth](https://github.com/liyangpengs/qq-miniapp-auth) 服务，并在登录设置里填写地址与接口签名 |

Code 有时效性，登录失败时先重新获取或重新扫码。QQ 扫码的 NapCat 容器与凭据存放说明见 [详细参考](docs/detailed-reference.md#账号登录细节)。

<a name="命令"></a>

## 🛠️ 常用命令

| 命令 | 用途 |
| --- | --- |
| `pnpm dev:core` | 启动后端和已构建的面板 |
| `pnpm dev:web` | 启动前端开发服务器 |
| `pnpm build:web` | 构建前端 |
| `pnpm lint` | 检查并自动修复前后端代码 |
| `pnpm -C core test` | 编译并运行后端测试 |
| `pnpm typecheck:web` | 前端类型检查 |

完整的构建、打包、清理与抓包分析命令见 [详细参考](docs/detailed-reference.md#开发命令)。

<a name="数据"></a>

## 🧺 数据与备份

| 运行方式 | 数据位置 |
| --- | --- |
| 源码运行 | `core/data/` |
| 二进制运行 | 可执行文件同级的 `data/` |
| Docker | `qq-farm-data` 命名卷 |

升级或迁移前先停止服务，备份整个数据目录或命名卷；不要只复制单个 JSON 文件，也不要把数据目录、`.env`、日志或密钥提交到公开仓库。

<a name="文档"></a>

## 📖 继续逛逛

- [详细参考](docs/detailed-reference.md) —— 环境变量、策略与施肥模式、项目结构、全部开发命令、来源与许可
- [新活动自研手册](docs/new-activity-playbook.md) —— 从抓包到上线的完整流程：素材、协议、后端、前端与例行体检
- [专题文档索引](docs/README.md) —— 协议研究、活动实现与工具说明
- [仓库约定与 AI 安装指南](AGENTS.md)
- [更新记录](docs/CHANGELOG.md)

本项目沿用 [PolyForm Noncommercial License 1.0.0](LICENSE)，仅限非商业用途；使用前请阅读 [免责声明](docs/detailed-reference.md#免责声明)。

---

<div align="center">

<img src="core/src/gameConfig/seed_images_named/1001_金币_golds.png" height="44" alt="金币图标"> &nbsp;
<img src="core/src/gameConfig/seed_images_named/10001_收获_icon_harvest.png" height="44" alt="收获图标"> &nbsp;
<img src="core/src/gameConfig/seed_images_named/41435.png" height="44" alt="作物果实图标">

**一块小田，一点期待。🌿**

感谢所有上游开源项目与参与反馈的使用者。如果觉得有用，欢迎点一个 Star。

</div>
