---
title: 关于这个模板
description: 说明如何写文章、配置元数据、Giscus 评论和自动部署。
comment: true
---

# 关于这个模板

这个仓库是一个可以直接使用的 Zensical 博客模板。站点配置位于根目录的 `zensical.toml`，主题覆盖文件位于 `overrides/`，文章位于 `docs/blog/posts/`。

## 写一篇文章

在 `docs/blog/posts/` 下新建一个 Markdown 文件，或者直接复制 `templates/post.md`：

```yaml
---
title: 文章标题
date: 2026-12-22
authors:
  - panda
categories:
  - 技术
tags:
  - Zensical
description: 一句话介绍这篇文章。
comment: true
---

# 文章标题

正文内容……

<!-- more -->

摘要之后的内容……
```

说明：

| 字段 | 作用 |
| --- | --- |
| `title` | 文章标题，也会显示在导航和页面元数据中 |
| `date` | 发布日期，博客列表和归档按时间排序 |
| `authors` | 作者标识，需要先在 `docs/blog/.authors.yml` 中定义；头像字段留空，页面不显示头像 |
| `categories` | 分类，会自动生成分类页 |
| `tags` | 标签，可自由填写 |
| `description` | 页面描述，也会显示在元数据卡片中 |
| `comment` | 设为 `true` 时在页面底部显示 Giscus 评论区，不会显示在元数据卡片中 |

`comment` 也可以写成 `comments`，两者都支持，但都不会出现在元数据卡片里。`<!-- more -->` 之前的文字会作为博客列表中的摘要。

## 元数据卡片

元数据卡片由 `overrides/partials/metadata.html` 渲染，逻辑如下：

- 遍历当前页面的 `page.meta`，也就是 Markdown 文件的 front matter。
- 跳过 `comment`、`comments`，以及 Zensical 自动注入的 `template`、`hide`。
- 每项元数据独占一行，样式由 `docs/stylesheets/extra.css` 控制。
- 列表值用 `/` 分隔，对象值显示为 JSON，布尔值按 `true` / `false` 显示。
- 如果页面没有任何可展示的元数据，卡片不会出现。

## 导航与折叠

- 顶部标签依次是：首页、分类、最近更新、其他。
- **其他** 是一个可折叠的分组，关于页 `about.md` 就在这个分组里。
- 分类页是 `docs/categories/index.md`，新增分类后需要在里面补上入口链接。
- 顶部左侧按钮折叠左侧目录，右侧按钮折叠右侧目录；折叠状态会保存在浏览器中。

作者头像已经在所有模板中移除，文章页只显示作者名称和简介。

## Giscus 评论区

评论区由 `overrides/partials/comments.html` 渲染。相关参数集中在 `zensical.toml` 的 `[project.extra.giscus]` 中。

要让评论真正可用，还需要完成两件事：

1. 在仓库设置中启用 **Discussions**，并确认存在一个名为 `Announcements` 的分类。
2. 安装 [Giscus GitHub App](https://github.com/apps/giscus)，并授予该应用访问 `Panda-is-cat/blog` 仓库的权限。

完成之后，在任意页面写上 `comment: true`，页面底部就会出现评论区。

## 本地预览

```bash
uv sync
uv run zensical serve
```

构建静态站点：

```bash
uv run zensical build --clean
```

构建结果位于 `site/` 目录。
