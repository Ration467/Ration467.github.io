# 何宇凡 · 个人作品集

基于 React 19 + Vite 6 的单页个人作品集基础版本。页面面向 PC 端展示，主体版心宽度为 1700px，同时补充了平板与手机端适配。

公网地址：https://ration467.github.io/

## 本地运行

当前环境已包含依赖、构建结果与便携 Node 运行环境，可以直接双击 `start.cmd`，或在终端执行：

```powershell
.\start.cmd
```

打开 `http://127.0.0.1:4173` 即可预览。`start.cmd` 现在使用独立的正式静态服务器，不再依赖临时 Vite 开发进程。登录自启、崩溃重启与公网部署说明见 `长期运行与上线.md`。

如果本机已安装 npm，也可以使用标准 Vite 命令：

```bash
npm install
npm run dev
```

打开终端显示的本地地址即可预览。构建生产版本：

```bash
npm run build
npm run preview
```

## 页面模块

1. 全屏 Hero：液态玻璃导航与表单、人物拼贴显影交互、MP4 淡入淡出动态背景、衬线主标题与联系入口
2. 个人经历：抽象人物视觉、自我介绍、联系方式与项目数据
3. 精选项目：三组大卡片作品展示
4. 个人优势：六项能力卡片与工具滚动带
5. 全屏联系页：大标题、邮箱、电话及返回顶部

## 后续替换入口

- 主要页面内容与项目数据：`src/App.jsx`
- 全局视觉、动效与响应式样式：`src/styles.css`
- 首屏液态玻璃、拼贴显影与首屏响应式：`src/hero-liquid.css`
- 后续四段的统一液态玻璃、拼贴叙事与编辑式排版：`src/sections-unified.css`
- GEO、FLOW、GROW 三组项目封面的独立艺术指导与响应式构图：`src/project-art-unified.css`
- 油画肖像在项目、个人优势、关于和联系模块中的融合及交互式能力面板：`src/paint-integration.css`
- 个人优势油画拼贴画布、鼠标笔触轨迹、画作选择与色签切换：`src/skills-canvas.css`
- 个人优势的紧凑画廊布局、单幅主画与六张油画画廊缩略图：`src/skills-studio.css`
- 全站 WebGL 光束粒子背景（React Bits `ParticleRays`）：`src/components/ParticleRays.jsx`
- Hero 视频：`public/hero-motion.mp4`
- Hero 视频封面：`public/hero-poster.jpg`
- 本地字体：`public/fonts/`

当前人物图为代码生成的抽象人物视觉，项目封面为原创 SVG/CSS 图形。后续可将 `PortraitFigure`、`GeoArtwork`、`FlowArtwork` 与 `GrowthArtwork` 替换为正式作品图或视频。

## 内容说明

页面中的个人经历、项目、数据、教育背景和联系方式均依据提供的简历整理。项目封面的图形与文案仅作为基础版视觉提案，不代表新增的商业客户或项目成果。
