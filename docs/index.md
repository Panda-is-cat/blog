---
title: 首页
description: 一个基于 Zensical 0.1.7 的博客模板，自动展示文章元数据并集成 Giscus 评论。
comment: true
---

# 你好，欢迎来到 Panda's Blog 👋

这是一个基于 [Zensical](https://zensical.org/) **0.1.7** 的博客模板，开箱即用：

- 每个页面顶部自动展示当前 Markdown 文档的 front matter 元数据，`comment` 开关不会被展示。
- 页面底部集成 [Giscus](https://giscus.app/) 评论区，评论保存在 GitHub Discussions 中。
- 推送到 `main` 分支后，由 GitHub Actions 自动构建并部署到 GitHub Pages。
- 文件放在 `docs/blog/posts/` 里就会成为一篇博客文章，支持摘要、作者、分类和标签。

[阅读博客](blog/index.md){ .md-button .md-button--primary }
[查看使用说明](about.md){ .md-button }

## 最近写了什么

博客文章会按时间倒序出现在[博客首页](blog/index.md)。你可以在页面顶部看到文章的原始元数据，例如标题、日期、作者、分类和标签；也可以在页面底部留下评论。

!!! tip "写一篇新文章"
    把 [`templates/post.md`](https://github.com/Panda-is-cat/blog/blob/main/templates/post.md) 复制到 `docs/blog/posts/`，修改标题、日期和正文即可。别忘了保留 `comment: true`，这样页面底部才会显示评论区。
