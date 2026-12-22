---
title: 你好，Zensical
date: 2026-12-22
authors:
  - panda
categories:
  - 技术
  - 博客
tags:
  - Zensical
  - 静态站点
description: 用 Zensical 0.1.7 搭建一个带元数据展示和 Giscus 评论的个人博客。
comment: true
---

# 你好，Zensical

这是一篇示例文章。你可以看到页面顶部展示了这篇文章的元数据，而用来开启评论区的 `comment: true` 不会出现在里面。

<!-- more -->

## 为什么选择 Zensical

[Zensical](https://zensical.org/) 是一个现代的静态站点生成器，配置简单，同时保留了 Material for MkDocs 风格的写作体验。当前模板锁定使用 **0.1.7** 版本。

## 这个模板做了什么

1. 在 `zensical.toml` 中启用博客插件，并把文章目录设为 `docs/blog/posts/`。
2. 用 `overrides/partials/metadata.html` 把 front matter 渲染成页面顶部的元数据卡片。
3. 用 `overrides/partials/comments.html` 在页面底部加载 Giscus。
4. 用 GitHub Actions 在每次推送后自动构建并发布到 GitHub Pages。

## 一段代码

```python
def hello(name: str) -> str:
    return f"Hello, {name}!"


print(hello("Zensical"))
```

如果这篇文章对你有帮助，欢迎在下方留言。
