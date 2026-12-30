# clashpro.blog — 纯 HTML + 原生 CSS 静态网站

零构建器、零外部框架、秒开加载的「机场节点 / clash推荐与节点推荐」纯静态网站。所有 CSS、JS、图片与站内跳转链接均严格使用**标准相对路径**（不含任何以 `/` 开头的根绝对路径），支持：

- **本地直接双击打开**（`file://` 协议完美加载样式、图片、菜单、筛选、排序与本地搜索）
- **直接上传部署**至 Cloudflare Pages、Vercel、Netlify、GitHub Pages 或 Nginx（无需执行任何 build 命令）

## 目录结构

```text
clashpro.blog/
├── index.html                           # 首页
├── about.html                           # 关于我们
├── contact.html                         # 联系我们
├── privacy.html                         # 隐私说明
├── search.html                          # 站内搜索（离线 file:// 可直接运行）
├── 404.html                             # 404 页面
├── robots.txt                           # 爬虫规则
├── sitemap.xml                          # XML 站点地图
├── llms.txt                             # 生成式搜索（GEO）站点索引
├── css/style.css                        # 原生轻量 CSS（全站设计系统与响应式布局）
├── js/main.js                           # 极简原生 JS（移动端菜单 / 筛选 / 排序）
├── js/search.js                         # 极简本地搜索（内嵌索引，无网络请求）
├── images/                              # 图标、OG 图与栏目配图
├── nodes/                               # 节点推荐（index.html + 指南文章）
├── airports/                            # 机场推荐（index.html + 参数档案）
├── rankings/                            # 机场排行（index.html）
├── reviews/                             # 机场测评（index.html + 测评文章）
├── wiki/                                # 知识库（index.html + 基础词条）
├── tutorials/                           # 使用教程（index.html + 步骤教程）
├── blog/                                # 博客文章（index.html + 专栏文章）
└── templates/                           # 纯 HTML 文章新增模板与维护说明
```

## 路径规范

全站严格禁止以 `/` 开头的根绝对路径：

- **根目录页面**（如 `index.html`、`about.html`）：
  - 资源：`css/style.css`、`js/main.js`、`images/favicon.svg`
  - 跳转：`nodes/index.html`、`airports/index.html`、`search.html`
- **一级子目录页面**（如 `nodes/index.html`、`blog/xxx.html`）：
  - 资源：`../css/style.css`、`../js/main.js`、`../images/favicon.svg`
  - 跳转：`../index.html`、`../rankings/index.html`、`index.html`

> 注：`<link rel="canonical">`、`og:url`、`og:image` 与 JSON-LD 中的 URL 按搜索规范使用完整 `https://clashpro.blog/...` 地址，不影响本地 `file://` 加载。

## 栏目与页面路径

| 栏目 / 页面 | 相对路径 |
| --- | --- |
| 首页 | `index.html` |
| 节点推荐 | `nodes/index.html`、`nodes/*.html` |
| 机场推荐 | `airports/index.html`、`airports/*.html` |
| 机场排行 | `rankings/index.html` |
| 机场测评 | `reviews/index.html`、`reviews/*.html` |
| 知识库 | `wiki/index.html`、`wiki/*.html` |
| 使用教程 | `tutorials/index.html`、`tutorials/*.html` |
| 博客文章 | `blog/index.html`、`blog/*.html` |
| 关于 / 联系 / 隐私 | `about.html`、`contact.html`、`privacy.html` |
| 站内搜索 / 404 | `search.html`、`404.html` |

## 本地预览与上线部署

- **本地预览**：直接双击根目录 `index.html` 即可用浏览器完整浏览与测试跳转。
- **Cloudflare Pages / Netlify / Vercel**：直接上传或连接仓库，留空构建命令，发布目录设为 `.`（根目录），绑定域名 `clashpro.blog`。
- **Nginx**：将整个文件夹上传至站点根目录（如 `/var/www/clashpro.blog`），配置 `index index.html;` 与 `error_page 404 /404.html;` 并启用 HTTPS。

## 上线前待补充清单

- [x] 已将联系邮箱更新为 `xintangtang888@gmail.com` 并补充 Telegram `@xintangtang`。
- [ ] 将 `airports/*.html`、`rankings/index.html` 中的示例服务数据替换为实际核验信息，并移除示例提示框。
- [ ] 将 `reviews/*.html` 中的测评模板替换为真实测试环境、体验记录与截图。
- [ ] 域名上线后，在 Google Search Console 与 Bing Webmaster Tools 提交 `https://clashpro.blog/sitemap.xml`。
