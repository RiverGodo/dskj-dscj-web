点师成金在线课程平台（online_course）
=============================

一个基于 Vue 和 Node.js 的在线课程学习平台，提供课程浏览、在线支付、视频学习等功能。

目录
----

- 项目简介  
- 功能概览  
- 技术栈  
- 环境准备  
- 启动与运行  
- 目录结构  
- 部署说明（可选）  
- 常见问题（FAQ）  

项目简介
--------

本项目用于搭建在线课程平台，支持课程展示、支付购买以及学习过程中的页面展示等，适合用于教学项目或企业内部培训平台。

功能概览
--------

- **课程浏览**：查看课程列表、课程详情（按实际功能调整）
- **用户相关**：登录 / 注册 / 个人中心（若已实现，可在此补充）
- **课程学习**：视频播放、章节切换等（若已实现，可在此补充）
- **订单与支付**：课程购买、支付结果展示，例如 `ReplacePayment` 支付页面
- **错误页**：自定义 `404` 页面

技术栈
------

- **前端**
  - Vue 2.x（入口在 `src/main.js`，根组件 `src/App.vue`）
  - vue-router（路由管理）
  - 其他 UI 组件库（如 Element UI / Vant 等，如有请自行补充）

- **后端**
  - Node.js
  - Express（主入口 `server/server.js`）
  - 其他：若有数据库（如 MySQL / MongoDB 等），可在此说明

环境准备
--------

1. **安装 Node.js**
   - 推荐使用 Node.js LTS 版本（如 16.x 或 18.x）。

2. **安装依赖**

在项目根目录执行：

```bash
# 安装前端依赖
npm install

# 切换到 server 目录安装后端依赖
cd server
npm install
```

> 提示：仓库中原有的 `server/node_modules.tar` 已删除，需要通过 `npm install` 重新安装依赖。

启动与运行
----------

### 启动后端服务

在 `server` 目录下：

```bash
cd server
npm start
# 或根据 server/package.json 中的 scripts 使用对应命令
```

后端默认监听的端口请参考 `server/server.js`（如常见的 `3000` 端口，可根据实际情况调整）。

### 启动前端（Vue）项目

在项目根目录下：

```bash
# 开发环境启动
npm run dev
# 或
npm run serve
```

启动成功后，一般可通过浏览器访问：

- 前端：`http://localhost:8080`（具体端口以控制台输出为准）
- 后端：`http://localhost:3000`（或在 `server.js` 中配置的端口）

目录结构
--------

（示例，仅供参考，实际以项目为准）

```text
online_course/
├─ src/
│  ├─ main.js              # Vue 入口文件
│  ├─ App.vue              # 根组件
│  └─ views/
│     ├─ 404.vue           # 自定义 404 页面
│     └─ pay/
│        └─ ReplacePayment.vue  # 支付相关页面
├─ static/
│  └─ img/                 # 静态图片资源（默认封面、视频封面等）
├─ server/
│  ├─ server.js            # Node.js 后端入口
│  └─ package.json         # 后端依赖与脚本
└─ README.md               # 项目说明文档
```

部署说明（可选）
---------------

根据你的实际部署环境进行调整：

- **前端构建**

  ```bash
  npm run build
  ```

  构建完成后，会在 `dist` 目录生成静态文件，可交由 Nginx / Apache 等 Web 服务器托管。

- **后端部署**
  - 使用 `node server/server.js` 或 `npm start` 直接运行
  - 推荐使用 PM2 等进程管理工具进行守护

常见问题（FAQ）
---------------

- **Q：启动时报某些模块缺失？**  
  **A：** 确认在项目根目录和 `server` 目录都执行了 `npm install`，然后重新启动。

- **Q：浏览器访问时出现 404？**  
  **A：** 检查前端路由配置是否正确，确认 `404.vue` 已在路由中配置为兜底路由；同时查看后端静态资源与前端路由是否有冲突。

许可证
------

根据实际情况选择：

- 如为开源项目，可采用 MIT / Apache-2.0 等协议；
- 如为公司内部项目，可注明“仅供内部使用，禁止外传”。

## 👥 作者

- **wsq** - 924384288@qq.com （需要后端代码请联系我）

## ☕ 支持作者

如果这个项目对你有帮助，请作者喝杯奶茶吧！

![打赏二维码](https://raw.githubusercontent.com/RiverGodo/gallery/main/pay.png)
