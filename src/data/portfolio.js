const siteProjects = [
  {
    name: "Agent Pad",
    summary: "Self-hosted workspace for running Claude Code, Codex, Copilot CLI, and Antigravity on your own machines from a browser. Review Git diffs, preview apps, and schedule tasks in one place.",
    stack: ["Go", "ACP", "WebSocket", "Fastify", "React", "SQLite"],
    shots: [
      { label: "Session & Inspector", src: "/assets/images/agent-pad-session-inspector.webp", width: 1600, height: 1000, alt: "Coding conversation beside the source file open in Agent Pad’s Inspector" },
      { label: "Git Changes", src: "/assets/images/agent-pad-changes.webp", width: 1600, height: 1200, alt: "Git diff in Agent Pad’s Changes panel" },
      { label: "App Preview", src: "/assets/images/agent-pad-preview.webp", width: 1600, height: 1200, alt: "Running web app in Agent Pad’s Preview panel" },
      { label: "Automation", src: "/assets/images/agent-pad-automation.webp", width: 1600, height: 1200, alt: "Scheduled Agent Pad task and its run history" },
      { label: "Devices", src: "/assets/images/agent-pad-devices.webp", width: 1920, height: 1200, alt: "Connected macOS, Windows, and Linux machines with available coding tools in Agent Pad" },
      { label: "Profiles", src: "/assets/images/agent-pad-profiles.webp", width: 1920, height: 1200, alt: "Reusable model and tool profiles for Codex, Claude, and GitHub Copilot in Agent Pad" },
      { label: "OS X Desktop", src: "/assets/images/agent-pad-osx-desktop.webp", width: 1600, height: 1000, alt: "Agent Pad workspace in the OS X Mountain Lion desktop layout" },
      { label: "XP Desktop", src: "/assets/images/agent-pad-xp-desktop.webp", width: 1600, height: 1000, alt: "Agent Pad workspace in the Windows XP desktop layout" }
    ],
    links: [
      { label: "Live", href: "https://agent-pad.981234.xyz/" },
      { label: "GitHub", href: "https://github.com/ichuan/agent-pad2" }
    ]
  },
  {
    name: "VRP - Voice Recorder Pro",
    summary: "Your watch remembers. Wear OS + Android voice recorder with all-day voice-activity listening, automatic phone sync, 25-language transcription, full-text search, and daily recaps.",
    stack: ["Wear OS", "Android", "Kotlin", "Python", "VAD", "ASR"],
    shots: [
      { label: "Library", src: "/assets/images/vrp-library.png", width: 1080, height: 1920, portrait: true, alt: "VRP phone library showing synced recordings" },
      { label: "Calendar", src: "/assets/images/vrp-calendar.png", width: 1080, height: 1920, portrait: true, alt: "VRP calendar view for browsing recordings by date" },
      { label: "Search", src: "/assets/images/vrp-search.png", width: 1080, height: 1920, portrait: true, alt: "VRP cross-date full-text transcript search" },
      { label: "Daily Recap", src: "/assets/images/vrp-recap.png", width: 1080, height: 1920, portrait: true, alt: "VRP daily recap with key points and action items" },
      { label: "Wear OS", src: "/assets/images/vrp-watch.png", width: 454, height: 454, alt: "VRP Wear OS watch app listening for voice" }
    ],
    links: [
      { label: "Live", href: "https://vrp.981234.xyz/" },
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.vrp" }
    ]
  },
  {
    name: "Shadowpair",
    summary: "Public technical preview for one-to-one remote collaboration. Share screen and audio from a Windows or macOS client, and get feedback in the browser.",
    stack: ["Rust", "Swift", "H.264", "WebCodecs"],
    shots: [
      { label: "Browser helper", src: "/assets/images/shadowpair-browser-helper.png", width: 1440, height: 1000, alt: "Shadowpair browser viewer showing the shared checkout code and a conversation about duplicate orders" },
      { label: "macOS host", src: "/assets/images/shadowpair-macos-host.png", width: 920, height: 1120, alt: "Shadowpair macOS host showing sharing controls and the conversation with the helper" }
    ],
    links: [{ label: "Live", href: "https://shadowpair.io/" }]
  },
  {
    name: "Portlight",
    summary: "Public HTTPS tunnel for local HTTP apps: expose a localhost port, get a shareable URL, and use it for previews, demos, webhooks, and agent workflows.",
    stack: ["Go", "CLI", "HTTPS tunnel", "Self-hosting", "Caddy"],
    shots: [{ src: "/assets/images/portlight-1.webp", width: 1400, height: 972, alt: "Portlight product website" }],
    links: [
      { label: "Live", href: "https://portlight.616.pub/" },
      { label: "Source", href: "https://github.com/ichuan/portlight" }
    ]
  },
  {
    name: "Birthday Pet",
    summary: "Windows desktop pet with click-to-talk, spoken replies, memory, and desktop tasks such as reading a web page and saving a summary in Notepad.",
    stack: ["Rust", "TypeScript", "Windows UI Automation", "ASR/TTS"],
    shots: [{ src: "/assets/images/birthday-pet-1.webp", width: 1400, height: 972, alt: "Birthday Pet product website" }],
    links: [{ label: "Live", href: "https://pet-backend.981234.xyz/" }]
  },
  {
    name: "Cloud Agent",
    summary: "Web-based AI software builder that turns product ideas into runnable web applications with planning, preview, file inspection, and deployment flow.",
    stack: ["Next.js", "AI Agent", "Sandbox", "Deployment"],
    shots: [{ src: "/assets/images/cloud-agent-1.webp", width: 1400, height: 838, alt: "Cloud Agent software builder interface" }],
    links: [
      { label: "Live", href: "https://cloudagent.cv/" },
      { label: "GitHub", href: "https://github.com/ichuan/cloud-agent" }
    ]
  },
  {
    name: "VIP - Voice Input Pro",
    summary: "Minimal cross-platform voice input tool for Windows and macOS. Dictate into any active app with instant online ASR or an on-demand local model for offline Chinese/English recognition.",
    stack: ["Rust", "Windows", "macOS", "Offline ASR", "Hotkey"],
    shots: [{ src: "/assets/images/vip-1.webp", width: 732, height: 840, portrait: true, alt: "VIP voice input app interface" }],
    links: [
      { label: "Live", href: "https://vip.981234.xyz/" },
      { label: "GitHub", href: "https://github.com/ichuan/vip" }
    ]
  },
  {
    name: "Terra Drive",
    summary: "Autonomous mower prototype combining cloud task management, onboard navigation, RTK/LiDAR sensing, and safety-oriented remote supervision.",
    stack: ["ROS 2", "Nav2", "Raspberry Pi", "Arduino", "MQTT"],
    shots: [
      { src: "/assets/images/terra-drive-1.webp", width: 1400, height: 973, alt: "Terra Drive cloud map interface" },
      { src: "/assets/images/terra-drive-2.webp", width: 1400, height: 973, alt: "Terra Drive robot telemetry interface" }
    ],
    links: [{ label: "GitHub", href: "https://github.com/ichuan/terra-drive" }]
  },
  {
    name: "Notes",
    summary: "Modern note-taking web app with rich text editing, search, sharing, AI chat over notes, and production-minded security defaults.",
    stack: ["React", "FastAPI", "Tiptap", "SQLite FTS5", "LanceDB"],
    shots: [{ src: "/assets/images/notes-1.webp", width: 1400, height: 1021, alt: "Notes rich text editor interface" }],
    links: [
      { label: "Live", href: "https://notes.981234.xyz/" },
      { label: "GitHub", href: "https://github.com/ichuan/notes2" }
    ]
  },
  {
    name: "Motion Games",
    summary: "Open-source browser game collection (MIT) that uses a camera for motion controls. No extra hardware is needed, and the games support Chinese and English.",
    stack: ["Web", "Camera", "Motion input", "Games"],
    shots: [{ src: "/assets/images/motion-games-1.webp", width: 1400, height: 1143, alt: "Motion Games browser game interface" }],
    links: [
      { label: "Live", href: "https://games.981234.xyz/" },
      { label: "Source", href: "https://github.com/ichuan/motion-games" }
    ]
  },
  {
    name: "Translator",
    summary: "Minimal English-Chinese translation PWA with automatic language detection, grammar correction, installable app behavior, and server-side API key protection.",
    stack: ["React", "Vite", "Hono", "PWA", "LLM"],
    shots: [{ src: "/assets/images/translator-1.webp", width: 1400, height: 961, alt: "Translator PWA interface" }],
    links: [
      { label: "Live", href: "https://translator.981234.xyz/" },
      { label: "GitHub", href: "https://github.com/ichuan/translator" }
    ]
  },
  {
    name: "MailMail",
    summary: "Open-source Windows 11 email client (MIT) built with Tauri v2, Rust, and React. Receives mail over IMAP, sends it over SMTP, and caches messages locally in SQLite for offline reading.",
    stack: ["Tauri v2", "Rust", "React", "IMAP", "Windows"],
    shots: [{ src: "/assets/images/mailmail-1.webp", width: 1400, height: 1056, alt: "MailMail Windows email client interface" }],
    links: [{ label: "Source", href: "https://github.com/ichuan/mailmail" }]
  }
];

const flagshipHighlights = [
  ["Go + ACP daemon", "Bridges Claude Code, Codex, Copilot CLI, and Antigravity over Agent Client Protocol."],
  ["Session continuity", "Active coding runs stay alive on your host across gateway disconnects and reconnects."],
  ["Git & live preview", "Inspect diffs, browse workspace files, and preview running web apps beside the chat."],
  ["Scheduled tasks", "Run recurring project jobs with history, plus classic OS X and XP desktop layouts."]
];

const stackGroups = [
  ["Agent Systems", ["Go", "ACP", "JSON-RPC", "WebSocket", "Task scheduling"]],
  ["Applications", ["React", "Next.js", "FastAPI", "Tauri", "React Native"]],
  ["Infrastructure", ["Docker", "Cloudflare", "Caddy", "Linux"]],
  ["Native & Media", ["Rust", "Swift", "H.264", "WebCodecs"]]
];

const zhCommon = {
  "nav.home": "首页",
  "nav.blog": "博客",
  "nav.portfolio": "作品集",
  "nav.about": "关于",
  "footer.rss": "RSS",
  "footer.copy": "© ichuan"
};

const zhHome = {
  title: "ichuan",
  "home.greeting": "独立构建自托管 AI 开发工具、原生桌面应用与生产级系统。",
  "home.sub": "这里是我的个人网站，记录正在做的项目、技术笔记与长期积累。",
  "home.latest": "最近文章",
  "home.allPosts": "全部文章",
  "home.selected": "代表项目",
  "home.allProjects": "查看完整作品集",
  "home.emptyPosts": "暂时还没有文章。",
  "link.Live": "在线访问",
  "link.Source": "源码",
  "proj.Agent Pad": "自托管浏览器工作区，用于远程运行 Claude Code、Codex、Copilot CLI 和 Antigravity。支持在一处审查 Git 改动、预览应用并安排定时任务。",
  "proj.VRP - Voice Recorder Pro": "让手表帮你记住这一天。Wear OS + Android 录音与回顾应用，支持全天人声检测监听、自动同步到手机、25 种语言转写、跨日期全文搜索与每日回顾。",
  "proj.VIP - Voice Input Pro": "面向 Windows 和 macOS 的极简跨平台语音输入工具。按住热键即可在任意应用输入，支持开箱即用的在线识别，也可按需下载本地模型实现中英文离线识别。",
  "proj.Shadowpair": "一对一远程协作公开技术预览版。支持从 Windows 或 macOS 客户端共享屏幕与音频，并在浏览器中实时协作反馈。"
};

const zhBlog = {
  title: "博客 - ichuan",
  "blog.heading": "博客",
  "blog.intro": "关于 AI 工具、原生应用、系统工程与独立开发的笔记和复盘。",
  "blog.rss": "订阅 RSS",
  "blog.back": "返回博客列表",
  "blog.empty": "暂时还没有文章。"
};

const zhAbout = {
  title: "关于 - ichuan",
  "about.heading": "关于",
  "about.p1": "我是 ichuan，一名全栈与 AI 产品工程师，长期独立完成 Web、移动端、桌面端应用以及底层基础设施的端到端交付。",
  "about.p2": "这几年主要关注自托管 AI 编程工作流、企业知识库检索问答、语音输入工具、原生桌面客户端以及实时音视频协作。",
  "about.nowHeading": "近期在做",
  "about.now1": "持续打磨 Agent Pad，把本地编程工具的远程会话、Git 审查、预览和定时任务整合成顺手的日常工作台。",
  "about.now2": "探索更低延迟的原生桌面与实时媒体协作体验（Shadowpair、VIP 等）。",
  "about.now3": "把日常踩坑和项目复盘沉淀到这个博客里。",
  "about.toolsHeading": "常用技术与工具",
  "about.tools": "主力语言是 TypeScript / React、Go、Rust 和 Python；日常偏爱简单、可控、可自托管的架构，常用 Docker、Caddy、SQLite 和 Cloudflare。",
  "about.contactHeading": "联系",
  "about.contact": "如果你想交流项目、合作，或查看完整的作品与工作经历，可以发邮件到 ",
  "about.portfolioLink": "查看作品集与履历"
};

const zhPortfolio = {
  title: "ichuan - 作品集与经历",
  "hero.role": "全栈 / AI 产品工程师",
  "hero.intro": "独立构建自托管 AI 开发工具、原生桌面应用与生产级系统。",
  "hero.years": "15+ 年",
  "hero.yearsSub": "系统与 Web",
  "flagship.eyebrow": "代表项目",
  "flagship.summary": "自托管浏览器工作区，用于远程运行 Claude Code、Codex、Copilot CLI 和 Antigravity。支持在一处审查 Git 改动、预览应用并安排定时任务。",
  "flagship.demo": "在线体验",
  "flagship.expand": "放大查看",
  "flagship.hl.0.t": "Go + ACP 守护进程",
  "flagship.hl.0.p": "通过 Agent Client Protocol 接入 Claude Code、Codex、Copilot CLI 与 Antigravity。",
  "flagship.hl.1.t": "会话断线续连",
  "flagship.hl.1.p": "网关断开重连时，宿主机上正在运行的编程会话保持存活不中断。",
  "flagship.hl.2.t": "Git 与实时预览",
  "flagship.hl.2.p": "在对话旁直接查看代码 diff、浏览工作区文件并预览运行中的 Web 应用。",
  "flagship.hl.3.t": "定时自动化",
  "flagship.hl.3.p": "支持周期性项目任务与执行记录，并提供经典 OS X 与 XP 桌面布局。",
  "section.selected": "精选项目",
  "section.experience": "经历概览",
  "section.more": "更多项目",
  "exp.0.tag": "AI 检索 · 内部工具",
  "exp.0.title": "企业级 AI 知识库",
  "exp.0.desc": "负责文档解析入库、向量与关键词混合召回、重排、LLM 问答、检索集群分片及内部对话界面。",
  "exp.1.tag": "交易 · 钱包 · 安全",
  "exp.1.title": "生产级系统基础",
  "exp.1.desc": "早期深耕交易所撮合、多币种钱包 REST API、KYC/2FA 流程、Web3 合约及 Web 漏洞扫描器。",
  "stack.0": "Agent 系统",
  "stack.1": "应用开发",
  "stack.2": "基础设施",
  "stack.3": "原生与音视频",
  "link.Live": "在线访问",
  "link.Source": "源码",
  "gallery.inspect": "查看 2 张截图",
  "footer.statusPrefix": "接受兼职、自由职业项目及合适的全职机会，欢迎联系：",
  "footer.note": "© ichuan · 仅展示公开项目记录。",
  "proj.Cloud Agent": "网页版 AI 软件构建工具，将产品想法转化为可运行的 Web 应用，支持规划、实时预览、文件检查与部署流程。",
  "proj.VRP - Voice Recorder Pro": "让手表帮你记住这一天。Wear OS + Android 录音与回顾应用，支持全天人声检测监听、自动同步到手机、25 种语言转写、跨日期全文搜索与每日回顾。",
  "proj.VIP - Voice Input Pro": "面向 Windows 和 macOS 的极简跨平台语音输入工具。按住热键即可在任意应用输入，支持开箱即用的在线识别，也可按需下载本地模型实现中英文离线识别。",
  "proj.Notes": "现代笔记 Web 应用，支持富文本编辑、全文与向量搜索、分享、基于笔记的 AI 问答及生产级安全默认配置。",
  "proj.Portlight": "面向本地 HTTP 应用的公开 HTTPS 隧道：暴露 localhost 端口获取可分享链接，适用于预览、演示、Webhook 与 Agent 工作流。",
  "proj.Shadowpair": "一对一远程协作公开技术预览版。支持从 Windows 或 macOS 客户端共享屏幕与音频，并在浏览器中实时协作反馈。",
  "proj.Birthday Pet": "Windows 桌面宠物语音助手，支持点击对话、语音回复、记忆功能，以及读取网页并整理保存到记事本等桌面任务。",
  "proj.Terra Drive": "自主割草机器人原型，结合云端任务管理、车端导航、RTK/激光雷达感知与安全优先的远程监管。",
  "proj.Motion Games": "MIT 开源浏览器体感游戏合集，通过摄像头识别动作，无需额外硬件，支持中英双语。",
  "proj.Translator": "极简中英互译 PWA，支持自动语言检测、语法纠错、可安装桌面体验及服务端 API Key 保护。",
  "proj.MailMail": "基于 Tauri v2、Rust 与 React 构建的 MIT 开源 Windows 11 邮件客户端，支持 IMAP 收信、SMTP 发信与 SQLite 本地离线缓存。",
  "shot.label.0": "会话与检查器",
  "shot.label.1": "Git 改动",
  "shot.label.2": "应用预览",
  "shot.label.3": "定时任务",
  "shot.label.4": "多设备管理",
  "shot.label.5": "配置档案",
  "shot.label.6": "OS X 桌面",
  "shot.label.7": "XP 桌面",
  "shot.alt.0": "Agent Pad 中编程对话与右侧源码检查器并排显示",
  "shot.alt.1": "Agent Pad 的 Git 改动（Changes）面板代码 diff 视图",
  "shot.alt.2": "Agent Pad 预览面板中实时运行的 Web 应用",
  "shot.alt.3": "Agent Pad 定时自动化任务与运行历史记录",
  "shot.alt.4": "Agent Pad 中已连接的 macOS、Windows 与 Linux 设备及可用编程工具",
  "shot.alt.5": "Agent Pad 中可复用的 Codex、Claude 与 GitHub Copilot 模型配置档案",
  "shot.alt.6": "OS X Mountain Lion 经典桌面布局下的 Agent Pad 工作区",
  "shot.alt.7": "Windows XP 经典桌面布局下的 Agent Pad 工作区"
};

module.exports = {
  siteProjects,
  flagshipHighlights,
  stackGroups,
  zhCommon,
  zhHome,
  zhBlog,
  zhAbout,
  zhPortfolio
};
