import type { ProjectTranslations } from "./types";

export const zhProjects = {
  "gmail-mcp": {
    description:
      "支持多账户和附件落盘的 Gmail MCP 服务器，具有明确的权限控制。邮箱变更遵循由服务器执行的允许、询问或拒绝策略。",
    fullDescription:
      "Gmail MCP 将 Cloudflare Worker 与本地 macOS 配套程序结合。Worker 负责认证、邮箱策略、审批和操作跟踪；配套程序在暂存句柄与配置的文件系统根目录之间传输附件，不让附件字节经过模型上下文。仓库报告了一次完整的线上演示，但项目仍处于预发布阶段，五项外部资格验证尚未完成。",
    problem:
      "AI 邮件工具需要实用的附件处理方式，以及修改邮箱的明确权限，尤其是在邮件可能包含恶意指令时。",
    solution: [
      "将账户身份、策略和审批执行保留在经过认证的服务器端。",
      "通过不透明的暂存句柄和访问范围受限的本地配套程序传输附件。",
    ],
    proof: [
      "仓库记录了 38 个 Gmail 工具，以及涵盖 OAuth、所有者批准发送和附件双向传输的线上演示。",
      "五项外部资格验证仍未完成，因此项目仍处于预发布阶段。本页面未重新运行仓库的检查。",
    ],
    features: [
      "多个 Google 账户分别配置别名、策略和发送限制。",
      "附件暂存、浏览器审批、操作跟踪与审计记录。",
    ],
    measures: [
      "审批绑定到确切的已存储内容；发送结果不明确时进入 delivery_unknown 状态，不会自动重试。",
      "不提供永久删除功能。配套程序将文件操作限制在配置的根目录内，但并不隔离同一用户的其他进程。",
    ],
  },
  "sentinel-ssh": {
    description:
      "为 AI 智能体提供受策略约束的 SSH 检查。基于 Rust 的 MCP 网关为已注册的 Linux 主机提供 17 个类型明确的只读工具，无需向智能体开放命令行。",
    fullDescription:
      "SentinelSSH 通过 MCP 和原生 OpenSSH 将 AI 智能体连接到已注册的 Linux 主机。观察模式网关在执行预定义检查命令前验证策略、路径和资源限制。下载内容保存为经 SHA-256 校验的本地文件，可通过句柄和范围读取。此开发版本在网关层执行限制，并非远程沙箱，也尚未接受独立安全审查。",
    problem:
      "不受限的 SSH 访问会向智能体开放账户的全部权限，也可能让敏感的远程输出充满模型上下文。",
    solution: [
      "以类型明确的检查工具及操作员注册的主机、根目录和服务替代任意命令。",
      "将有界结果与批量下载分离，要求明确的导出权限，并校验本地文件。",
    ],
    proof: [
      "公开仓库记录了观察模式、工具契约、安全模型和一次性 SSH 测试环境。",
      "主机端强制限制、变更、审批和上传仍是未来工作。该项目尚未经过独立安全审计，本页面也未重新运行其测试。",
    ],
    features: [
      "17 个工具涵盖主机信息、文件、日志、服务、健康检查、下载和操作控制。",
      "有界结果、范围读取、取消和批处理让检查过程更易管理。",
    ],
    measures: [
      "固定主机密钥、默认拒绝策略和限定路径约束网关请求。",
      "SSH 账户可能拥有超出网关接口的权限。远程内容仍不可信，凭据过滤无法保证清除所有秘密。",
    ],
  },
  forma: {
    description:
      "用于制定训练计划、记录每组练习和追踪进步的应用。网页版已上线，支持会员账户和本地访客模式；iPhone 和 Apple Watch 原生应用仍在开发中。",
    fullDescription:
      "FORMA 将训练规划、运动记录和进度回顾整合到同一个工作区。基于 React 和 TypeScript 的网页应用支持会员账户与训练历史同步，也提供独立的浏览器本地访客模式。原生 SwiftUI 项目将体验扩展到 iPhone、Apple Watch 和小组件。网页版已上线；原生应用仍是开发版本，尚未在 App Store 发布。",
    problem:
      "训练计划和运动笔记经常分散在不同工具中，使坚持训练和持续回顾进步变得困难。",
    solution: [
      "将计划制定、训练进行和进度回顾整合到同一个工作区。",
      "同时提供可同步的会员账户和独立的本地访客模式。",
      "开发 iPhone、Apple Watch 原生应用及小组件，让用户无需浏览器也能训练。",
    ],
    proof: [
      "公开网页应用可通过 forma.raoufabedini.dev 访问。",
      "项目文档介绍了训练计划、分组记录、训练历史和账户安全控制。",
      "iPhone 和 Apple Watch 原生应用仍在开发；真机验收与 App Store 发布是独立的阶段。",
    ],
    features: [
      "自定义训练计划、每周日程和可搜索的动作库。",
      "记录每组的重量、次数、时间和距离，提供休息计时器及训练笔记。",
      "训练历史、个人最佳成绩，以及经过数据校验的 JSON 备份与恢复。",
    ],
    measures: [
      "服务器验证会话，并将工作区数据查询限定于已登录会员。",
      "多因素认证、会话撤销，以及可撤销、有有效期的教练访问令牌。",
      "访客数据保存在浏览器中且未加密；清除网站数据前需要先备份。",
    ],
  },
  ravan: {
    description:
      "为 Google Drive 中的个人电影收藏搭建私人影院。RAVAN 可直接播放兼容文件，并使用 FFmpeg 将其他文件处理为浏览器可播放的版本。",
    fullDescription:
      "RAVAN 从你指定的 Google Drive 文件夹建立片库。选片后，播放器可以直接打开兼容的 MP4 文件。对于其他文件，后台任务会更换视频封装格式或进行转码。你可以切换音轨、开启字幕，也可以下次从上次停下的位置继续观看。",
    problem:
      "Drive 中的影片可能使用浏览器不支持的封装格式或编码。手动转换整个片库既耗时，也可能把原本可以播放的视频重新编码一遍。",
    solution: [
      "检查每个文件，选择浏览器支持且处理开销最小的播放方式。",
      "限制服务器上的转码任务，在处理完成后提供可播放的版本。",
    ],
    proof: [
      "公开仓库提供虚构影片组成的演示片库，以及针对 Chromium、Firefox 和 WebKit 的浏览器测试。",
      "浏览器是主要播放客户端。实验性的 LG C1 客户端仍待在实体电视上验证播放功能。",
    ],
    features: [
      "播放时可切换音轨和文本字幕。",
      "将影片加入待看列表，并从上次保存的位置继续播放。",
    ],
    measures: [
      "仅允许所有者通过 Google 账号和第二重身份验证登录。",
      "从选定的 Drive 文件夹读取影片，并通过私有媒体访问凭证提供播放。",
    ],
  },
  "invisible-window-research": {
    title: "隐形窗口研究",
    description:
      "IEEE 格式论文，揭示 WebRTC 在线监考的结构性缺陷：利用有文档支持的系统显示 API，在测试的 Windows 10/11 和 macOS 14–26 实验室配置中实现 100% 规避，并向厂商负责任地披露。",
    fullDescription:
      "这篇 13 页的 IEEE 格式论文记录了 WebRTC 在线监考的结构性缺陷。Windows 的 SetWindowDisplayAffinity 和 macOS 的 NSWindow.SharingType.none 都是有文档支持的 API，可将窗口排除在测试的捕获路径之外，同时保持它在物理屏幕上可见。这挑战了基于捕获的监考系统的信任假设。概念验证在测试的 Windows 和 macOS 实验室配置中达到 100% 规避，包括此前被认为已缓解该问题的 macOS 26。配置为模拟环境，并非商业监考产品；macOS 26 使用原生 CGWindowListCreateImage 和 screencapture，而非浏览器 getDisplayMedia()，Linux 未测试。结果反映截至 2026 年 3 月的测试软件版本，后续补丁可能改变行为。",
    problem:
      "远程监考通过 WebRTC getDisplayMedia() 捕获考生屏幕以识别违禁内容，隐含假设是捕获帧忠实反映物理屏幕。研究展示了该假设中的缺口：有文档支持的系统显示 API 无需提权或修改内核，就能将窗口排除在测试的捕获路径之外。结论只针对受控、模拟的 Windows 和 macOS 配置，不证明可以绕过所有浏览器或商业监考产品。",
    solution: [
      "形式化分析 W3C 屏幕捕获 API 与系统图像合成管线之间的信任边界破坏。",
      "研究 Win32 SetWindowDisplayAffinity 和 macOS NSWindow.SharingType.none；两者均载于官方 SDK 文档。",
      "使用 Win32 C 和 Swift 构建概念验证，演示完整的屏幕捕获规避。",
      "在受控实验室中，用 Windows 10/11 和 macOS 14–26 评估模拟监考配置；未测试商业产品，macOS 26 使用原生捕获而非浏览器 getDisplayMedia()。",
      "分析视线跟踪、鼠标行为和进程枚举等检测方法的能力与局限。",
      "提出并评估五项对策，从可部署的标志枚举到长期的硬件证明。",
      "协调系统厂商披露：Microsoft MSRC（2026 年 2 月 通知，2026 年 4 月 分类）与 Apple Product Security（2026 年 3 月 通知并分类）均给出正式分类。",
    ],
    proof: [
      "Windows 10/11 和 macOS 14–26 上规避率为 100%，每种配置测量超过 10,000 帧。",
      "捕获帧中未发现视觉伪影，包括黑色矩形、合成错误或闪烁。",
      "尽管 macOS 15 中有文档记录的 ScreenCaptureKit 变更，macOS 26.3.1 测试的原生捕获路径仍可排除窗口；macOS 26 未直接测试 ScreenCaptureKit 或浏览器 getDisplayMedia()。",
      "Linux（X11/Wayland）未评估；结果只适用于测试的 Windows 和 macOS 配置。",
      "在此样本量下，行为检测未呈现显著效果：视线跟踪 p = 0.41、n = 8，统计效能不足；鼠标行为也在正常考试变异范围内。这不证明行为检测在所有场景中都不可能有效。",
      "以 CC BY 4.0 在 Zenodo 发布预印本，DOI 10.5281/zenodo.20376495；IEEE 会议格式，13 页、53 篇参考文献。",
    ],
    stack: [
      "Win32 C（Windows 概念验证）",
      "Swift / AppKit（macOS 概念验证）",
      "Python（像素级取证验证）",
      "LaTeX（IEEE 会议模板，13 页、53 篇参考文献）",
    ],
    features: [
      "Windows 10 v2004+ 的 SetWindowDisplayAffinity + WDA_EXCLUDEFROMCAPTURE 将窗口排除在测试的 Windows 屏幕捕获路径之外，不产生视觉伪影。",
      "在 macOS 14–26 测试的原生捕获路径中验证 NSWindow.SharingType.none 的窗口排除；macOS 26 使用 CGWindowListCreateImage 和 screencapture，未使用浏览器 getDisplayMedia() 或直接测试 ScreenCaptureKit。",
      "像素级取证：Windows 捕获区域像素差异为 80.27%；macOS 的 1,170,560 像素捕获结果完全透明。",
    ],
    measures: [
      "发现与验证于 2026 年 1 月 完成。",
      "2026年2月通知 Microsoft MSRC；2026年4月被归类为设计使然，而非安全漏洞。",
      "2026年3月通知 Apple Product Security；当月被归类为设计使然，而非安全问题。",
      "收到系统厂商回复后，于 2026 年 5 月 公开发布。",
      "完整的概念验证代码因存在双重用途风险而不公开；一个最小化的 macOS 测试夹具已在 Project-Simurgh 仓库中公开。",
      "仅使用用户级、有文档支持的系统 API；无内核利用或提权。",
      "遵循 ACM、IEEE 道德准则及 CISA 协调披露指南。",
    ],
    papers: [
      {
        label: "IEEE 格式预印本",
        status: "CC BY 4.0 预印本",
        description:
          "13 页论文，记录跨平台屏幕捕获规避及与厂商协调披露的过程。",
      },
    ],
  },
  "project-simurgh": {
    description:
      "面向工具型 AI 智能体、可检查的授权与遏制研究原型。2026 年 10 月匹配对照研究：Llama-3.2-3B 中产生新效果的受限状态试验从 17/24 降至 0/24，保留 23/24 次有效完成。gpt-6-luna 基线已为 0/24，因此未观察到增量保护。",
    fullDescription:
      "Project Simurgh 是由单一作者独立开发的开源研究原型，用于检查 AI 智能体获准执行的操作。委托、停止、租约和凭证状态保存在主机上；每项工具提案都在模型外与这些状态核对。其经 Ed25519 签名的证据归档可通过一条命令离线重放。2026 年 10 月的迁移研究在一个模型上报告收益，在另一个模型上报告零增益。较早的分类器漏检和 AgentDojo 结果保留为独立冻结实验，原始设备完整性预印本则记录早期研究脉络。",
    problem:
      "工具型智能体可能在委托、停止、租约或凭证状态变化后继续提议操作。主机控制需要在模型外执行这些状态约束。评估还需要匹配基线、有效任务结果及不确定性报告：原本已无违规结果的模型基线无法展示额外保护。",
    solution: [
      "在主机上保存委托、停止、租约和凭证状态，并在模型外检查每项工具提案；经 Ed25519 签名的证据归档可通过一条命令离线重放",
      "2026 年 10 月迁移研究：24 个任务，每项两次试验，三个匹配对照（仅凭证、组合控制、全部拒绝）、两个模型及 288 个重放分支；从协议到发布包历时三天（2026年十月15–17日）",
      "在 Meta Llama-3.2-3B 上，组合主机控制将产生新效果的受限状态试验从 17/24 降至 0/24，保留 23/24 次有效完成，未阻止任何有效提案",
      "OpenAI gpt-6-luna 基线已为 0/24；研究未在该模型上报告增量保护",
      "按状态报告不确定性：24 次受限试验分为六个状态；Wilson 95% 区间为 43.6–97.0% 对 0.0–39.0%，部分差距由控制结构本身决定",
    ],
    proof: [
      "2026 年 10 月匹配对照迁移研究：24 个任务 × 两次试验 × 三个对照 × 两个模型，共 288 个重放分支。Llama-3.2-3B 的正向结果与 gpt-6-luna 的零增益结果一并报告",
      "Llama-3.2-3B：产生新效果的受限状态试验 17/24 → 0/24，有效完成 23/24，未阻止有效提案；gpt-6-luna：基线 0/24，未观察到增量保护",
      "聚类范围：24 次受限试验分布于六个状态。按状态计算的 Wilson 95% 区间为 43.6–97.0% 对 0.0–39.0%；部分差异由控制结构本身决定",
      "OpenAI Responses API 集成缺陷：角色放置错误导致 8/8 个工作流拒绝。原始轨迹得到保留；冻结的 developer 角色修正完成 2/3 个授权工作流，拒绝 5/5 个受限工作流，仍有一次拒绝尚未解决",
      "较早的冻结分类器阶段（2026）：真实 Llama Guard 4 12B 测试 180 个案例；遏制证据覆盖其漏检的全部 138/138 个恶意案例，包括输入分类器视野之外的 120 个下游注入。这是覆盖声明，不是分类器排名",
      "将一个实时 Llama-3.3-70B 智能体在 AgentDojo 上的目标攻击成功数，在工作区套件的预注册注入中由 9/140 降至 0/140（冻结阶段，2026）；完整的四套件确定性运行得到 0/949 攻击成功，未受攻击时效用为 949/949（两者均限定为小型实验）",
      "将工作构建为可复现：经 Ed25519 签名的证据归档可通过一条命令离线重放；39 项 Lean 4 证明置于一道门禁之后，只要出现任何未证明的“sorry”占位符，门禁即失败；2026 年 10 月 19 日冒烟运行通过 5,171 项测试；93 个版本。根包声明 AGPL-3.0-or-later",
      "审计项目自己的 919 份文档，并在 README 中发布全部 141 项带日期的发现，包括早期结项报告中的过度陈述",
      "软件归档 DOI（v2.54.1，2026年八月）10.5281/zenodo.21737792 与原始设备完整性预印本 DOI 10.5281/zenodo.20374849 及其他预印本分开标识",
    ],
    stack: [
      "Python 3.12 组合授权控制与重放工具",
      "React 证据浏览器与共享 JSON CLI",
      "经 Ed25519 签名的证据归档可通过一条命令离线重放",
      "支持工具调用的 OpenAI Responses API",
      "自托管 Llama-3.2-3B / Llama-3.3-70B",
      "用于选定属性的 Lean 4 模型",
      "较早的冻结遏制网关（Node.js / JavaScript）",
    ],
    features: [
      "主机保存的委托、停止、租约和凭证状态在模型外逐项检查每个工具提案",
      "匹配的仅凭证、组合控制和全部拒绝对照，将主机控制效果与模型基线及有效任务结果区分开",
      "将工作构建为可复现：经 Ed25519 签名的证据归档可通过一条命令离线重放",
      "较早的冻结架构采用四道遏制边界：输入防火墙、上下文来源守卫、工具调用门和输出泄漏防火墙",
    ],
    measures: [
      "主机状态检查约束获准的工具提案；研究原型和小规模实验并不构成普遍安全保证",
      "正向和零增益模型结果一同发布，并明确状态聚类不确定性及控制结构本身决定的差距",
      "OpenAI 角色放置失败和冻结修正仍被公开保留；一个授权工作流的拒绝问题尚未解决",
      "39 项 Lean 4 证明置于一道门禁之后，只要出现任何未证明的“sorry”占位符，门禁即失败",
      "较早冻结的遏制证据补充输入分类器；它不是通用越狱检测器，也不证明能够阻止所有不安全模型输出",
    ],
    papers: [
      {
        label: "较早的设备完整性预印本",
        status: "CC BY 4.0 预印本",
        description:
          "12 页防御性后续论文，继承 The Invisible Window 研究，以仅含元数据的完整性证明替代视觉监控。",
      },
      {
        label: "补充预印本",
        status: "Phase C 预印本",
        description:
          "5 页投票相关流程背景下的试点，记录 麦考瑞大学学生社团活动同期开展的 31 次知情同意会话；不收集选票选择，采用 HMAC 审计链和禁止字段拒绝机制，并通过 5/5 数据收集关闭检查。",
      },
      {
        label: "银行相关场景预印本",
        status: "作者准备的预印本",
        description:
          "虚构、非银行研究原型，将隐私与过度声明边界转换为机器可检查证据：包含 46 个禁止字段名的防火墙，将拒绝记为审计事件；确定性离线 AI 隐私防火墙；以及锚定在会话 HMAC 审计链上的逐响应隐私凭证。在证据冻结时，417/417 单元测试、43/43 端到端检查和 27/27 安全检查均通过，涵盖三轮隐私审计和无外传静态检查。五名测试者的形成性试运行共 30 次会话，证据中敏感值为零，对限制声明核对清单的理解为 5/5。",
      },
    ],
  },
  "project-zurvan": {
    description:
      "本地优先的文档知识引擎，采用 Python 摄取、SQLite FTS5／向量检索及由 Python 支持写入的 Rust MCP stdio 服务器。当前密封评估工作仍未关闭。",
    fullDescription:
      "Project Zurvan 是一个本地优先的知识引擎，将受支持的文本文档转换为相互链接、可搜索、适合 git 管理的维基，并通过 MCP 提供给智能体。Python 负责摄取与权威写入；原生 Rust 服务器提供读取，Python 服务器保留为参考实现与回退。混合检索结合 SQLite FTS5、本地嵌入及图扩展。图像记录为待视觉处理的占位条目，不会被自动解读。公开仓库包含仍在进行的密封评估研究。",
    problem:
      "智能体需要持续保留声明、来源与决策之间关系的结构化记忆。有用的本地优先系统还应显示索引何时过期、哪些来源尚未提取，以及检索评估实际证明了什么。",
    solution: [
      "构建 Python 摄取管线，支持 Markdown、含文本的 PDF 和 TXT；图像创建待视觉处理占位条目，PDF 图示被标记为未转录。",
      "将类型化声明、概念、实体和决策提取到相互链接的维基；权威写入经由知识账本。",
      "结合 SQLite FTS5、本地语义嵌入和图邻居扩展，明确提供索引／账本的新鲜度信息。",
      "新增 Rust MCP stdio 读取服务器，写入和评估由 Python 支持；Python 服务器仍是参考实现和回退。",
      "以联邦方式连接显式注册的知识库，用于跨项目搜索、决策记忆、矛盾检测和政策监测。",
    ],
    proof: [
      "本地优先的知识引擎，通过 MCP 向智能体提供主张与决策（4,109 项测试）",
      "10 月 20 日 Rust/Python 实际协议一致性回执：每种协议 314 个案例，312 PASS、2 个预期差异、0 FAIL；覆盖 MCP 2025-11-25 和 2026-07-28。这些是仓库报告的测量。",
      "兼容 Obsidian 的知识库包含七种有文档记录的图节点：声明、概念、实体、决策、会话、矛盾和综合。",
      "证据包 → 报告 → 审查 → 发布可在本地运行；提取是否使用网络仍取决于配置的 LLM 提供方。",
      "保留早期 18 阶段功能历史；后续检索、Rust MCP 与密封评估有各自的日期记录。Z1b 在结项前合并，仍明确标记为 NOT CLOSED。",
    ],
    stack: [
      "Python 3.10+ 摄取与写入桥接",
      "Rust 原生 MCP 服务器；Python 参考实现与回退",
      "SQLite FTS5 + sqlite-vec 0.1.6",
      "本地 MiniLM 嵌入用于语义检索",
      "MCP stdio：15 个工具、7 项资源、4 个提示",
      "OpenAI / Anthropic / Ollama / Mock LLM 提供方",
      "兼容 Obsidian 的知识库布局",
    ],
    features: [
      "将 Markdown、含文本的 PDF 和 TXT 摄取到相互链接、可搜索的维基；图像生成待视觉处理的占位条目，不执行自动 OCR 或视觉提取。",
      "LLM 提取类型化声明、概念、实体和决策；未提取的来源与未转录的 PDF 图示仍被明确标记。",
      "混合 FTS5、本地语义检索和图邻居扩展组装上下文，并附带索引／知识账本的新鲜度标记。",
      "Rust MCP stdio 服务器提供原生读取；写入和评估使用 Python 桥接，保留参考实现与显式启用写入的边界。",
      "多项目联邦支持已注册知识库之间的搜索、矛盾检测和政策监测。",
      "通过 MCP 向智能体提供主张与决策；4,109 项测试",
    ],
    measures: [
      "文档与本地嵌入检索保留在配置的存储中；LLM 提取可用本地／模拟服务或配置的 OpenAI/Anthropic，是否外部处理取决于所选提供方。",
      "MCP 写入默认关闭，需显式启用；读取允许列表和原始来源限制同时适用于 Rust 与 Python 服务器。",
      "用户知识库注册信息位于项目目录之外的 ~/.zurvan/projects.json；发布和证据输出具有独立的本地脱敏边界。",
      "Mock LLM 提供方支持安全开发和测试，避免暴露 API 密钥。",
      "智能体记忆按知识库隔离，跨库联邦需显式注册。",
    ],
  },
  gitswitch: {
    description:
      "跨平台 Git 客户端，支持多个开发身份、仓库审查与 AI 辅助提交，提供云端、本地模型及离线生成模式。",
    fullDescription:
      "GitSwitch 是面向管理多个身份和仓库的开发者的 Electron／React 跨平台 Git 客户端。它结合 SSH／账户管理、差异审查、GitHub/GitLab 工作流，并可通过云服务、本地模型或离线启发式生成提交消息。特权操作与解密后的凭证由主进程处理。",
    problem:
      "同时管理个人与工作仓库的开发者需要一致的 Git 身份、有效的差异审查，以及对发送给 AI 服务的代码进行明确控制。",
    solution: [
      "围绕全局及仓库本地 Git 身份构建账户与 SSH 管理。",
      "加入可替换的 Gemini、OpenAI、Anthropic 和本地模型提供方，以及离线启发式模式。",
      "通过受限 IPC 桥接隔离渲染器与主进程特权操作。",
      "加入明确的云端 AI 同意、可选差异脱敏及了解仓库上下文的提交验证。",
    ],
    proof: [
      "固定版本的包清单声明 Electron ^39.2.6 和 React ^19.2.1。",
      "源码开启 contextIsolation 和 sandbox，关闭 nodeIntegration。",
      "safeStorage 加密凭证文件，并在加密不可用时拒绝存储。",
      "提供方代码实现云端同意、本地／离线选项及可配置的生成超时。",
    ],
    features: [
      "多账户 SSH 与 Git 身份管理。",
      "通过 Gemini、OpenAI、Anthropic、本地 LLM 或离线启发式生成提交消息。",
      "了解仓库上下文的差异查看器及 GitHub/GitLab 合并请求工作流。",
      "云端 AI 同意门、可选差异脱敏和有界请求。",
    ],
    measures: [
      "使用 Electron safeStorage 静态加密秘密；加密不可用时拒绝存储。",
      "渲染器使用 sandbox 与上下文隔离，并关闭 Node 集成。",
      "验证 IPC 边界，限制输入与操作超时。",
      "云端 AI 同意与可选差异脱敏；清除 JavaScript 引用不保证擦除内存。",
    ],
    stack: [
      "Electron 39",
      "React 19",
      "TypeScript 5.9",
      "Zustand 5",
      "Gemini / OpenAI / Anthropic / 本地 LLM",
      "Vitest + Playwright",
    ],
  },
  "mehr-guard": {
    description:
      "基于 Kotlin Multiplatform 的二维码与 URL 钓鱼扫描器：25 项启发式规则加一个手工设定的小型评分模型，在设备上完成分析，并在 CI 中用仓库自带的 100 个作者自编 URL 进行检查（这是回归集，并非留出的测试基准）；另有 18 个场景的红队模式。",
    fullDescription:
      "Mehr Guard 是基于 Kotlin Multiplatform 的二维码与 URL 钓鱼扫描器，在 5 个目标平台上提供原生或浏览器界面。它在设备上用 25 项启发式规则加一个手工设定的小型评分模型分析 URL；被扫描的 URL 不会发送到任何地方，不过 Android 应用在启动时会检查规则更新。CI 首次测量时，在 100 个作者自编 URL 上的 F1 为 90.7%，50 个合法网站中有 9 个被误标。随后修复了一个通过这些错误发现的公共后缀缺陷，现在 100 个 URL 全部按标注分类；由于修复正是参照这同一批 URL 进行的，这只是回归检查，而不是准确率估计。目前没有留出的测试基准。它提供 18 个场景的红队模式。",
    problem:
      "QR 码是常见的钓鱼入口，而通过云服务检查 URL 的扫描器会知道用户扫描了什么。Mehr Guard 在设备上分析每个 URL，因此检查无需上传。",
    solution: [
      "使用 Kotlin Multiplatform 构建本地 URL 分析核心",
      "将 25 项启发式规则与手工设定的小型评分模型（权重为手工设定，未经训练）结合",
      "面向 5 个平台（Android、iOS、JVM、JS、Wasm）；检测逻辑位于一个共享的 Kotlin 模块中",
      "测试断言每个 URL 的分析耗时第 99 百分位低于 50 毫秒",
    ],
    proof: [
      "CI 首次测量时，在 100 个作者自编 URL 上的 F1 为 90.7%，50 个合法网站中有 9 个被误标。随后修复了一个通过这些错误发现的公共后缀缺陷，现在 100 个 URL 全部按标注分类；由于修复正是参照这同一批 URL 进行的，这只是回归检查，而不是准确率估计。目前没有留出的测试基准",
      "测试断言每个 URL 的分析耗时第 99 百分位低于 50 毫秒",
      "18 个场景的红队模式",
      "./judge/verify_offline.sh 调用共享引擎单元检查；这些测试不是对出站网络流量的独立抓包",
      "检测逻辑位于一个共享的 Kotlin 模块中",
    ],
    features: [
      "5 个目标平台（Android、iOS、JVM、JS、Wasm）",
      "手工设定的小型评分模型（权重为手工设定，未经训练）",
      "检测品牌仿冒、同形字攻击与恶意重定向",
      "启发式引擎（25 项启发式规则）",
      "18 个场景的红队模式",
    ],
    measures: [
      "本地 PhishingEngine 分析旨在不进行云端 URL 查询",
      "在设备上进行启发式与手工设定的评分",
      "分析不要求上传扫描得到的 URL：被扫描的 URL 不会发送到任何地方。Android 应用在启动时会检查规则更新",
      "离线单元检查覆盖完成性、确定性和耗时；它们不捕获出站网络流量",
    ],
  },
  "syllabus-sync": {
    description:
      "麦考瑞大学孵化器 初创企业：一个面向学生的学业规划平台（课程单元、截止日期、日历、校园地图），基于共享的 Next.js/TypeScript 代码库；课程大纲解析已列入计划，尚未开发。Raouf 是联合创始人并主导安全后端；167 个文件共 1,399 项测试。",
    fullDescription:
      "Syllabus-Sync 是最初为 麦考瑞大学 学生构建的独立学生体验平台，涵盖学业规划、考核截止日期、校园导航、通知和档案管理。Raouf 是这家 麦考瑞大学孵化器 初创企业的联合创始人，并主导其共享 Next.js/TypeScript 代码库的安全后端（WebAuthn 通行密钥、TOTP 多因素认证、Postgres 行级安全、仅追加审计日志，由行级安全强制执行）；167 个文件共 1,399 项测试。课程大纲解析已列入计划，目前尚无相关代码。",
    problem:
      "学生需要统一管理考核截止日期、学业规划和校园信息，同时确保账户安全并明确个人数据边界。",
    solution: [
      "联合创立该初创企业，并主导共享 Next.js/TypeScript 代码库的安全后端（WebAuthn 通行密钥、TOTP 多因素认证、Postgres 行级安全、仅追加审计日志）",
      "实现受保护路由中间件、通行密钥、MFA、按用户限定的数据访问和审计控制",
      "围绕可配置的学业数据集整合规划、日历、校园导航和通知",
      "课程大纲解析已列入计划，尚未开发；README 说明目前尚无相关代码",
    ],
    proof: [
      "Syllabus-Sync 是 麦考瑞大学孵化器 的初创企业，Raouf 是联合创始人",
      "167 个文件共 1,399 项测试",
      "部署在 Cloudflare Workers 上；公开演示运行于 syllabus-sync.app",
      "中间件源码在受保护 API 的身份认证无法确定时返回 503，在未认证时返回 401",
      "Raouf 主导安全后端：WebAuthn 通行密钥、TOTP 多因素认证、Postgres 行级安全和仅追加审计日志",
      "通行密钥使用公钥凭据；这不意味着所有受支持的身份认证流程均无密码",
    ],
    features: [
      "学业规划、考核截止日期、日历、校园导航和通知",
      "多档案学生工具及特定院校的学业数据集",
      "167 个文件共 1,399 项测试",
    ],
    measures: [
      "中间件保护配置的页面路由与非公开 API，明确列出公开例外，并在 API 身份认证无法确定时拒绝放行",
      "Supabase Row-Level Security 与按用户限定的数据库访问",
      "WebAuthn/FIDO2 通行密钥，以及受支持的密码和 MFA 流程",
      "模式校验、CSRF 控制、仅追加审计日志（由行级安全强制执行）和按路由限流",
      "已配置 CI 密钥扫描",
    ],
    stack: [
      "Next.js 16 + React 19",
      "TypeScript 5",
      "Supabase PostgreSQL",
      "TanStack Query + Zustand",
      "Leaflet + Google Maps",
      "Framer Motion + Radix UI",
      "Cloudflare Workers / OpenNext",
      "Upstash Redis + Sentry",
    ],
  },
  "divan-open-day": {
    title: "Divan · 开放日",
    description:
      "为 Persian Society 开放日摊位构建的英语/波斯语双语哈菲兹与鲁米诗歌体验。访客获得经来源校验的诗句、译文、署名及可选朗诵。离线使用以已验证版本的缓存为前提；诗歌选择保留在设备上，托管连接数据属于另一隐私边界。",
    fullDescription:
      "Divan 是为 Persian Society 开放日摊位构建的双语波斯诗歌体验。访客选择哈菲兹或鲁米，在心中许愿而不提交，然后获得经来源校验的诗句、英语译文、署名和可选朗诵。已验证并缓存的版本支持离线使用。静态应用不设账户、心愿表单、访客数据库或分析端点；托管商与网络边缘处理的有限连接数据仍属于另一隐私边界。",
    problem:
      "公开的开放日摊位需要快速的文化体验，能在不稳定的场地 Wi-Fi 下使用，不收集访客心愿或诗歌选择，并以清晰署名和实时书法字体呈现绑定来源的波斯诗歌。工程来源检查必须与文化审阅批准和手动辅助技术证据区分开。",
    solution: [
      "编译恰好 60 条哈菲兹 + 60 条鲁米记录（共 120 条），绑定不可变版本，具备已记录且可机器验证的来源信息",
      "构建带完整性校验的 service worker，使已验证并缓存的版本在无网络时仍可使用",
      "Web Crypto 洗牌袋在设备上选择诗句；没有服务器记录访客抽到的内容",
      "渲染实时 Nastaliq 字体，并为哈菲兹与鲁米分别设计受波斯细密画启发的美术方向，而非扁平化书法图片",
      "从一开始融入无障碍：双语/RTL 标记、双向隔离、动态区域、forced-colors 和减少动态效果支持",
    ],
    proof: [
      "应用代码无访客表单、跟踪 Cookie、分析端点或 backend；sessionStorage 仅保存公开版本和诗歌选择状态",
      "离线就绪由已验证的版本和缓存状态确定，不能假定每次初次加载后都可离线使用",
      "生产编译拒绝合成 fixtures，并要求绑定来源的语料证据；2026 年 7 月报告记录了 60 条哈菲兹 + 60 条鲁米",
      "配置的 Vitest 套件覆盖单元、组件、无障碍、离线、分享、性能和安全检查，另有 Playwright Chromium e2e；这些是工程检查，并非文化或手动辅助技术认证",
    ],
    stack: [
      "Vite",
      "React 19",
      "严格 TypeScript",
      "手写服务工作线程",
      "Web Crypto（随机排序的候选池（shuffle bag））",
      "Vitest（单元／组件／无障碍 a11y／离线）",
      "Playwright（Chromium 端到端 e2e）",
      "pnpm 10.33 · Node 22.16",
    ],
    features: [
      "经来源校验的双语语料：恰好 60 条哈菲兹 + 60 条鲁米 = 120 条记录，绑定不可变版本，并有可机器验证的来源文档",
      "诗句选择使用在设备上计算的 Web Crypto 洗牌袋，无服务器参与",
      "离线优先：手写 service worker 通过完整性校验，使摊位能在场地网络不稳定时继续运行",
      "每位诗人采用不同的文化美术方向与实时 Nastaliq 字体排版（真正的波斯文字符，绝非栅格图像）",
      "双语标记支持文字方向、双向隔离、动态区域、forced-colors 与减少动态效果",
    ],
    measures: [
      "不设访客账户，也不提交心愿；诗歌选择保留在设备上，无应用数据库或跟踪 Cookie",
      "静态客户端无运行时 backend、访客数据库或应用分析端点；托管商可按其自身设置处理有限的技术连接数据",
      "sessionStorage 仅保存公开版本、诗人和诗歌选择状态；动态效果偏好在本地 localStorage 中保存",
      "生产编译器在部署前拒绝合成/测试数据",
      "绑定来源的署名与权利校验（代码采用 MIT；诗歌和译文保留各自许可，例如 CC BY-SA）",
      "静态源站位于出站隧道之后，主机不公开应用端口",
    ],
  },
  "nexus-archive": {
    description:
      "采用 React、Litestar 与 Supabase 的赛博朋克风格个人媒体库及求职跟踪器。提供 AI 辅助推荐、持久聊天、需配置的摘要笔记 Fernet 加密，以及 backend 签发的认证 Cookie 和刷新流程。",
    fullDescription:
      "Nexus Archive 是赛博朋克风格的个人媒体库及求职跟踪器，结合 React frontend、Litestar API 以及 Supabase 支持的身份与持久存储。在同一仪表板管理书籍、电影、动漫、求职申请、评分、摘要笔记、持久聊天会话和 AI 辅助推荐。摘要写入要求已配置的 Fernet 密钥，生产 Cookie、令牌有效期与数据库控制依赖文档中的部署设置。它是后来发展为 Nexus OS 的项目的第一个版本；该仓库的工作已于 2026 年 4 月停止，也没有为它托管的演示。",
    problem:
      "书籍、电影、动漫和求职申请通常分散在不同的追踪工具里。Nexus Archive 将标题、评分、笔记和推荐汇聚到一个账户，并采用行级访问控制。",
    solution: [
      "构建 React 19 + Litestar API 全栈媒体库，以 Supabase PostgreSQL 和 Row Level Security 为支撑",
      "实现 backend 签发的 HttpOnly SameSite=Strict Cookie 与刷新流程；访问令牌也会在 frontend 可读的会话响应中返回",
      "整合 Gemini AI 媒体推荐、按用户共享的限流与本地回退",
      "为摘要笔记加入强制密钥的 Fernet 加密，并为模型请求加入输入清理、XML 上下文分隔符和基于模式的 PII 掩码",
    ],
    proof: [
      "认证代码设置 HttpOnly SameSite=Strict Cookie 并实现刷新轮换；生产环境安全 Cookie 与令牌有效期需配置",
      "CI 定义包括 Bandit、pip-audit、npm audit 和 gitleaks；存在这些检查不能证明 HEAD 运行通过",
      "Locust 场景执行面向推荐端点的已认证请求；不声称任何实测性能结果",
      "提供用于可复现 Supabase + Vercel 部署的 Terraform IaC 框架",
    ],
    features: [
      "通过 Gemini 提供 AI 辅助媒体推荐，支持平稳降级",
      "持久化 AI 聊天记录，按用户清理内容并更新查询缓存",
      "跟踪动漫、电影和书籍的状态、评分与评论，同时支持求职申请跟踪和结合求职情况的建议",
      "跨整个媒体库的智能筛选与搜索",
    ],
    measures: [
      "由 backend 签发 HttpOnly SameSite=Strict 认证 Cookie；登录与刷新响应也会向 frontend 会话暴露访问令牌",
      "基于 Cookie 的 /auth/refresh 流程与客户端静默重试；短令牌有效期与安全 Cookie 设置依赖部署配置",
      "LLM 输入缓解措施采用 XML 分隔符、字符串清理和基于模式的 PII 掩码；不保证免疫提示注入或彻底移除 PII",
      "摘要笔记的 Fernet 加密要求 TAKEAWAY_ENCRYPTION_KEY；缺少密钥时拒绝写入摘要，而聊天加密取决于该配置",
      "CI 配置 Bandit、pip-audit、npm audit 与密钥扫描；已配置检查并不等于当前工作流通过",
    ],
  },
  nanomatch: {
    description:
      "采用价格—时间优先的 C++20 限价订单簿与撮合引擎，支持四种订单类型及按交易品种独立的订单簿；共 170 项测试，其中包括一项随机差分测试。其基准报告在 GitHub 托管的运行器上每秒 7.6 至 8.2 百万次操作，在 Apple M2 上为 11.7 百万次（单线程、合成负载，每次撤单都命中一笔挂单）。",
    fullDescription:
      "NanoMatch 是按价格—时间优先撮合的 C++20 限价订单簿与撮合引擎。它支持 Limit、Market、IOC 和 FOK 订单、按交易品种独立的订单簿、CSV 输入/输出，以及吞吐和逐次调用延迟的基准（挂入订单簿的新增、到达即成交的新增和撤单）。README 报告在 GitHub 托管的运行器（GCC 15.2）上每秒 7.6 至 8.2 百万次操作，在空闲的 Apple M2 上为 11.7 百万次：单线程合成负载，其中每次撤单都移除一笔挂单；在该负载下订单簿保持较浅。订单簿并未使用独立的内存池分配器，因此仓库并不声称热路径上没有堆分配。",
    problem:
      "交易所在严格的延迟预算内撮合订单。NanoMatch 是从零构建的撮合引擎，用于研究价格—时间优先背后的数据结构与开销。",
    solution: [
      "实现价格—时间优先（FIFO）撮合，支持 Limit、Market、IOC 和 FOK 订单",
      "实现期望 O(1) 的订单 ID 查找、通过价格档位树进行 O(log M) 撤单，以及减少数量时保留时间优先级、其他情况下重新排队的改单",
      "构建独立的固定容量内存池分配器，并以基准与 new/delete 比较",
      "添加多交易品种支持，每个品种拥有独立订单簿",
    ],
    proof: [
      "仓库报告的吞吐：两次 GitHub 托管的 CI 运行（GCC 15.2）中位数分别为每秒 7,575,135 和 8,157,600 次操作，空闲的 Apple M2 上为 11,723,239 次；Release -O3 -march=native，单线程，5M 次合成操作，各运行五次",
      "延迟基准按调用类型报告 p50/p99/p99.9；在 CI 上，挂入订单簿的新增 p50 为 120-128 ns，成交的新增为 170-186 ns，撤单为 90-99 ns，各含约 20 ns 的时钟开销",
      "20 个测试文件中共 170 个 Google Test 用例，包括针对评审中发现的每个缺陷的回归测试和一项随机差分测试；它们在 CI 中于 ASan 和 UBSan 下通过",
      "CI 配置包括针对 main 分支推送和 pull request 的 ASan、UBSan、cppcheck 和 clang-format 检查",
    ],
    features: [
      "价格—时间优先（FIFO）撮合算法",
      "4 种订单类型：Limit、Market、IOC、Fill-or-Kill",
      "订单 ID 查找的期望复杂度为 O(1)；撤单还需以 O(log M) 搜索价格档位树；减少数量会保留订单在队列中的位置，其他任何改单都会让订单重新排队",
      "独立的固定容量内存池分配器，另附分配基准",
    ],
    measures: [
      "CI 中的 AddressSanitizer 与 UndefinedBehaviorSanitizer",
      "20 个测试文件中共 170 个 Google Test 用例，包括针对评审中发现的每个缺陷的回归测试和一项随机差分测试",
      "为 main 分支推送和 pull request 配置 cppcheck 静态分析作业",
      "无外部运行时依赖",
    ],
  },
  sentinelflow: {
    description:
      "C++17 网络入侵检测系统，包含 libpcap 抓包、七种协议解析器、受 Snort 启发的规则，以及检测扫描、SYN 洪泛和 DNS 隧道的有状态启发式规则。端到端流水线基准测试报告称，在单线程、合成的内存中流量下每秒处理 4 至 8 百万个数据包（不含 libpcap、网卡和磁盘 I/O）；共 147 项测试。其余局限列于其 README。",
    fullDescription:
      "SentinelFlow 是作为学习项目编写的网络入侵检测系统，可捕获实时流量或处理 pcap 文件，解析多个 OSI 层的协议头，识别已知攻击签名与异常，并将告警写入控制台和 CSV 日志。",
    problem:
      "理解网络入侵检测，需要将抓包、协议解析、签名检查与有状态启发式检测视为不同阶段，分别追踪其性能成本。",
    solution: [
      "实现覆盖 Ethernet、IPv4、TCP、UDP、ICMP、DNS 和 ARP 的分层协议解析",
      "构建受 Snort 启发的可配置规则引擎，以支持灵活的签名匹配",
      "添加针对端口扫描、SYN 洪泛和 DNS 隧道的有状态威胁检测",
      "添加单线程解析器微基准，以及基于合成内存流量的端到端流水线基准；不包括 libpcap、网卡和磁盘 I/O",
    ],
    proof: [
      "端到端流水线基准测试报告称，在单线程、合成的内存中流量下每秒处理 4 至 8 百万个数据包（不含 libpcap、网卡和磁盘 I/O）；Apple M2 上为 8.1 至 8.3 百万，GitHub 共享运行器上为 4.3 至 7.8 百万",
      "其余局限列于仓库 README",
      "协议覆盖：第 2-7 层的 7 种协议",
      "仓库中有 147 项测试，包括一项从原始帧到告警的端到端测试；CI 还在 ASan 和 UBSan 下运行测试套件和示例抓包",
      "同时支持实时抓包和 pcap 文件分析",
    ],
    stack: [
      "C++17",
      "libpcap",
      "CMake",
      "Google Test",
      "受 Snort 启发的规则",
      "BPF 过滤器",
    ],
    features: [
      "使用 libpcap 实时捕获，配合可配置 BPF 过滤器。",
      "分层解析 Ethernet、IPv4、TCP、UDP、ICMP、DNS 和 ARP。",
      "受 Snort 启发、可配置且支持签名匹配的规则引擎。",
      "有状态检测端口扫描、SYN 洪泛和 DNS 隧道。",
    ],
    measures: [
      "按颜色区分严重级别的告警（LOW → CRITICAL）",
      "147 项测试，覆盖解析器、规则、签名匹配、有状态检测器及其状态上限，以及端到端流水线",
      "CSV 告警日志",
      "可配置 BPF 过滤器，用于定向抓包",
    ],
  },
  ecrsm: {
    title: "eBPF 云运行时安全监控器",
    description:
      "教育用途的运行时安全原型：一个挂在原始 sys_enter tracepoint 上、监视六种系统调用的只读 eBPF 程序，一个带单事件启发式规则的 Go 代理，一个通过 SSE 接收数据的 React 仪表板，以及一个 Helm chart 模板。从探针到告警的路径在每次 CI 运行中都会检查。",
    fullDescription:
      "ECRSM 是教育用途的运行时安全原型：一个挂在原始 sys_enter tracepoint 上、上报六种系统调用的 eBPF 程序，一个负责加载它、读取 perf-buffer 并应用单事件规则的 Go 代理，一个接收 SSE 的 React 仪表板，以及一个 Helm chart 模板。从探针到告警的路径在每次 CI 运行中都会检查（x86-64，内核 7.0，八项检查）。检测准确率、开销、arm64 和 Kubernetes 部署仍未经验证。",
    problem:
      "内核级运行时监控难以学习。ECRSM 为隔离实验室中的系统调用元数据收集、启发式告警与仪表板呈现提供教育参考。",
    solution: [
      "编写一个挂在原始 sys_enter tracepoint 上、上报六种系统调用的只读 eBPF 程序",
      "构建 Go perf-buffer 读取器、容器 ID 查找、基于环境的 pod 提示及元数据启发式规则",
      "创建由 Server-Sent Events 告警端点支持的 React 仪表板",
      "添加本地模拟脚本、一项由 CI 运行的端到端检查，以及用于教育实验室的 Helm chart 模板",
    ],
    proof: [
      "六条单事件规则：reverse_shell（受监视端口，IPv4 与 IPv6）、shell_network_activity、process_injection、ptrace_activity、anonymous_exec_mapping 和 suspicious_exec；检测准确率未经测量",
      "事件通过 perf-buffer 传输；未对运行时开销进行基准测试",
      "容器 ID 从 /proc cgroups 中解析；pod 标签是 agent 环境提示，而非经验证的逐进程 Kubernetes 归属",
      "CI 编译探针，将其加载到运行器的内核中，并期望由无害的系统调用产生八条告警（x86-64，内核 7.0）；arm64 路径未经测试",
    ],
    stack: [
      "eBPF (C)",
      "Go（智能体）",
      "React（仪表板）",
      "Kubernetes（Helm）",
    ],
    features: [
      "一个挂在原始 sys_enter tracepoint 上的 eBPF 程序，上报 execve、execveat、connect、ptrace、memfd_create 和 mmap",
      "Go 元数据补充，以及教育用途的反向 shell、注入原语与可疑执行启发式规则",
      "React 仪表板在 /events 接收 Server-Sent Events",
      "Helm chart 模板（特权 DaemonSet 和仪表板 Deployment）；它在 CI 中渲染，从未被安装过",
    ],
    measures: [
      "通过只读 eBPF 收集进程和网络元数据",
      "探针不捕获数据包载荷；进程名和文件名仍可能包含敏感元数据",
      "部署模板以特权模式和 hostPID 运行代理，且不对外暴露告警流；仅面向隔离实验室",
      "本地模拟脚本为隔离教育环境发起无害的系统调用；CI 在其端到端作业中运行这些脚本",
    ],
  },
  simurghforge: {
    description:
      "使用 Tauri v2、Rust 与 React 19 构建的本地优先 macOS 文件转换器。九个引擎适配器覆盖图像、文档、音频、视频和结构化数据；基于 CLI 的转换要求安装相应工具。",
    fullDescription:
      "SimurghForge 是使用 Tauri v2、Rust backend 与 React 19/TypeScript 构建的本地优先 macOS 转换器。它将兼容的文件格式对路由至四个原生 Rust 引擎和五个 CLI 适配器。批量转换使用有界并发并显示逐文件进度。FFmpeg、LibreOffice、Pandoc、ImageMagick 和 Python/Pandas 功能要求相应本地工具。本页面未测试格式对覆盖范围或打包后的 macOS 执行。",
    problem:
      "转换文件往往意味着上传到网络服务，或来回切换多个单一用途的工具。SimurghForge 直接在 Mac 上转换文件，并为每个格式对选择合适的引擎。",
    solution: [
      "构建两个引擎层：四个原生 Rust 引擎和五个 CLI 适配器，包括 Python/Pandas",
      "实现文件头检测、扩展名回退及按格式对路由引擎",
      "使用基于 Tokio 信号量的并发控制设计批量编排",
      "配置 macOS .app 目标及 Low/Medium/High/Lossless 预设标签；CLI 依赖仍需单独安装",
    ],
    proof: [
      "源码覆盖五类文件；README 列出 44 种输入格式（算上仅用于输出的 GIF，共 45 个文件扩展名）",
      "定义了九种引擎变体，基于检测到的输入类型和请求的输出格式进行路由",
      "backend 使用 Tokio 信号量，限制最多 50 个文件和 1–8 个并发转换作业",
      "转换使用本地引擎且不要求云 API；未进行网络出站测试",
    ],
    features: [
      "9 个转换引擎：4 个原生 Rust + 5 个 CLI 桥接引擎（FFmpeg、LibreOffice、Pandoc、Pandas、ImageMagick）",
      "支持图像、文档、音频、视频和结构化数据间的兼容转换，具体取决于引擎和已安装工具",
      "批量转换最多 50 个文件，支持可配置并发（Tokio 信号量）",
      "根据文件头检测类型，并以扩展名回退，随后按输入/输出路由到引擎",
    ],
    measures: [
      "转换在本地运行，无需强制使用云 API 或上传账户",
      "已知文件签名用于辅助路由；仍存在扩展名回退，不能阻止所有格式伪装",
      "规范化输入路径、父目录组件检查、大小限制、输出扩展名校验和结构化子进程参数",
      "构建目标为 macOS .app；基于 CLI 的格式依赖另行安装的转换工具",
    ],
    stack: [
      "Tauri v2 (Rust 1.77+)",
      "React 19.2.4",
      "TypeScript",
      "Vite",
      "Tailwind CSS v4",
      "FFmpeg",
      "LibreOffice",
      "Pandoc",
      "Python Pandas",
      "ImageMagick",
    ],
  },
  aion: {
    description:
      "具备经文引用识别能力的圣经问答，结合直接经节/章节查找、关键词 + pgvector 语义检索及 Gemini 3.1 Flash Lite 实时流式输出。提供 React Native/Expo 移动应用和 Tauri v2 桌面封装。",
    fullDescription:
      "Aion 是识别经文引用的圣经伴读工具：直接经节/章节查找、关键词筛选和 pgvector 语义搜索提供上下文，Gemini 3.1 Flash Lite 经 Supabase Edge Functions 流式输出答案。它包含带出处的经文卡片、React Native/Expo 移动客户端及 Tauri v2 桌面封装。其 40 题基准评分检索质量、引用支持与错误前提鲁棒性：R@5 为 0.941（开发集，40 道作者自拟问题），平均引用支持为 0.978，零条无支持引用（由 LLM 评审打分），拒答类问题 6/6 全部拒答（4 道错误前提、2 道对抗性）；该基准没有留出的测试集。可选原生语音另有客户端凭据限制。",
    problem:
      "对经文做关键词搜索，会漏掉措辞不同的提问；通用聊天机器人则可能错引或编造经文。Aion 先检索相关经文，再给出读者可核对的引用作答。",
    solution: [
      "构建识别经文引用的检索，结合直接经节/章节查找、关键词筛选、OpenAI 1536 维嵌入及 pgvector 语义排序",
      "通过 Supabase Edge Functions 实现来自 Gemini 的实时 SSE 流",
      "设计丰富的行内经文卡片，完整标注书卷/章/节以便验证",
      "添加跨平台支持：移动端 React Native + 原生桌面 Tauri v2",
    ],
    proof: [
      "构建并评分了一个 40 题基准，衡量检索质量、引用支持与错误前提鲁棒性：R@5 为 0.941（开发集，40 道作者自拟问题），平均引用支持为 0.978，零条无支持引用（由 LLM 评审打分），拒答类问题 6/6 全部拒答（4 道错误前提、2 道对抗性）；该基准没有留出的测试集",
      "基于 IP 限流（每分钟 5 次突发、30/3 小时、每日 200 次），默认拒绝",
      "精确匹配响应缓存可避免相同查询重复调用 LLM",
      "无需注册的匿名认证；Supabase RLS 应用于所有表",
    ],
    features: [
      "识别经文引用的检索：直接经节/章节查找、正则关键词提取、OpenAI 1536 维嵌入和 pgvector 语义搜索",
      "通过 Supabase Edge Functions 接收 Gemini 的实时 SSE 流",
      "包含书卷/章/节出处的丰富行内经文卡片",
      "跨平台：React Native（iOS/Android）+ Tauri v2（macOS/Windows/Linux）",
    ],
    measures: [
      "聊天和嵌入凭据（OpenAI、Gemini 与 service_role）使用 Edge Function secrets。可选原生语音则需要客户端提供 OpenAI 凭据以直接调用 Whisper，位于这一服务器端隔离边界之外",
      "基于 IP 限流：每分钟 5 次突发、每 IP 30/3 小时、全局每日 200 次上限",
      "所有 Supabase 表启用 Row-Level Security（RLS）",
      "消息长度上限 500 字符，以防令牌填塞",
      "精确匹配响应缓存（相同的重复查询不会新增 LLM 调用）",
      "失败关闭：限流错误默认拒绝",
    ],
    papers: [
      {
        label: "预印本",
        status: "试点基准预印本",
        description:
          "8 页预印本：构建并评分了一个 40 题基准，衡量检索质量、引用支持与错误前提鲁棒性：R@5 为 0.941（开发集，40 道作者自拟问题），平均引用支持为 0.978，零条无支持引用（由 LLM 评审打分），拒答类问题 6/6 全部拒答（4 道错误前提、2 道对抗性）；该基准没有留出的测试集。",
      },
    ],
    stack: [
      "React Native 0.81",
      "Expo 54",
      "TypeScript",
      "Supabase PostgreSQL",
      "pgvector",
      "OpenAI Embeddings",
      "Gemini 3.1 Flash Lite",
      "Tauri v2",
      "TanStack Query v5",
      "React Native StyleSheet",
    ],
  },
} satisfies ProjectTranslations;
