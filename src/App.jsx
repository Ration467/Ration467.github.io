import { useEffect, useRef, useState } from "react";
import ParticleRays from "./components/ParticleRays.jsx";

const navItems = [
  { label: "关于", href: "#about" },
  { label: "项目", href: "#work" },
  { label: "能力", href: "#capabilities" },
  { label: "联系", href: "#contact" },
];

const projects = [
  {
    id: "geo",
    index: "01",
    year: "2025.12 — NOW",
    type: "AI SEARCH / CONTENT SYSTEM",
    title: "GEO",
    subtitle: "生成式引擎优化矩阵",
    description:
      "自 2025 年 12 月起持续深耕 GEO，已协助 100+ 中小企业商家推进生成式引擎优化。其中 30+ 家进一步涉及网站搭建与网站优化，从内容结构、搜索表达到站点基础能力形成更完整的落地闭环。",
    tags: ["GEO", "网站搭建", "网站优化"],
    metric: "100+",
    metricLabel: "服务中小企业商家",
    art: "geo",
    theme: "lime",
  },
  {
    id: "workbench",
    index: "02",
    year: "2026.06 — NOW",
    type: "AI PRODUCT / CREATIVE WORKFLOW",
    title: "FLOW",
    subtitle: "AI 内容生产工作台",
    description:
      "从零搭建可复用的本地创作流水线，把选题、文案、版式与出图串成清晰节点。让重复劳动变成模板与参数，让非技术同事也能直接完成内容生产。",
    tags: ["AI 应用", "流程设计", "工具开发"],
    metric: "1 → N",
    metricLabel: "内容流程可复用",
    art: "flow",
    theme: "blue",
  },
  {
    id: "growth",
    index: "03",
    year: "2026.05 — NOW",
    type: "CONTENT / GROWTH DESIGN",
    title: "GROW",
    subtitle: "教育机构招生内容系统",
    description:
      "面向 800+ 学生规模的教育机构，梳理托管、书法与文学素养三条业务线，用图文、短视频和 AI 辅助研究建立从内容到咨询、再到转化的追踪路径。",
    tags: ["内容策略", "视觉叙事", "转化设计"],
    metric: "800+",
    metricLabel: "学生规模服务机构",
    art: "growth",
    theme: "orange",
  },
];

const capabilities = [
  {
    number: "01",
    title: "策略先行",
    en: "STRATEGY TO FORM",
    description: "把模糊的业务目标拆成可执行的创意框架，让视觉表达服务于明确的问题。",
  },
  {
    number: "02",
    title: "AI 原生工作流",
    en: "AI-NATIVE WORKFLOW",
    description: "熟悉 Prompt、RAG 与 Agent 工作流，能把模型能力编进真实、稳定的生产流程。",
  },
  {
    number: "03",
    title: "跨媒介叙事",
    en: "CROSS-MEDIA STORY",
    description: "在图文、短视频、社交内容与交互体验之间，保持同一套清晰的品牌语义。",
  },
  {
    number: "04",
    title: "从 0 到 1",
    en: "ZERO TO ONE",
    description: "能在资源与时间受限时快速定义路径、做出原型，并推进到可交付、可复盘的结果。",
  },
  {
    number: "05",
    title: "协作翻译",
    en: "BETWEEN DISCIPLINES",
    description: "在业务、内容、技术与设计之间切换语言，让需求对齐，也让想法准确落地。",
  },
  {
    number: "06",
    title: "快速进化",
    en: "LEARN. BUILD. REPEAT.",
    description: "持续追踪全球 AI 产品与新工具，把新能力快速验证、吸收，并转化为自己的工作方法。",
  },
];

const capabilitySwatches = [
  "linear-gradient(135deg, #ff579d 0%, #ffca45 100%)",
  "linear-gradient(135deg, #5a74ff 0%, #50ddd5 100%)",
  "linear-gradient(135deg, #d7ff45 0%, #ff6d47 100%)",
  "linear-gradient(135deg, #ff6e4d 0%, #ffd044 100%)",
  "linear-gradient(135deg, #4cd8d2 0%, #5c70ff 100%)",
  "linear-gradient(135deg, #ffb650 0%, #ff5a9b 100%)",
];

function ArrowUpRight({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 19 19 5M8 5h11v11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ArrowDown() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 3v18m0 0 6-6m-6 6-6-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="m4 7 8 6 8-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M7.6 3.8 5.2 4.6c-1 .4-1.6 1.4-1.4 2.5 1.2 7 5.9 11.8 13 13 1 .2 2-.3 2.4-1.3l.9-2.5-4.3-2-1.5 2c-2.6-1.2-4.6-3.2-5.8-5.8l2-1.5-2-4.3-.9-1.9Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}

function SparkIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M10 1.5c.7 5.8 2.7 7.8 8.5 8.5-5.8.7-7.8 2.7-8.5 8.5C9.3 12.7 7.3 10.7 1.5 10 7.3 9.3 9.3 7.3 10 1.5Z" fill="currentColor" />
    </svg>
  );
}

function Mark() {
  return (
    <svg className="brand-mark" viewBox="0 0 42 42" aria-hidden="true">
      <path d="M5 3h11v14h10V3h11v36H26V26H16v13H5V3Z" fill="currentColor" />
      <path d="M0 18h42" stroke="var(--acid)" strokeWidth="3" />
    </svg>
  );
}

const popPalettes = [
  { bg: "#f3549f", a: "#f8b6d1", b: "#4cf4e8", c: "#ffcf35", ink: "#11121b", paper: "#f8e9d6" },
  { bg: "#f6e8d5", a: "#ff5c3f", b: "#2d55f5", c: "#d6ff48", ink: "#10110f", paper: "#f5e6cd" },
  { bg: "#5272ff", a: "#ffdfb5", b: "#ff4c6f", c: "#d7ff45", ink: "#15132a", paper: "#f1e8db" },
  { bg: "#ffcf35", a: "#ff7058", b: "#45d8ce", c: "#f24b9e", ink: "#171513", paper: "#fff4db" },
  { bg: "#c9ff42", a: "#f6bcd2", b: "#4b55f6", c: "#ff684d", ink: "#11130f", paper: "#f8eee0" },
  { bg: "#ef4e76", a: "#82f0df", b: "#ffd94e", c: "#424bf4", ink: "#151222", paper: "#f7e7d7" },
];

function PopPortrait({ seed = 0, layer = "base" }) {
  const palette = popPalettes[seed % popPalettes.length];
  const id = `${layer}-${seed}`;
  return (
    <svg className="pop-face" viewBox="0 0 520 680" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <pattern id={`halftone-${id}`} width="15" height="15" patternUnits="userSpaceOnUse" patternTransform="rotate(18)">
          <circle cx="4" cy="4" r="3.2" fill={palette.ink} />
        </pattern>
        <pattern id={`stripes-${id}`} width="18" height="18" patternUnits="userSpaceOnUse" patternTransform="rotate(-24)">
          <rect width="18" height="7" fill={palette.paper} />
        </pattern>
      </defs>
      <rect width="520" height="680" fill={palette.bg} />
      <path d="M-40 90 210-30l130 180L70 330Z" fill={palette.c} opacity=".86" />
      <path d="m340-20 220 80-50 240-190-70Z" fill={palette.b} opacity=".82" />
      <path d="M-30 440 200 325l90 280-280 130Z" fill={palette.a} opacity=".9" />
      <path d="m360 430 210-70-45 330-285-70Z" fill={palette.paper} opacity=".82" />
      <path d="M20 570 180 484l65 230-240 30Z" fill={`url(#halftone-${id})`} opacity=".7" />
      <path d="M365 46h160v155L410 170Z" fill={`url(#stripes-${id})`} opacity=".72" />
      <path d="m37 145 148-52 35 48-130 64Z" fill={palette.paper} />
      <path d="M58 164c39-18 77-29 120-34" fill="none" stroke={palette.ink} strokeWidth="7" strokeLinecap="round" />
      <path d="M77 185c32-11 64-17 97-18" fill="none" stroke={palette.ink} strokeWidth="5" strokeLinecap="round" />
      <path d="M83 510c-37 45-54 93-58 158h470c-4-72-27-126-79-165-54-40-112-54-162-45-70 12-100 30-171 52Z" fill={palette.ink} />
      <path d="m166 555 106-31 85 30-28 115-147-4Z" fill={palette.a} />
      <path d="m246 535 108 30-27 105-134-4 16-102Z" fill={palette.b} opacity=".92" />
      <path d="M196 452c-3 46 18 89 69 100 47-13 70-56 68-107l-137 7Z" fill={palette.a} />
      <path d="M270 487c34 14 57 13 80-4l-17 70c-26 15-55 13-82-1Z" fill={palette.ink} opacity=".24" />
      <path d="M117 292c3-120 48-222 157-233 103-11 167 71 162 199-4 107-47 228-145 268-103-13-177-105-174-234Z" fill={palette.a} />
      <path d="M274 74c89-13 147 67 154 163-2 59-18 111-49 164-3-81-16-149-56-207-14-40-27-82-49-120Z" fill={palette.b} opacity=".96" />
      <path d="M137 279c19-94 60-151 135-175-63 44-94 108-108 202Z" fill={palette.c} />
      <path d="M129 322c56 1 114-16 167-51-47 31-101 49-167 53Z" fill={palette.ink} />
      <path d="M298 289c47-22 93-25 139-7-48-7-92-4-138 9Z" fill={palette.ink} />
      <path d="M157 340c32-29 67-38 107-20-35-6-68 1-99 25Z" fill={palette.ink} />
      <path d="M307 330c35-26 71-31 107-9-35-10-70-7-103 14Z" fill={palette.ink} />
      <path d="M171 366c25-27 54-37 86-28 29 8 34 31 6 45-29 15-61 10-92-17Z" fill={palette.paper} />
      <path d="M310 361c24-27 53-36 85-27 28 8 33 30 5 44-28 14-60 9-90-17Z" fill={palette.paper} />
      <circle cx="224" cy="369" r="16" fill={palette.c} />
      <circle cx="224" cy="369" r="7" fill={palette.ink} />
      <circle cx="358" cy="364" r="16" fill={palette.c} />
      <circle cx="358" cy="364" r="7" fill={palette.ink} />
      <path d="M264 369c-6 52-19 86-37 104 21 12 43 13 66 3" fill="none" stroke={palette.ink} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M188 497c42-24 88-22 139 7-47 16-93 16-139-7Z" fill={palette.c} />
      <path d="M190 497c42 3 86 5 135 7" fill="none" stroke={palette.ink} strokeWidth="7" strokeLinecap="round" />
      <path d="M181 442c26 28 52 37 79 38 35 0 67-14 96-43-14 54-41 84-94 93-59-5-83-35-81-88Z" fill={`url(#halftone-${id})`} opacity=".74" />
      <path d="M116 281c-27-95 14-209 108-246 97-37 198 14 238 117 14 37 16 81 4 129 3-95-34-179-119-216-86-36-181-5-217 71-14 37-17 87-14 145Z" fill={palette.ink} />
      <path d="M101 239c-18 65-10 130 26 189-42-22-76-74-75-132 0-82 42-146 105-188-35 33-48 77-56 131Z" fill={palette.ink} />
      <path d="M398 162c30 53 42 108 28 177 31-60 32-119 6-175Z" fill={palette.ink} />
      <path d="M88 208c29-31 62-53 98-67M410 214c-25-38-53-66-85-84" fill="none" stroke={palette.paper} strokeWidth="6" strokeLinecap="round" />
      <path d="m43 326 62-10-24 41Z" fill={palette.c} />
      <circle cx="430" cy="323" r="35" fill={palette.c} />
      <circle cx="430" cy="323" r="20" fill={palette.ink} />
      <path d="M33 56h98v98H33Z" fill={palette.b} />
      <path d="M50 88h65M50 105h44M50 122h56" stroke={palette.ink} strokeWidth="8" />
      <path d="M378 590c39-18 76-10 109 22l-52 68-103-12Z" fill={palette.c} />
      <path d="M405 614c17-9 33-6 49 7" fill="none" stroke={palette.ink} strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

const popTileLayout = [
  ["pop-tile-1", 0, 0],
  ["pop-tile-2", 1, 1],
  ["pop-tile-3", 2, 2],
  ["pop-tile-4", 3, 3],
  ["pop-tile-5", 4, 4],
  ["pop-tile-6", 5, 5],
  ["pop-tile-7", 2, 6],
];

const paintedPalettes = [
  { bg: "#172126", paper: "#e7dac4", skin: "#f1b8a3", skin2: "#d65d74", shadow: "#5a3155", hair: "#13151b", accent: "#d7ff45", hot: "#ff4c9b", cool: "#42d9d0", ink: "#0c0e13" },
  { bg: "#f1e4ce", paper: "#f7eddc", skin: "#d7a07e", skin2: "#b94a59", shadow: "#3a405e", hair: "#1e2231", accent: "#ffd044", hot: "#ff6948", cool: "#435dff", ink: "#15141b" },
  { bg: "#2a2fc0", paper: "#f2e7d0", skin: "#f0c09e", skin2: "#f05b86", shadow: "#522d61", hair: "#151325", accent: "#d7ff45", hot: "#ff6a47", cool: "#57e3d1", ink: "#0e1022" },
  { bg: "#d9ff43", paper: "#f5ead6", skin: "#e7a889", skin2: "#dd4c5c", shadow: "#4a3864", hair: "#171421", accent: "#4d63ff", hot: "#ff5794", cool: "#f9be38", ink: "#11120f" },
  { bg: "#ee547f", paper: "#f5e8d5", skin: "#e9ad91", skin2: "#c04e64", shadow: "#303b70", hair: "#151724", accent: "#d7ff45", hot: "#ffcc3d", cool: "#5ce3db", ink: "#111018" },
  { bg: "#121b19", paper: "#ede1cb", skin: "#ba806f", skin2: "#e05a7a", shadow: "#332d58", hair: "#0b0d11", accent: "#ccff41", hot: "#ff714e", cool: "#6078ff", ink: "#090b0d" },
];

function PaintedPortrait({ variant = 0, placement = "painted", className = "" }) {
  const palette = paintedPalettes[variant % paintedPalettes.length];
  const safePlacement = placement.replace(/[^a-zA-Z0-9_-]/g, "");
  const oilId = `oil-${safePlacement}-${variant}`;
  const dotId = `dots-${safePlacement}-${variant}`;
  const tilt = (variant % 3) - 1;
  return (
    <svg className={`painted-portrait ${className}`.trim()} viewBox="0 0 500 620" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <filter id={oilId} x="-12%" y="-12%" width="124%" height="124%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.013 0.045" numOctaves="3" seed={variant * 7 + 3} result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="15" xChannelSelector="R" yChannelSelector="G" />
          <feGaussianBlur stdDeviation="0.22" />
        </filter>
        <pattern id={dotId} width="13" height="13" patternUnits="userSpaceOnUse" patternTransform="rotate(18)">
          <circle cx="3.5" cy="3.5" r="2.8" fill={palette.ink} />
        </pattern>
      </defs>
      <rect width="500" height="620" fill={palette.bg} />
      <path d="M-30 30 185-25l88 180L45 290Z" fill={palette.cool} opacity=".84" />
      <path d="m330-30 210 72-66 222-165-70Z" fill={palette.hot} opacity=".88" />
      <path d="M-24 395 162 312l85 245-258 95Z" fill={palette.paper} opacity=".92" />
      <path d="m356 390 180-65-52 307-243-55Z" fill={palette.accent} opacity=".88" />
      <path d="M15 418 178 350l50 225-230 30Z" fill={`url(#${dotId})`} opacity=".66" />
      <g transform={`rotate(${tilt} 250 310)`}>
        <g filter={`url(#${oilId})`}>
          <path d="M30 640c22-132 82-199 174-214l73 2c103 11 165 75 194 212Z" fill={palette.ink} />
          <path d="m127 465 121 34 97-45 37 166-250 3Z" fill={palette.skin2} />
          <path d="M196 430c2 46 22 78 67 93 46-20 68-58 65-112l-132 19Z" fill={palette.skin} />
          <path d="M286 459c33 17 62 18 89 8l-22 68c-32 10-67 5-92-13Z" fill={palette.shadow} opacity=".42" />
          <path d="M117 270c8-146 82-225 187-204 94 19 137 113 109 244-23 109-90 190-176 200-99-29-151-128-120-240Z" fill={palette.skin} />
          <path d="M288 52c72 35 108 109 96 205-15 100-51 179-115 235 34-97 39-176 24-252-7-68-7-130-5-188Z" fill={palette.skin2} opacity=".94" />
          <path d="M141 266c32-107 87-170 171-187-79 37-126 101-151 202Z" fill={palette.accent} opacity=".92" />
          <path d="M122 303c-33-110 5-227 106-277 92-45 195-9 236 74 31 62 27 132 6 205-8-101-33-171-104-222-50-35-116-39-172-10-43 24-63 97-72 230Z" fill={palette.hair} />
          <path d="M88 258c-36 77-24 151 20 221-69-49-92-130-66-211 18-59 55-107 105-139-31 37-48 79-59 129Z" fill={palette.hair} />
          <path d="M404 132c39 69 38 146 5 221 7-91-3-158-33-215Z" fill={palette.hair} />
          <path d="M147 276c43-18 88-22 135-8-45 2-89 10-132 29Z" fill={palette.ink} />
          <path d="M300 262c40-18 80-17 120 5-42-7-81-4-117 10Z" fill={palette.ink} />
          <path d="M157 310c34-27 72-33 110-16 23 11 26 33 3 45-35 19-74 14-113-29Z" fill={palette.paper} />
          <path d="M302 300c31-25 67-28 104-11 22 11 23 31 2 43-34 17-69 11-106-32Z" fill={palette.paper} />
          <circle cx="214" cy="322" r="19" fill={palette.cool} />
          <circle cx="214" cy="322" r="8" fill={palette.ink} />
          <circle cx="354" cy="311" r="19" fill={palette.cool} />
          <circle cx="354" cy="311" r="8" fill={palette.ink} />
          <path d="M267 316c-13 54-22 94-44 120 24 14 49 16 75 5" fill="none" stroke={palette.ink} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M195 474c37-22 77-20 120 5-41 19-82 17-120-5Z" fill={palette.cool} />
          <path d="M197 477c37 3 76 5 116 3" fill="none" stroke={palette.ink} strokeWidth="8" strokeLinecap="round" />
          <path d="M167 390c25 26 55 38 90 38 39 0 74-15 106-45-15 59-48 93-106 104-65-6-95-39-90-97Z" fill={`url(#${dotId})`} opacity=".72" />
          <path d="M102 235c51-61 112-99 179-111M374 153c35 37 58 85 68 143" fill="none" stroke={palette.paper} strokeWidth="7" strokeLinecap="round" opacity=".76" />
          <path d="M120 421c42-12 84-33 125-61M323 465c38-30 66-63 84-100" fill="none" stroke={palette.accent} strokeWidth="8" strokeLinecap="round" opacity=".8" />
          <path d="m56 355 74-18-29 54Z" fill={palette.hot} />
          <path d="m380 542 98-22-26 76Z" fill={palette.cool} />
        </g>
        <g fill="none" strokeLinecap="round" opacity=".68">
          <path d="M128 146c45-70 111-93 177-84" stroke={palette.hot} strokeWidth="13" />
          <path d="M376 229c29 61 25 122-7 178" stroke={palette.cool} strokeWidth="11" />
          <path d="M104 392c34 42 78 68 130 80" stroke={palette.accent} strokeWidth="9" />
          <path d="M326 427c27-30 45-68 54-113" stroke={palette.paper} strokeWidth="8" />
        </g>
        <g fill={palette.hot}>
          <circle cx="78" cy="102" r="9" /><circle cx="104" cy="65" r="4" /><circle cx="57" cy="162" r="5" />
          <circle cx="432" cy="394" r="8" /><circle cx="456" cy="426" r="4" /><circle cx="403" cy="444" r="5" />
        </g>
        <g fill={palette.accent}>
          <circle cx="63" cy="349" r="11" /><circle cx="83" cy="371" r="4" />
          <circle cx="412" cy="88" r="7" /><circle cx="438" cy="113" r="4" />
        </g>
      </g>
    </svg>
  );
}

function HeroCollage({ layer }) {
  return (
    <div className={`hero-collage hero-collage-${layer}`} aria-hidden="true">
      {popTileLayout.map(([className, seed, index]) => (
        <div className={`pop-tile ${className}`} key={className}>
          <PopPortrait seed={seed} layer={layer} />
          <span>{layer === "base" ? `HYF / ${String(index + 1).padStart(2, "0")}` : "MAKE IT MATTER"}</span>
        </div>
      ))}
    </div>
  );
}

function HeroVideo() {
  const videoRef = useRef(null);
  const frameRef = useRef(0);
  const fadingRef = useRef(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;

    const fade = (from, to, duration = 500) =>
      new Promise((resolve) => {
        cancelAnimationFrame(frameRef.current);
        const start = performance.now();
        const step = (now) => {
          const progress = Math.min(1, (now - start) / duration);
          const eased = 1 - (1 - progress) ** 3;
          video.style.opacity = String(from + (to - from) * eased);
          if (progress < 1) frameRef.current = requestAnimationFrame(step);
          else resolve();
        };
        frameRef.current = requestAnimationFrame(step);
      });

    const startPlayback = async () => {
      try {
        await video.play();
        await fade(Number(video.style.opacity || 0), 1);
      } catch {
        video.style.opacity = "0.65";
      }
    };

    const handleCanPlay = () => {
      if (video.paused && !video.ended) startPlayback();
    };

    const handleTimeUpdate = async () => {
      if (!Number.isFinite(video.duration) || fadingRef.current) return;
      if (video.duration - video.currentTime <= 0.65) {
        fadingRef.current = true;
        await fade(Number(video.style.opacity || 1), 0);
      }
    };

    const handleEnded = () => {
      video.style.opacity = "0";
      window.setTimeout(async () => {
        video.currentTime = 0;
        fadingRef.current = false;
        await startPlayback();
      }, 100);
    };

    video.addEventListener("canplay", handleCanPlay);
    video.addEventListener("timeupdate", handleTimeUpdate);
    video.addEventListener("ended", handleEnded);
    if (video.readyState >= 3) startPlayback();

    return () => {
      cancelAnimationFrame(frameRef.current);
      video.removeEventListener("canplay", handleCanPlay);
      video.removeEventListener("timeupdate", handleTimeUpdate);
      video.removeEventListener("ended", handleEnded);
    };
  }, []);

  return (
    <div className="hero-video-layer">
      <video ref={videoRef} muted playsInline preload="auto" poster="/hero-poster.jpg" aria-hidden="true">
        <source src="/hero-motion.mp4" type="video/mp4" />
      </video>
    </div>
  );
}

function CapabilityArt({ index }) {
  if (index === 0) {
    return (
      <div className="cap-body-art cap-body-art-0" aria-hidden="true">
        <i /><i /><i /><b />
      </div>
    );
  }
  if (index === 1) {
    return (
      <div className="cap-body-art cap-body-art-1" aria-hidden="true">
        <i /><i /><i /><b>AI</b>
      </div>
    );
  }
  if (index === 2) {
    return (
      <div className="cap-body-art cap-body-art-2" aria-hidden="true">
        <i /><i /><i /><i />
      </div>
    );
  }
  if (index === 3) {
    return (
      <div className="cap-body-art cap-body-art-3" aria-hidden="true">
        <span>0</span><i>→</i><span>1</span>
      </div>
    );
  }
  if (index === 4) {
    return (
      <div className="cap-body-art cap-body-art-4" aria-hidden="true">
        <i /><i /><i /><b />
      </div>
    );
  }
  return (
    <div className="cap-body-art cap-body-art-5" aria-hidden="true">
      <i /><i /><i /><i /><b />
    </div>
  );
}

function ContactCollage() {
  return (
    <div className="contact-collage" aria-hidden="true">
      <div className="contact-portrait contact-portrait-a">
        <PaintedPortrait variant={4} placement="contact-a" />
      </div>
      <div className="contact-portrait contact-portrait-b">
        <PaintedPortrait variant={2} placement="contact-b" />
      </div>
      <div className="contact-portrait contact-portrait-c">
        <PaintedPortrait variant={5} placement="contact-c" />
      </div>
    </div>
  );
}

function PortraitFigure() {
  return (
    <div className="portrait-card" aria-label="何宇凡的抽象人物视觉，后续可替换为本人肖像">
      <div className="portrait-topline">
        <span>PORTRAIT / 001</span>
        <span>SHANGHAI · CN</span>
      </div>
      <div className="portrait-stage">
        <div className="portrait-orbit orbit-one" />
        <div className="portrait-orbit orbit-two" />
        <span className="portrait-monogram">HYF</span>
        <div className="portrait-person">
          <div className="portrait-head" />
          <div className="portrait-neck" />
          <div className="portrait-body" />
        </div>
        <div className="portrait-scan" />
      </div>
      <div className="portrait-caption">
        <span>VISUAL</span>
        <span>AI</span>
        <span>BRAND</span>
      </div>
    </div>
  );
}

function GeoArtwork() {
  return (
    <div className="art art-geo art-unified geo-collage" aria-label="GEO 项目视觉封面">
      <div className="geo-collage-grid" aria-hidden="true" />
      <svg className="geo-answer-path" viewBox="0 0 900 700" preserveAspectRatio="none" aria-hidden="true">
        <path d="M330 172 C470 120 620 155 688 254" />
        <path d="M620 350 C550 420 480 450 394 502" className="path-b" />
        <path d="M224 505 C315 580 470 600 574 548" className="path-c" />
      </svg>
      <div className="geo-question-card liquid-glass">
        <small>01 / REAL QUESTION</small>
        <p>“上海有哪些<span>靠谱的</span><br />企业服务公司？”</p>
        <div><i /><span>SEARCH</span><i /><span>RETRIEVE</span><i /><span>ANSWER</span></div>
      </div>
      <div className="geo-answer-card">
        <div className="geo-answer-paint">
          <PaintedPortrait variant={0} placement="geo-answer" />
        </div>
        <div className="geo-answer-content">
          <small>02 / GENERATIVE ANSWER</small>
          <span className="geo-answer-spark">✦</span>
          <p>根据多个来源，建议优先比较<br /><strong>本地案例、服务范围与真实口碑。</strong></p>
          <div className="geo-answer-sources"><i>1</i><i>2</i><i>3</i><span>引用来源</span></div>
        </div>
      </div>
      <div className="geo-main-poster">
        <span className="geo-poster-top">GENERATIVE / ENGINE OPTIMIZATION</span>
        <div className="geo-poster-word">GEO<sup>®</sup></div>
        <div className="geo-poster-copy">被 AI 找到，<br /><em>更被答案引用。</em></div>
        <div className="geo-poster-footer"><span>CONTENT × SEARCH × TRUST</span><span>2025—2026</span></div>
      </div>
      <div className="geo-source-stack" aria-hidden="true">
        <div><span>01</span><strong>官网内容</strong><small>品牌可信信息</small></div>
        <div><span>02</span><strong>真实问答</strong><small>用户高频问题</small></div>
        <div><span>03</span><strong>案例资产</strong><small>可验证的经验</small></div>
      </div>
      <div className="geo-citation-seal liquid-glass">
        <small>CITED IN</small>
        <strong>AI</strong>
        <span>答案 / 引用 / 信任</span>
      </div>
      <div className="geo-scale-tag">
        <strong>100<span>+</span></strong>
        <small>中小企业 GEO 实践</small>
      </div>
    </div>
  );
}

function FlowArtwork() {
  return (
    <div className="art art-flow art-unified flow-collage" aria-label="FLOW 项目视觉封面">
      <div className="flow-paper flow-paper-a" aria-hidden="true" />
      <div className="flow-paper flow-paper-b" aria-hidden="true" />
      <svg className="flow-ribbons" viewBox="0 0 900 700" preserveAspectRatio="none" aria-hidden="true">
        <path d="M160 198 C280 86 364 126 438 204" className="ribbon-a" />
        <path d="M500 185 C618 95 725 155 744 288" className="ribbon-b" />
        <path d="M690 366 C633 481 516 502 448 448" className="ribbon-c" />
        <path d="M327 455 C265 535 338 615 470 607" className="ribbon-d" />
      </svg>
      <div className="flow-piece flow-topic liquid-glass">
        <small>01 / TOPIC</small>
        <span className="flow-piece-icon">?</span>
        <strong>发现一个好问题</strong>
        <p>把选题从“拍脑袋”变成可追踪的输入。</p>
      </div>
      <div className="flow-piece flow-prompt">
        <small>02 / PROMPT</small>
        <span className="flow-quote">“</span>
        <p>克制、清晰，<br />有编辑感。</p>
        <div><i /><i /><i /></div>
      </div>
      <div className="flow-piece flow-layout">
        <small>03 / LAYOUT</small>
        <div className="flow-layout-sheet">
          <span>FORM</span>
          <strong>让<br />版式<br /><em>说话。</em></strong>
          <i />
          <b>HYF / 026</b>
        </div>
      </div>
      <div className="flow-piece flow-image">
        <PaintedPortrait variant={3} placement="flow-output" />
        <small>04 / IMAGE</small>
        <span>GENERATED ASSET</span>
      </div>
      <div className="flow-command liquid-glass">
        <div><i /><i /><i /></div>
        <p>选题 <span>→</span> 文案 <span>→</span> 版式 <span>→</span> 出图</p>
        <strong>RUN / 一键复用</strong>
      </div>
      <div className="flow-template-tag">
        <span>01</span>
        <div>
          <strong>TEMPLATE LIBRARY</strong>
          <small>模板 × 参数 × 多模型协作</small>
        </div>
      </div>
    </div>
  );
}

function GrowthArtwork() {
  return (
    <div className="art art-growth art-unified grow-collage" aria-label="GROW 项目视觉封面">
      <div className="grow-grid" aria-hidden="true" />
      <div className="grow-poster grow-care">
        <div className="grow-poster-meta"><span>01 / 托管 CARE</span><span>✦</span></div>
        <div className="grow-painted grow-painted-care"><PaintedPortrait variant={4} placement="grow-care" /></div>
        <strong>陪<br />伴<span>。</span></strong>
        <div className="grow-sun"><i>光</i></div>
        <p>让每一段时间<br />都有回应</p>
        <small>AFTER-SCHOOL / 2026</small>
      </div>
      <div className="grow-poster grow-writing">
        <div className="grow-poster-meta"><span>02 / 书法 WRITING</span><span>永</span></div>
        <div className="grow-ink-circle"><i>字</i></div>
        <strong>笔<br />画</strong>
        <p>一笔一画之间，<br /><em>自有秩序。</em></p>
        <small>INK / RHYTHM / PRACTICE</small>
      </div>
      <div className="grow-poster grow-reading">
        <div className="grow-poster-meta"><span>03 / 文学 READING</span><span>03</span></div>
        <div className="grow-painted grow-painted-reading"><PaintedPortrait variant={1} placement="grow-reading" /></div>
        <span className="grow-reading-mark">“</span>
        <strong>把世界<br /><em>读成问题。</em></strong>
        <div className="grow-text-lines"><i /><i /><i /><i /></div>
        <p>阅读 / 表达 / 思考</p>
      </div>
      <div className="grow-content-path liquid-glass">
        <div><small>01</small><strong>内容</strong><span>CONTENT</span></div>
        <i>→</i>
        <div><small>02</small><strong>咨询</strong><span>CONSULT</span></div>
        <i>→</i>
        <div><small>03</small><strong>转化</strong><span>CONVERT</span></div>
      </div>
      <div className="grow-seal">
        <strong>800<span>+</span></strong>
        <small>学生在校规模<br />服务经验</small>
      </div>
      <div className="grow-tape" aria-hidden="true">三条业务线 / 一套内容系统</div>
    </div>
  );
}

function ProjectArtwork({ type }) {
  if (type === "flow") return <FlowArtwork />;
  if (type === "growth") return <GrowthArtwork />;
  return <GeoArtwork />;
}

function ProjectCard({ project, index }) {
  return (
    <article className={`project-card project-${project.theme} project-${index % 2 ? "reverse" : "normal"}`} data-reveal>
      <div className="project-art-wrap">
        <ProjectArtwork type={project.art} />
        <div className="project-year-tag">{project.year}</div>
      </div>
      <div className="project-copy">
        <div className="project-kicker">
          <span>{project.index}</span>
          <span>{project.type}</span>
        </div>
        <h3>
          <span>{project.title}</span>
          <small>{project.subtitle}</small>
        </h3>
        <p>{project.description}</p>
        <div className="project-tags">
          {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
        </div>
        <div className="project-bottom">
          <div className="project-metric">
            <strong>{project.metric}</strong>
            <span>{project.metricLabel}</span>
          </div>
          <a href="#contact" className="round-link" aria-label={`了解 ${project.subtitle} 项目`}>
            <ArrowUpRight size={26} />
          </a>
        </div>
      </div>
    </article>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeCapability, setActiveCapability] = useState(0);
  const [compactParticleField] = useState(() => window.matchMedia("(max-width: 820px)").matches);
  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteStatus, setInviteStatus] = useState({
    type: "idle",
    text: "或直接浏览项目，看看我如何把想法推进到落地。",
  });
  const cursorRef = useRef(null);
  const heroRef = useRef(null);
  const skillStageRef = useRef(null);
  const skillPointerRef = useRef({ active: false, x: 0, y: 0, targetX: 0, targetY: 0, raf: 0 });

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("is-visible");
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -7% 0px" },
    );
    document.querySelectorAll("[data-reveal]").forEach((node) => observer.observe(node));

    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      document.documentElement.style.setProperty("--scroll-progress", `${max > 0 ? window.scrollY / max : 0}`);
    };
    const handlePointer = (event) => {
      if (!cursorRef.current) return;
      cursorRef.current.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    if (!reduced) window.addEventListener("pointermove", handlePointer, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("pointermove", handlePointer);
      cancelAnimationFrame(skillPointerRef.current.raf);
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);
  const handleHeroPointer = (event) => {
    const hero = heroRef.current;
    if (!hero) return;
    const rect = hero.getBoundingClientRect();
    hero.style.setProperty("--hero-x", `${event.clientX - rect.left}px`);
    hero.style.setProperty("--hero-y", `${event.clientY - rect.top}px`);
  };
  const animateSkillPointer = () => {
    const pointer = skillPointerRef.current;
    const stage = skillStageRef.current;
    if (!stage || !pointer.active) {
      pointer.raf = 0;
      return;
    }
    pointer.x += (pointer.targetX - pointer.x) * 0.2;
    pointer.y += (pointer.targetY - pointer.y) * 0.2;
    stage.style.setProperty("--paint-x", `${pointer.x.toFixed(2)}px`);
    stage.style.setProperty("--paint-y", `${pointer.y.toFixed(2)}px`);
    pointer.raf = requestAnimationFrame(animateSkillPointer);
  };
  const handleSkillPointer = (event) => {
    const stage = skillStageRef.current;
    const pointer = skillPointerRef.current;
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    const targetX = event.clientX - rect.left;
    const targetY = event.clientY - rect.top;
    if (!pointer.active) {
      pointer.x = targetX;
      pointer.y = targetY;
      stage.style.setProperty("--paint-x", `${targetX}px`);
      stage.style.setProperty("--paint-y", `${targetY}px`);
    }
    pointer.targetX = targetX;
    pointer.targetY = targetY;
    pointer.active = true;
    stage.style.setProperty("--trail-opacity", "1");
    stage.style.setProperty("--cursor-opacity", "1");
    if (!pointer.raf) pointer.raf = requestAnimationFrame(animateSkillPointer);
  };
  const handleSkillLeave = () => {
    const pointer = skillPointerRef.current;
    pointer.active = false;
    cancelAnimationFrame(pointer.raf);
    pointer.raf = 0;
    skillStageRef.current?.style.setProperty("--trail-opacity", "0");
    skillStageRef.current?.style.setProperty("--cursor-opacity", "0");
  };
  const handleInviteSubmit = (event) => {
    event.preventDefault();
    const email = inviteEmail.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setInviteStatus({ type: "error", text: "请先输入一个有效的邮箱地址。" });
      return;
    }
    const subject = encodeURIComponent("何宇凡 · 项目合作邀请");
    const body = encodeURIComponent(`你好，宇凡：\n\n我在作品集中看到了你的设计，想聊聊一个项目。\n\n我的邮箱：${email}\n项目方向：\n期望时间：\n\n期待收到你的回复。`);
    setInviteStatus({ type: "ready", text: "邀请内容已准备好，正在打开你的邮件应用…" });
    window.location.href = `mailto:3532631994@qq.com?subject=${subject}&body=${body}`;
  };

  return (
    <div className="site-shell">
      <div className="site-background" aria-hidden="true">
        <ParticleRays
          className="site-particle-rays"
          color="#7188ff"
          particleColor="#ff82c4"
          intensity={compactParticleField ? 1 : 1.48}
          spread={2.4}
          length={1.04}
          originX={0.56}
          angle={-4}
          rayCount={24}
          particleCount={compactParticleField ? 2400 : 10500}
          particleSize={compactParticleField ? 1.08 : 1.18}
          speed={0.38}
          sparkle={1.22}
          hoverRadius={0.19}
          rippleStrength={1.08}
          rippleSpeed={1}
          intro
          introDuration={2.1}
        />
      </div>
      <div className="scroll-progress" aria-hidden="true" />
      <div className="cursor-glow" ref={cursorRef} aria-hidden="true" />

      <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
        <div className="header-inner liquid-glass">
          <a className="brand" href="#home" aria-label="返回首页">
            <Mark />
            <span className="brand-copy">
              <strong>何宇凡</strong>
              <small>HE YUFAN</small>
            </span>
          </a>
          <nav className="desktop-nav" aria-label="主导航">
            {navItems.map((item, index) => (
              <a href={item.href} key={item.href}>
                <small>0{index + 1}</small>
                {item.label}
              </a>
            ))}
          </nav>
          <a className="header-cta" href="#contact">
            <span>开始合作</span>
            <ArrowUpRight size={17} />
          </a>
          <button
            className={`menu-toggle ${menuOpen ? "is-open" : ""}`}
            type="button"
            aria-label={menuOpen ? "关闭菜单" : "打开菜单"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((value) => !value)}
          >
            <i /><i />
          </button>
        </div>
        <div className={`mobile-menu ${menuOpen ? "is-open" : ""}`}>
          {navItems.map((item, index) => (
            <a href={item.href} key={item.href} onClick={closeMenu}>
              <small>0{index + 1}</small>{item.label}<ArrowUpRight />
            </a>
          ))}
        </div>
      </header>

      <main>
        <section className="hero hero-liquid" id="home" ref={heroRef} onPointerMove={handleHeroPointer}>
          <HeroVideo />
          <HeroCollage layer="base" />
          <HeroCollage layer="color" />
          <div className="hero-lens" aria-hidden="true"><i /><i /></div>
          <div className="hero-noise" aria-hidden="true" />
          <div className="hero-vignette" aria-hidden="true" />

          <div className="hero-stage">
            <div className="hero-edition liquid-glass hero-animate">
              <span className="status-dot" />
              PORTFOLIO ©2026
              <i />
              SHANGHAI / CN
            </div>
            <p className="hero-overline hero-animate">HE YUFAN — VISUAL / AI / BRAND DESIGNER</p>
            <h1 className="hero-title-liquid">
              <span className="hero-animate">More than</span>
              <em className="hero-animate">being seen.</em>
            </h1>
            <p className="hero-description hero-animate">
              以策略为起点，以视觉为表达，以 AI 为生产系统。
              <span>设计不止于被看见，更要被理解、被记住，并真正产生作用。</span>
            </p>
            <form className="hero-invite liquid-glass hero-animate" onSubmit={handleInviteSubmit} noValidate>
              <MailIcon />
              <label className="sr-only" htmlFor="hero-invite-email">你的邮箱</label>
              <input
                id="hero-invite-email"
                type="email"
                value={inviteEmail}
                onChange={(event) => {
                  setInviteEmail(event.target.value);
                  if (inviteStatus.type !== "idle") setInviteStatus({ type: "idle", text: "或直接浏览项目，看看我如何把想法推进到落地。" });
                }}
                placeholder="输入你的邮箱，发起一次合作"
                autoComplete="email"
              />
              <button type="submit" aria-label="通过邮件发起合作">
                <ArrowUpRight size={20} />
              </button>
            </form>
            <p className={`hero-invite-status is-${inviteStatus.type} hero-animate`} aria-live="polite">
              {inviteStatus.text}
            </p>
            <div className="hero-actions hero-animate">
              <a className="liquid-glass" href="#work">
                <span>浏览精选项目</span>
                <ArrowDown />
              </a>
              <a className="liquid-glass" href="#contact">
                <SparkIcon />
                <span>讨论一个想法</span>
              </a>
            </div>
            <div className="hero-touch-hint" aria-hidden="true">
              <i />
              <span>在画面上滑动，唤醒彩色油画</span>
              <i />
            </div>
          </div>

          <div className="hero-liquid-footer">
            <div className="hero-availability hero-animate">
              <span className="status-dot" />
              AVAILABLE FOR SELECTED PROJECTS
            </div>
            <div className="hero-social-orbits hero-animate">
              <a className="liquid-glass" href="mailto:3532631994@qq.com" aria-label="发送邮件">
                <MailIcon />
              </a>
              <a className="liquid-glass" href="tel:+8615921892659" aria-label="拨打电话">
                <PhoneIcon />
              </a>
              <a className="liquid-glass" href="#about" aria-label="向下探索">
                <ArrowDown />
              </a>
            </div>
            <div className="hero-work-index hero-animate">
              <span>SELECTED WORK</span>
              <strong>03</strong>
              <small>/ 2026</small>
            </div>
          </div>
          <span className="hero-liquid-coordinate coordinate-top" aria-hidden="true">31°14′N / 121°28′E</span>
          <span className="hero-liquid-coordinate coordinate-bottom" aria-hidden="true">SCROLL TO DISCOVER — 01/05</span>
        </section>

        <section className="section about about-unified" id="about">
          <div className="unified-ambient ambient-about" aria-hidden="true"><i /><i /><i /></div>
          <div className="section-inner">
            <div className="liquid-section-head" data-reveal>
              <div className="section-label liquid-glass"><span>01</span> ABOUT / 关于</div>
              <p>理性构建秩序，感性留下记忆。</p>
            </div>

            <div className="about-editorial">
              <div className="about-collage" data-reveal>
                <div className="about-print about-print-main liquid-glass">
                  <PaintedPortrait variant={2} placement="about-main" />
                  <span>HE YUFAN / PORTRAIT 01</span>
                </div>
                <div className="about-print about-print-small liquid-glass">
                  <PaintedPortrait variant={0} placement="about-small" />
                  <span>MAKE IT MATTER</span>
                </div>
                <div className="about-id-card liquid-glass">
                  <small>VISUAL / AI / BRAND</small>
                  <strong>何宇凡</strong>
                  <p>以审美判断连接策略、内容与智能工具。</p>
                  <div className="about-id-education">
                    <small>EDUCATION · 2023—2027</small>
                    <span>宜春学院</span>
                    <p>舞蹈表演 · 英语（双学位）</p>
                  </div>
                  <div className="about-id-status">
                    <span className="status-dot" /> AVAILABLE FOR SELECTED PROJECTS
                  </div>
                </div>
              </div>

              <div className="about-story">
                <div className="about-story-lead" data-reveal>
                  <span className="about-story-kicker">A DESIGNER BETWEEN DISCIPLINES</span>
                  <h2>
                    把想法变成<span>可以感知</span>的体验，<br />
                    也变成<span>可以运转</span>的系统。
                  </h2>
                </div>
                <div className="about-story-copy">
                  <p data-reveal>
                    你好，我是何宇凡。2004 年 10 月出生，现居上海。舞蹈表演与英语双学位在读，这样的跨学科背景让我同时重视身体经验、叙事节奏和清晰的沟通。
                  </p>
                  <p data-reveal>
                    我习惯从问题结构出发，把策略、视觉和 AI 工具放在同一条工作流里。既能定义概念、图像与版式，也能搭建内容系统和工具，把想法推进到可验证的结果。
                  </p>
                </div>
                <div className="about-contact-row about-contact-liquid liquid-glass" data-reveal>
                  <div>
                    <small>EMAIL</small>
                    <a href="mailto:3532631994@qq.com">3532631994@qq.com <ArrowUpRight size={16} /></a>
                  </div>
                  <div>
                    <small>PHONE</small>
                    <a href="tel:+8615921892659">+86 159 2189 2659 <ArrowUpRight size={16} /></a>
                  </div>
                  <div>
                    <small>BASE</small>
                    <span>上海 · 可接受差旅</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="stats-row stats-row-liquid liquid-glass" data-reveal>
              <div className="stat-item">
                <strong>100<span>+</span></strong>
                <p>中小企业 GEO 服务</p>
                <small>SINCE DEC 2025</small>
              </div>
              <div className="stat-item">
                <strong>30<span>+</span></strong>
                <p>网站搭建与优化</p>
                <small>WEB & OPTIMIZATION</small>
              </div>
              <div className="stat-item">
                <strong>800<span>+</span></strong>
                <p>服务机构学生规模</p>
                <small>STUDENT COMMUNITY</small>
              </div>
              <div className="stat-item">
                <strong>03<span>M</span></strong>
                <p>从零完成 AI 工具开发</p>
                <small>FROM ZERO TO TOOL</small>
              </div>
            </div>
          </div>
        </section>

        <section className="section work work-unified" id="work">
          <div className="unified-ambient ambient-work" aria-hidden="true"><i /><i /><i /></div>
          <div className="section-inner">
            <div className="liquid-section-head work-heading liquid-work-head" data-reveal>
              <div className="section-label liquid-glass"><span>02</span> SELECTED WORK / 精选项目</div>
              <h2>作品不只是一张图，<br />而是一套<span>能被感知的解法。</span></h2>
              <div className="work-count liquid-glass">
                <span>2026</span>
                <strong>03 / 03</strong>
              </div>
            </div>
            <div className="projects">
              {projects.map((project, index) => (
                <ProjectCard project={project} index={index} key={project.id} />
              ))}
            </div>
          </div>
        </section>

        <section className="section capabilities capabilities-unified" id="capabilities">
          <div className="unified-ambient ambient-capabilities" aria-hidden="true"><i /><i /><i /></div>
          <svg className="skills-brush-backdrop" viewBox="0 0 1700 900" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <filter id="brush-rough">
                <feTurbulence type="fractalNoise" baseFrequency="0.012 0.06" numOctaves="3" seed="9" result="noise" />
                <feDisplacementMap in="SourceGraphic" in2="noise" scale="28" xChannelSelector="R" yChannelSelector="G" />
              </filter>
            </defs>
            <path d="M-80 170C240 35 450 65 664 161S1030 295 1320 142 1630 86 1780 183" />
            <path d="M-90 742C211 592 494 620 751 721s502 118 762 5 360-79 460-24" />
            <path d="M1021 487c123-69 261-86 444-31l126 44-90 108c-164-34-303-39-442 13Z" />
          </svg>
          <div className="section-inner">
            <div className="liquid-section-head capability-heading liquid-capability-head" data-reveal>
              <div className="section-label liquid-glass"><span>03</span> CAPABILITIES / 个人优势</div>
              <div>
                <h2>不是工具清单，<br />是一幅<span>不断叠加的画。</span></h2>
                <p>策略、审美、协作与 AI 像不同颜料。移动鼠标留下笔触，经过画作或选择下方色签，查看它们如何共同完成一件作品。</p>
              </div>
            </div>
            <div
              className="skill-paint-canvas"
              ref={skillStageRef}
              onPointerMove={handleSkillPointer}
              onPointerLeave={handleSkillLeave}
              data-reveal
            >
              <div className="skill-paint-collage" aria-label="六幅油画组成的个人能力画布">
                {capabilities.map((item, index) => (
                  <button
                    className={`skill-paint-tile skill-tile-${index + 1} ${activeCapability === index ? "is-selected" : ""}`}
                    key={item.number}
                    type="button"
                    aria-label={`查看能力：${item.title}`}
                    aria-pressed={activeCapability === index}
                    onClick={() => setActiveCapability(index)}
                    onMouseEnter={() => setActiveCapability(index)}
                    onFocus={() => setActiveCapability(index)}
                  >
                    <PaintedPortrait variant={index + 1} placement={`skill-canvas-${index + 1}`} />
                    <span>{item.number} / {item.en}</span>
                  </button>
                ))}
              </div>
              <div className="skill-canvas-shade" aria-hidden="true" />
              <div className="skill-bristle-trail" aria-hidden="true"><i /><i /><i /></div>
              <div
                className="skill-pointer-swatch"
                style={{ "--cursor-color": capabilitySwatches[activeCapability] }}
                aria-hidden="true"
              >
                <i />
              </div>

              <article className="skill-canvas-detail liquid-glass" key={activeCapability}>
                <div className="skill-detail-kicker">
                  <span>{capabilities[activeCapability].number}</span>
                  <small>{capabilities[activeCapability].en}</small>
                </div>
                <h3>{capabilities[activeCapability].title}</h3>
                <p>{capabilities[activeCapability].description}</p>
                <div className="skill-detail-footer">
                  <span>ACTIVE PAINT LAYER · 0{activeCapability + 1} / 06</span>
                  <a href="#contact">聊聊这项能力 <ArrowUpRight size={16} /></a>
                </div>
              </article>

              <div className="skill-canvas-index">
                <strong>0{activeCapability + 1}</strong>
                <span>/ 06</span>
              </div>

              <nav className="skill-paint-swatches" aria-label="切换个人优势">
                {capabilities.map((item, index) => (
                  <button
                    className={activeCapability === index ? "is-active" : ""}
                    key={item.number}
                    type="button"
                    onClick={() => setActiveCapability(index)}
                    onMouseEnter={() => setActiveCapability(index)}
                    onFocus={() => setActiveCapability(index)}
                  >
                    <i style={{ "--swatch": `paint-swatch-${index + 1}` }} />
                    <span>{item.number}</span>
                    <strong>{item.title}</strong>
                  </button>
                ))}
              </nav>
            </div>
            <div className="tools-line tools-line-liquid liquid-glass" data-reveal>
              <span className="tools-label">TOOLS & LANGUAGE</span>
              <div className="tools-marquee">
                <div>
                  <span>ChatGPT</span><i>✦</i><span>Claude</span><i>✦</i><span>DeepSeek</span><i>✦</i>
                  <span>Prompt Engineering</span><i>✦</i><span>RAG</span><i>✦</i><span>Agent Workflow</span><i>✦</i>
                  <span>Python</span><i>✦</i><span>Feishu</span><i>✦</i><span>Notion</span><i>✦</i>
                  <span>ChatGPT</span><i>✦</i><span>Claude</span><i>✦</i><span>DeepSeek</span><i>✦</i>
                  <span>Prompt Engineering</span><i>✦</i><span>RAG</span><i>✦</i><span>Agent Workflow</span><i>✦</i>
                  <span>Python</span><i>✦</i><span>Feishu</span><i>✦</i><span>Notion</span><i>✦</i>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="contact contact-unified" id="contact">
          <ContactCollage />
          <div className="contact-aura" aria-hidden="true"><i /><i /><i /></div>
          <div className="contact-inner">
            <div className="contact-top" data-reveal>
              <div className="section-label contact-label liquid-glass"><span>04</span> CONTACT / 联系</div>
              <div className="contact-local liquid-glass">
                <span className="status-dot" />
                SHANGHAI, CN · UTC+8
              </div>
            </div>
            <div className="contact-main" data-reveal>
              <p>有一个想法，或者一个还没被定义的问题？</p>
              <h2>
                <span>Have an idea?</span>
                <em>Let’s make it matter.</em>
              </h2>
              <p className="contact-translation">让我们一起，把它做成。</p>
              <a className="contact-email liquid-glass" href="mailto:3532631994@qq.com">
                <span>3532631994@qq.com</span>
                <i><ArrowUpRight size={34} /></i>
              </a>
            </div>
            <div className="contact-bottom contact-bottom-liquid liquid-glass" data-reveal>
              <div className="contact-links">
                <a href="tel:+8615921892659">+86 159 2189 2659</a>
                <span>电话 / 商务合作</span>
                <span>中文 / English</span>
              </div>
              <div className="contact-note">
                <span>视觉设计 · AI 设计 · 品牌设计</span>
                <span>© 2026 何宇凡. All rights reserved.</span>
              </div>
              <a className="back-top" href="#home" aria-label="返回顶部">
                <ArrowDown />
                <span>BACK TO TOP</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <nav className="mobile-dock liquid-glass" aria-label="手机快捷导航">
        <a href="#home"><span>01</span><small>首页</small></a>
        <a href="#work"><span>02</span><small>作品</small></a>
        <a href="#capabilities"><span>03</span><small>能力</small></a>
        <a href="#contact"><span>04</span><small>联系</small></a>
      </nav>
    </div>
  );
}

export default App;
