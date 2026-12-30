# 新增文章说明（纯 HTML 维护模板）

1. 复制 `article-template.html` 到目标栏目目录（例如 `blog/my-post.html` 或 `nodes/my-guide.html`）。
2. 修改 `<title>`、`meta description`、`canonical`、正文标题、日期与内容。
3. **路径规范**：所有 `href` 与 `src` 严禁以 `/` 开头。
   - 根目录页面引用：`css/style.css`、`js/main.js`、`images/xxx.svg`、`nodes/index.html`
   - 一级子目录页面引用：`../css/style.css`、`../js/main.js`、`../images/xxx.svg`、`../index.html`
4. 新增文章后，同步在以下位置补充一条记录：
   - 对应栏目的 `index.html`
   - `js/search.js` 中的 `INDEX` 数组
   - `sitemap.xml` 与 `llms.txt`
