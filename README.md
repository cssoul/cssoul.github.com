cssoul.github.io
=================

AI 分享站点，聚焦 **AI 产品 · 独立开发 · Vibe Coding** 相关的知识、工具与实践记录，托管在 GitHub Pages：<https://cssoul.github.io/>

主理人 **達也**（GitHub 账号 cssoul），个性签名：間欠的なディザリング 🤪。

## 站点内容

- 首屏：视差背景 + Three.js 悬浮几何体与星空
- 关于我：做过的项目与正在探索的方向
- 实践笔记：四个开源项目的设计与实现
  - [green-energy-power-station](https://github.com/cssoul/green-energy-power-station) 绿能光伏电站 · 三维数字孪生
  - [magic-games](https://github.com/cssoul/magic-games) 飞天扫帚 · 魔法山谷
  - [3d-building-mini-game](https://github.com/cssoul/3d-building-mini-game) 四季小镇 · 云溪
  - [3d-flight-chess-game](https://github.com/cssoul/3d-flight-chess-game) SKYLINE RALLY · 云顶都会 3D 飞行棋
- 数据看板：ECharts 图表与项目数字
- 小游戏：[一灯一念](https://cssoul.github.io/games/one-light-one-wish)
- 联系：邮箱 <cssoulvip@gmail.com> · GitHub 主页 <https://github.com/cssoul>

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

构建不会清空输出目录（`emptyOutDir: false`），因此 `CNAME`、`games/`、`static/` 等原有文件不会被删除。
