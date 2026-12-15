简介
=================

聚焦 **AI 产品 · 独立开发 · Vibe Coding** 相关的知识、工具与实践记录，项目构建可以托管部署到GitHub Pages。


## 站点内容

- 首屏：视差背景 + Three.js 悬浮几何体与星空
- 关于我：做过的项目与正在探索的方向
- 实践笔记：四个开源项目的设计与实现
- 联系：邮箱 <cssoulvip@gmail.com> · GitHub 主页 <https://github.com/cssoul>

## 开源说明

本站源码与实践项目均开源在 GitHub，欢迎 Star、Fork，也欢迎提 Issue 交流想法与建议。

- 站点仓库：<https://github.com/cssoul/cssoul.github.com>
- 站点源码：`vibecoding/blog/`（Vue 3 + TypeScript + Vite）
- 实践项目：上文列出的四个项目各自拥有独立仓库，可直接查看源码与提交记录。

使用约定：

- 文章与代码主要用于技术分享与学习交流，转载或二次发布请注明出处。
- 仓库暂未附带单独的 LICENSE 文件；如需商用或再分发，请先通过邮箱 <cssoulvip@gmail.com> 联系作者确认。
- 问题反馈与建议：GitHub Issues 或邮箱 <cssoulvip@gmail.com>。

## 技术栈

Vue 3 · TypeScript · Vite · Vue Router（hash 模式）· Three.js · ECharts

## 目录结构

```
.
├── index.html          构建产物：站点入口（由站点源码生成）
├── assets/             构建产物：打包后的 JS / CSS
├── img/                构建产物：头像等静态资源
├── CNAME               GitHub Pages 自定义域名配置（保留）
├── games/              原有内容
├── static/             原有内容
└── vibecoding/blog/    站点源码
    ├── public/img/     静态资源（构建时复制到仓库根目录）
    ├── src/
    │   ├── Components/ 页面组件
    │   ├── Views/      首页与文章详情页
    │   ├── data/       站点信息与文章内容
    │   ├── directives/ 滚动触发动画指令 v-reveal
    │   ├── router/     路由配置
    │   └── styles/     全局样式
    ├── index.html
    ├── vite.config.ts
    └── package.json
```

## 本地开发

```bash
cd vibecoding/blog
npm install
npm run dev        # 开发服务器，默认 http://localhost:5320
npm run typecheck  # vue-tsc 类型检查
```

## 构建与部署

构建产物直接输出到仓库根目录（GitHub Pages 的发布目录），推送 `master` 分支即可发布：

```bash
cd vibecoding/blog
npm run build      # 类型检查 + vite build，产物写入仓库根目录
```

