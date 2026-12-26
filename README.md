# GitStage · 开源剧场

像逛 Steam 一样逛 GitHub：先看演示视频 / GIF，再读代码。

一个纯静态、零后端、零构建步骤的演示聚合网站。首页轮播精选、专题分类、热度/上新/更新榜单、模糊搜索（Ctrl/⌘ + K）、本地 Star 收藏与最近浏览、详情页多媒体播放器与按系统识别 Releases 安装包、四语言界面（简体中文 / English / 日本語 / 한국어）。

## 本地运行

直接用浏览器打开 `index.html`，或启动本地静态服务器：

```bash
python3 -m http.server 8080
# 浏览器打开 http://localhost:8080
```

## 部署

- **WorkBuddy Sites**：本目录作为静态站点整体上传即可（入口 `index.html`）。
- **GitHub Pages**：推送到仓库 `main` 分支根目录并开启 Pages；hash 路由（`#/repo/...`）不依赖服务端 rewrite 规则。

## 数据与更新

- 项目元数据（Star 数、Fork、主语言、创建/更新时间、Releases 资产清单）来自 GitHub 官方 REST API，页面页脚标明快照时间。
- 演示图片 / GIF / 视频链接提取自各项目 README，仅按原链接引用，本站不镜像、不转码第三方源码与视频；封面为本地生成的轻量静态预览（WebP）。
- 收藏（My Stars）与最近浏览只保存在当前浏览器 `localStorage`，无需登录、不上传任何个人数据。
- 更新数据脚本：`../gitstage_fetch.py`（需读取本机受限目录中的 GitHub PAT 调用 API，脚本不会把令牌写入产物）。

## 版权与说明

- 本站代码为原创实现；项目列表中的代码、图片、动图、视频版权归各原作者所有，以各自仓库的许可证为准。
- GitStage 与 Steam、Valve、GitHub 无官方隶属关系。
