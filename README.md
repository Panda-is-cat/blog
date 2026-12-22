# Panda's Blog

一个基于 [Zensical](https://zensical.org/) **0.1.7** 的个人博客模板，部署到 GitHub Pages。

## 功能

- 页面顶部显示当前 Markdown 文档的 front matter 元数据，自动隐藏 `comment` / `comments` 开关。
- 页面底部集成 [Giscus](https://giscus.app/) 评论区。
- 支持博客文章、摘要、作者、分类、标签、RSS 友好的时间线。
- 推送 `main` 分支后由 GitHub Actions 自动构建、部署。
- 使用 [`uv`](https://docs.astral.sh/uv/) 管理 Python 依赖，`zensical` 锁定为 `0.1.7`。

## 目录结构

```text
.
├─ .github/workflows/deploy.yml   # 构建并部署到 GitHub Pages
├─ docs/
│  ├─ index.md                    # 首页
│  ├─ about.md                    # 说明页
│  ├─ blog/
│  │  ├─ index.md                 # 博客首页
│  │  ├─ .authors.yml             # 作者信息
│  │  └─ posts/                   # 文章目录
│  ├─ stylesheets/extra.css       # 元数据卡片和评论区样式
│  └─ ...
├─ overrides/
│  ├─ blog.html                   # 博客列表页模板
│  └─ partials/
│     ├─ metadata.html            # 顶部元数据卡片
│     ├─ comments.html            # Giscus 评论区
│     └─ content.html             # 在默认内容前加入元数据卡片
├─ templates/post.md              # 新文章模板
├─ zensical.toml                  # 站点配置
└─ pyproject.toml / uv.lock       # 依赖声明与锁文件
```

## 本地开发

```bash
uv sync
uv run zensical serve
```

`zensical serve` 会按 `site_url` 的路径前缀提供预览，本项目的预览地址是
<http://127.0.0.1:8000/blog/>（首页）和 <http://127.0.0.1:8000/blog/blog/>（博客首页）。

构建静态站点：

```bash
uv run zensical build --clean
```

产物会生成到 `site/` 目录。

## 写文章

复制 `templates/post.md` 到 `docs/blog/posts/` 并修改。front matter 示例：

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
description: 用一两句话概括这篇文章。
comment: true
---
```

- `date` 是博客排序和归档的依据。
- `authors` 里的标识需要在 `docs/blog/.authors.yml` 中定义。
- `comment: true` 开启该页的 Giscus 评论区；该字段不会显示在顶部元数据卡片中。
- 正文中的 `<!-- more -->` 之前的内容会作为列表摘要。

## 元数据卡片

`overrides/partials/metadata.html` 遍历 `page.meta`（即 Markdown front matter），逐项展示元数据：

- 不显示 `comment` 和 `comments`，也不显示 Zensical 自动注入的 `template`、`hide`。
- 列表显示为标签，对象显示为 JSON，布尔值显示为 `true` / `false`。
- 没有可展示字段时不渲染卡片。

`overrides/blog.html` 是博客首页、归档页和分类页使用的模板，同样调用了元数据卡片和评论区，因此这些页面也会遵循相同规则。

## Giscus 配置

评论区参数集中在 `zensical.toml`：

```toml
[project.extra.giscus]
repo = "Panda-is-cat/blog"
repo_id = "R_kgDOWdB9GA"
category = "Announcements"
category_id = "DIC_kwDOWdB9GM4DOE8w"
mapping = "pathname"
reactions_enabled = "1"
emit_metadata = "1"
input_position = "top"
lang = "zh-CN"
```

还需要手动完成：

1. 仓库 **Settings → General → Features → Discussions** 已开启（本仓库已开启）。
2. 安装 [Giscus GitHub App](https://github.com/apps/giscus) 并授权访问该仓库。这是 Giscus 写入 GitHub Discussions 所必需的。
3. 如果更换了评论仓库，在 [giscus.app](https://giscus.app/) 重新生成配置，替换上面的 `repo`、`repo_id`、`category` 和 `category_id`。

模板使用 `pathname` 映射评论，因此文章更改标题不会导致评论丢失，但更改 URL 路径会。

## 部署

`.github/workflows/deploy.yml` 在推送到 `main` 或手动触发时运行，流程是：

1. 用 `uv sync --frozen` 安装锁定依赖。
2. 执行 `uv run zensical build --clean`。
3. 使用 `actions/deploy-pages` 发布 `site/`。

首次部署前，需要到仓库 **Settings → Pages → Build and deployment**，把 **Source** 设为 **GitHub Actions**。之后站点地址为：

<https://panda-is-cat.github.io/blog/>

## 许可证

见 [LICENSE](LICENSE)。
