---
title: 如何写一篇新文章
date: 2026-12-20
authors:
  - panda
categories:
  - 教程
tags:
  - Markdown
  - Front matter
description: 从新建文件到发布，一篇 Zensical 博客文章的完整流程。
comment: true
---

# 如何写一篇新文章

写文章非常简单：在 `docs/blog/posts/` 目录下新建一个 Markdown 文件，然后写好 front matter 和正文。

<!-- more -->

## 第一步：复制模板

仓库根目录的 `templates/post.md` 是文章模板。也可以直接在 `docs/blog/posts/` 新建文件：

```yaml
---
title: 我的新文章
date: 2026-12-22
authors:
  - panda
categories:
  - 生活
tags:
  - 随笔
description: 这是文章摘要，也会显示在页面顶部的元数据卡片里。
comment: true
---

# 我的新文章

正文……
```

## 第二步：写摘要

在正文合适的位置放一个 `<!-- more -->`，它前面的内容会作为博客列表中的摘要。没有分隔符时，整篇文章都会出现在列表里。

## 第三步：预览并发布

```bash
uv run zensical serve
```

确认无误后提交并推送到 `main` 分支，GitHub Actions 会自动部署。

## 小提示

- `comment: true` 开启评论区，这个字段不会出现在元数据卡片中。
- `categories` 会生成分类页，`tags` 会显示在元数据里。
- 作者标识需要在 `docs/blog/.authors.yml` 中先定义。
