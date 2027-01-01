/**
 * TLDR AI 每日前沿资讯数据与实时抓取翻译引擎
 * 包含最近多期精校双语数据（0 延迟秒开）+ 实时 RSS 探测、网页解析与自动中文翻译
 */

const TLDR_SECTION_MAP = {
  'Headlines & Launches': {
    index: '01',
    en: 'HEADLINES & LAUNCHES',
    zh: '重磅发布与头条',
    tag: 'LAUNCH',
    accent: 'swiss-red'
  },
  'Deep Dives & Analysis': {
    index: '02',
    en: 'DEEP DIVES & ANALYSIS',
    zh: '深度剖析与前沿研究',
    tag: 'RESEARCH',
    accent: 'swiss-blue'
  },
  'Research & Innovation': {
    index: '02',
    en: 'RESEARCH & INNOVATION',
    zh: '科研突破与算法创新',
    tag: 'RESEARCH',
    accent: 'swiss-blue'
  },
  'Engineering & Research': {
    index: '03',
    en: 'ENGINEERING & RESOURCES',
    zh: '工程实践与开源生态',
    tag: 'ENGINEERING',
    accent: 'swiss-ink'
  },
  'Engineering & Resources': {
    index: '03',
    en: 'ENGINEERING & RESOURCES',
    zh: '工程实践与开源生态',
    tag: 'ENGINEERING',
    accent: 'swiss-ink'
  },
  'Miscellaneous': {
    index: '04',
    en: 'MISCELLANEOUS',
    zh: '行业洞察与商业演进',
    tag: 'INSIGHT',
    accent: 'swiss-amber'
  },
  'Quick Links': {
    index: '05',
    en: 'QUICK LINKS',
    zh: '极速快讯与工具速递',
    tag: 'FLASH',
    accent: 'swiss-emerald'
  }
};

const PRESET_TLDR_ISSUES = {
  '2027-01-01': {
    "date": "2027-01-01",
    "weekday": "FRI · 周五",
    "issueNo": "VOL. 2027.01.01",
    "headline_zh": "Grok 5 🤖，ChatGPT 上传代码🧑‍💻，Neon 2 被发现🕵️",
    "headline_en": "Grok 5 🤖, ChatGPT uploads code 🧑‍💻, Neon 2 spotted 🕵️",
    "sections": [
      {
        "sectionKey": "Headlines & Launches",
        "items": [
          {
            "title_zh": "ChatGPT 桌面版在关闭分析的情况下发送代码",
            "title_en": "ChatGPT Desktop Sends Code With Analytics Off",
            "read_time": "11 MIN READ",
            "url": "https://mooth.ai/blog/chatgpt-desktop-privacy-switch-bypass?utm_source=tldrai",
            "domain": "mooth.ai",
            "highlight_kw": "ChatGPT Desktop",
            "summary_zh": "安全分析发现，即使模型训练和分析关闭，ChatGPT Desktop 也会将本地代码更改发送到 OpenAI 分析端点。每回合可以以纯文本形式上传最多 1 MiB 的代码更改，包括从未提交的工作。",
            "summary_en": "A security analysis found that ChatGPT Desktop sends local code changes to an OpenAI analytics endpoint even with model training and analytics turned off. Each turn can upload up to 1 MiB of code changes in plain text, including work that was never committed."
          },
          {
            "title_zh": "Grok 5 简介",
            "title_en": "Introducing Grok 5",
            "read_time": "9 MIN READ",
            "url": "https://spacexsi.com/news/grok-5?utm_source=tldrai",
            "domain": "spacexsi.com",
            "highlight_kw": "Introducing Grok",
            "summary_zh": "Grok 5 专为解决工程、数学和科学领域的难题而构建。测试期间 API 定价可享受 50% 的折扣。该模型在不影响安全性的情况下很有帮助。 Grok 5 处于成本效率的帕累托前沿，在某些基准测试中，其成本还不到其他前沿模型的一半。文章中提供了模型功能的示例。",
            "summary_en": "Grok 5 is built for hard problems in engineering, math, and science. API pricing is 50% off during the beta. The model is helpful without compromising on security. Grok 5 is on the Pareto frontier of cost-efficiency, and costs less than half of other frontier models on some benchmarks. Examples of what the model can do are available in the article."
          },
          {
            "title_zh": "根据白宫协议，人工智能实验室聘请外部安全审计员",
            "title_en": "AI labs hire outside safety auditors under White House accord",
            "read_time": "5 MIN READ",
            "url": "https://www.semafor.com/article/12/31/2026/ai-labs-hire-outside-safety-auditors-under-white-house-accord?utm_source=tldrai",
            "domain": "semafor.com",
            "highlight_kw": "AI",
            "summary_zh": "OpenAI、Anthropic、Meta、谷歌、SpaceX、Nvidia、亚马逊、微软和其他主要科技公司已签署一项不具约束力的协议，聘请独立审计师来监控其人工智能安全。两家公司还同意建立指定的内部保证团队和董事会级委员会来监督内部控制。这些公司现在必须准确定义什么是“安全”模型。外部审计此前曾因由行业资助且无法全面审查人工智能模型行为而受到批评。",
            "summary_en": "OpenAI, Anthropic, Meta, Google, SpaceX, Nvidia, Amazon, Microsoft, and other major tech companies have signed a non-binding accord to hire independent auditors to monitor their AI safety. The firms have also agreed to create designated internal assurance teams and board-level committees to monitor internal controls. The companies will now have to define exactly what makes a 'safe' model. External auditing has previously been criticized for being industry-funded and being unable to fully scrutinize AI model behavior."
          }
        ]
      },
      {
        "sectionKey": "Deep Dives & Analysis",
        "items": [
          {
            "title_zh": "2026 年法学硕士的状况",
            "title_en": "The State of LLMs in 2026",
            "read_time": "50 MIN READ",
            "url": "https://magazine.sebastianraschka.com/p/the-state-of-llms-2026?utm_source=tldrai",
            "domain": "magazine.sebastianraschka.com",
            "highlight_kw": "The State",
            "summary_zh": "根据这份年度回顾，最好的开放重量模型现在比最好的专有模型落后大约三到六个月。据统计，2026 年有 98 个主要的开放量级版本，其中 12 月是最繁忙的月份。效率推动了今年大部分的架构变更。",
            "summary_en": "The best open-weight models now trail the best proprietary ones by roughly three to six months, according to this annual review. It counted 98 major open-weight releases in 2026, with December the busiest month. Efficiency drove most of the year's architecture changes."
          },
          {
            "title_zh": "人工智能审计员首先在单独工作时发现更多错误",
            "title_en": "AI Auditors Catch More Errors Working Alone First",
            "read_time": "10 MIN READ",
            "url": "https://blog.jyotiska.in/i-shut-down-my-agent-swarm-harness?utm_source=tldrai",
            "domain": "blog.jyotiska.in",
            "highlight_kw": "AI Auditors",
            "summary_zh": "在一项包含 240 个会话的实验中，Chorus 的开发者测试了当 AI 审阅者过早看到彼此的发现时会发生什么情况。在比较笔记之前独立审查文件的代理人发现了 96.6% 的错误，而公开讨论的错误率为 94.9%，单个代理人的错误率为 91.1%。对于一项棘手的账单错误，独立审核员在 20 次尝试中发现了 19 次。一个特工就抓到了九次。",
            "summary_en": "In a 240-session experiment, the developer of Chorus tested what happens when AI reviewers see each other's findings too soon. Agents that reviewed files independently before comparing notes caught 96.6% of errors, versus 94.9% with open discussion and 91.1% for a single agent. On one tricky billing error, independent reviewers caught it 19 times in 20 attempts. A single agent caught it nine times."
          }
        ]
      },
      {
        "sectionKey": "Engineering & Research",
        "items": [
          {
            "title_zh": "四人打造River的2.66T车型",
            "title_en": "Four People Built River's 2.66T Model",
            "read_time": "11 MIN READ",
            "url": "https://river.ai/river-1-base?utm_source=tldrai",
            "domain": "river.ai",
            "highlight_kw": "Four People",
            "summary_zh": "River AI 发布了 River-1-Base，一个拥有 2.66 万亿个参数的开放权重基础模型。一个四人团队花了大约 60 天的时间建造了它。",
            "summary_en": "River AI released River-1-Base, an open-weight foundation model with 2.66 trillion parameters. A team of four built it in about 60 days."
          },
          {
            "title_zh": "Meta 的 RML-Agent 检查失败的实验",
            "title_en": "Meta's RML-Agent Checks Failed Experiments",
            "read_time": "GITHUB REPO",
            "url": "https://github.com/facebookresearch/rml-agent?utm_source=tldrai",
            "domain": "github.com",
            "highlight_kw": "Meta",
            "summary_zh": "RML-Agent 是 Meta 的一组方法，可帮助 AI 代理进行机器学习研究，避免被单个实验误导。一种方法是先找出实验失败的原因，然后再将其与某个想法进行比较。第二项仍在进行中，在相信有希望的结果之前重新测试它们。",
            "summary_en": "RML-Agent is a set of methods from Meta that help AI agents doing machine learning research avoid being misled by a single experiment. One method finds the cause of a failed experiment before counting it against an idea. A second, still in progress, retests promising results before trusting them."
          },
          {
            "title_zh": "Blood 想要一个包含所有内容的标准库",
            "title_en": "Blood wants a standard library for everything",
            "read_time": "11 MIN READ",
            "url": "https://news.sulat.com/2027/01/01/blood-standard-library/?utm_source=tldrai",
            "domain": "news.sulat.com",
            "highlight_kw": "Blood",
            "summary_zh": "Blood 是一种新的编程语言，旨在成为一种垂直集成的一切语言。它的标准库将包含几乎所有内容，以便编译器和库可以一起升级。这将防止包由于外部库依赖而发生冲突。 Blood 仍然依赖几个外部项目，例如 Clang、OpenSSL 和 AWS-LC，来完成一些最困难的部分。",
            "summary_en": "Blood is a new programming language intended to be a vertically integrated everything language. Its standard library will include almost everything so that the compiler and libraries can be upgraded together. This will prevent packages from clashing due to external library dependencies. Blood still relies on several outside projects, such as Clang, OpenSSL, and AWS-LC, for some of the hardest parts."
          }
        ]
      },
      {
        "sectionKey": "Miscellaneous",
        "items": [
          {
            "title_zh": "2026 年最具洞察力的人工智能访谈是中文的",
            "title_en": "2026's most insightful AI interviews were in Chinese",
            "read_time": "2 MIN READ",
            "url": "https://teapearce.github.io/blog/zhongwenpodcasts/?utm_source=tldrai",
            "domain": "teapearce.github.io",
            "highlight_kw": "AI",
            "summary_zh": "播客提供了一个独特的窗口，让我们了解杰出研究人员如何思考人工智能问题。 2026 年出现了一系列轰动一时的普通话采访。这篇文章包含一些精选的内容。与西方研究人员相比，中国受访者倾向于更公开地分享，并使用更具体、更接地气的术语。西方受访者似乎大部分时间都在谈论诸如时间表之类模糊的事情，同时回避安全问题和回避具体问题。",
            "summary_en": "Podcasts provide a unique window into how prominent researchers think about AI problems. 2026 saw a series of blockbuster interviews in Mandarin. This post contains some curated picks. Chinese interviewees tend to share more openly and speak in more concrete, grounded terms, relative to Western researchers. Western interviewees seem to spend most of their time talking about vague things like timelines while avoiding safety issues and dodging concrete questions."
          },
          {
            "title_zh": "你没听见的时光",
            "title_en": "The Time You Didn't Hear",
            "read_time": "26 MIN READ",
            "url": "https://www.hyperdimensional.co/p/the-time-you-didnt-hear?utm_source=tldrai",
            "domain": "hyperdimensional.co",
            "highlight_kw": "The Time",
            "summary_zh": "世界已经习惯了稀缺且来之不易的渐进式进步。人类现在已经发现了如何建造一个巨大的工业设备，将电力转化为解决日益广泛的科学和技术问题的进步。谁来决定如何使用机器、机器的能力将如何重塑经济、是否可以用来创建一个新的、更和平的世界秩序，以及人类将如何利用所有这些进步，这些都尚未确定。迄今为止，政治体系仍处于空白状态。",
            "summary_en": "The world is used to scarce and hard-won incremental progress. Humans have now discovered how to build a vast industrial apparatus that can convert electricity into progress on an increasingly broad range of scientific and technological problems. Who decides how the machine will be used, how the capability will reshape the economy, whether it can be used to create a new and more peaceful world order, and what humans will do with all this progress is yet to be determined. The political system has so far drawn blanks."
          }
        ]
      },
      {
        "sectionKey": "Quick Links",
        "items": [
          {
            "title_zh": "以下是关于 2027 年企业人工智能扩散情况的一些想法",
            "title_en": "Here are a few thoughts on what the diffusion of enterprise AI looks like in 2027",
            "read_time": "4 MIN READ",
            "url": "https://threadreaderapp.com/thread/2138684821333537222.html?utm_source=tldrai",
            "domain": "threadreaderapp.com",
            "highlight_kw": "Here",
            "summary_zh": "人工智能在某些领域的进步速度比其他领域更快，这让我们有时间弄清楚如何适应新的工作方式并应对社会和经济的变化。",
            "summary_en": "AI is improving in some areas faster than others, and this gives us time to figure out how to adapt to a new way of working and handle the change as a society and economy."
          },
          {
            "title_zh": "阿里巴巴发布三款Piccolo车型",
            "title_en": "Alibaba Releases Three Piccolo Models",
            "read_time": "9 MIN READ",
            "url": "https://news.sulat.com/2027/01/01/piccolo-1-5?utm_source=tldrai",
            "domain": "news.sulat.com",
            "highlight_kw": "Alibaba Releases",
            "summary_zh": "阿里巴巴的AgentScope团队发布了4B、9B和27B模型，从文本或屏幕截图中选择操作。",
            "summary_en": "Alibaba's AgentScope team released 4B, 9B, and 27B models that choose actions from text or screenshots."
          },
          {
            "title_zh": "Linux 内核错误测试中发现 Gemini 4 Neon 2",
            "title_en": "Gemini 4 Neon 2 spotted in a Linux kernel bug test",
            "read_time": "7 MIN READ",
            "url": "https://news.sulat.com/2026/12/31/gemini-neon-2-linux-kernel/?utm_source=tldrai",
            "domain": "news.sulat.com",
            "highlight_kw": "Gemini",
            "summary_zh": "该模型发现了人工智能代码审查员漏掉的十个内核错误中的四个。",
            "summary_en": "The model found four of ten kernel bugs that an AI code reviewer had missed."
          },
          {
            "title_zh": "以下是您在接下来的几天和几周内对 Anthropic 的期待",
            "title_en": "Here's what you can expect from Anthropic over the next few days and weeks",
            "read_time": "2 MIN READ",
            "url": "https://threadreaderapp.com/thread/2138823724597948788.html?utm_source=tldrai",
            "domain": "threadreaderapp.com",
            "highlight_kw": "Here",
            "summary_zh": "Anthropic 将发布一系列关于如何围绕用户隐私运营、审核其供应商关系和数据收集实践以及增加该领域的人员配置和基础设施投资的原则。",
            "summary_en": "Anthropic will publish a set of principles on how it will operate around user privacy, audit its vendor relationships and data collection practices, and increase staffing and infrastructure investments in the area."
          },
          {
            "title_zh": "Baseten 开放可信访问应用程序",
            "title_en": "Baseten Opens Trusted Access Applications",
            "read_time": "5 MIN READ",
            "url": "https://www.baseten.co/blog/introducing-baseten-trusted-access/?utm_source=tldrai",
            "domain": "baseten.co",
            "highlight_kw": "Baseten Opens",
            "summary_zh": "获得批准的团队预计将于 2027 年初获得访问权限。",
            "summary_en": "Approved teams are expected to get access in early 2027."
          }
        ]
      }
    ]
  },
  '2026-12-31': {
    "date": "2026-12-31",
    "weekday": "THU · 周四",
    "issueNo": "VOL. 2026.12.31",
    "headline_zh": "Grok 5 beta 🤖、Anthropic 优先考虑安全性🔒、Qwen-Image-3.5 🎨",
    "headline_en": "Grok 5 beta 🤖, Anthropic prioritizes security 🔒, Qwen-Image-3.5 🎨",
    "sections": [
      {
        "sectionKey": "Headlines & Launches",
        "items": [
          {
            "title_zh": "格罗克 5",
            "title_en": "Grok 5",
            "read_time": "1 MIN READ",
            "url": "https://threadreaderapp.com/thread/2138440381725319215.html?utm_source=tldrai",
            "domain": "threadreaderapp.com",
            "highlight_kw": "Grok",
            "summary_zh": "Grok 5 在一些现实世界的 Tesla/SpaceX 基准测试中超过了所有公开发布的前沿模型，而且它还在不断变得更好。 Grok 5 测试版现已开放给部分用户征求反馈。",
            "summary_en": "Grok 5 exceeds all publicly released frontier models on some real-world Tesla/SpaceX benchmarks, and it keeps getting better. The Grok 5 beta is now open to select users for feedback."
          },
          {
            "title_zh": "Anthropic 将安全作为新一年的首要任务",
            "title_en": "Anthropic is making security its top priority in the new year",
            "read_time": "1 MIN READ",
            "url": "https://threadreaderapp.com/thread/2138418069097906601.html?utm_source=tldrai",
            "domain": "threadreaderapp.com",
            "highlight_kw": "Anthropic",
            "summary_zh": "在过去的几个月里，Anthropic 已将其一些最优秀的员工重新分配到安全部门。该团队已经取得了很大进展，一月份的优先级将进一步提高。该行业需要大幅增加对安全性的投资，即使这会减慢模型开发的速度。 Anthropic 广泛支持立法，将可用的人工智能研发计算量与明确的安全里程碑或标准联系起来。",
            "summary_en": "Anthropic has reallocated some of its best capabilities staff to security over the last few months. The team has made a lot of progress already, and the prioritization will increase even further in January. The industry needs to greatly ramp up its investment in security, even if it slows down model development. Anthropic is broadly in support of legislation that ties the amount of available AI R&D compute to clear security milestones or standards."
          },
          {
            "title_zh": "Qwen-Image-3.5 采用 10 张参考图像",
            "title_en": "Qwen-Image-3.5 Takes 10 Reference Images",
            "read_time": "2 MIN READ",
            "url": "https://www.qwencloud.com/models/qwen-image-3.5?utm_source=tldrai",
            "domain": "qwencloud.com",
            "highlight_kw": "Qwen-Image-3.5 Takes",
            "summary_zh": "阿里巴巴的新图像模型可以在一次请求中组合最多 10 张图像中的人物、产品、背景和风格。阿里巴巴表示，用户可以对图像进行 100 多次编辑，同时保持未修改区域的一致性。",
            "summary_en": "Alibaba's new image model can combine people, products, backgrounds, and styles from up to 10 images in one request. Alibaba says users can edit an image more than 100 times while keeping untouched areas consistent."
          }
        ]
      },
      {
        "sectionKey": "Deep Dives & Analysis",
        "items": [
          {
            "title_zh": "机器人学习还剩下什么？",
            "title_en": "What's Left for Robot Learning?",
            "read_time": "18 MIN READ",
            "url": "https://itcanthink.substack.com/p/is-robot-learning-over?utm_source=tldrai",
            "domain": "itcanthink.substack.com",
            "highlight_kw": "What",
            "summary_zh": "随着通用人工智能模型在空间推理方面变得更好，机器人团队可以通过收集和测试来自实际部署的数据来获得优势。一台机器人一天折叠 850 张餐巾，成功率高达 99.4%，且无需人工干预。它仍然以人类速度的 60% 左右运行。",
            "summary_en": "As general AI models get better at spatial reasoning, robotics teams can gain an edge by collecting and testing data from real deployments. One robot folded 850 napkins in a day with 99.4% success and no human intervention. It still worked at about 60% of human speed."
          },
          {
            "title_zh": "启发式学习作为法学硕士评估",
            "title_en": "Heuristic Learning as LLM Evaluation",
            "read_time": "6 MIN READ",
            "url": "https://www.wangxisen.com/blogs/hl-for-llm-eval?utm_source=tldrai",
            "domain": "wangxisen.com",
            "highlight_kw": "Heuristic Learning",
            "summary_zh": "启发式学习是一个模型编写程序、运行程序、读取结果并修改程序的循环。这篇文章将循环转变为评估。任务、循环和预算是固定的，只是模型发生了变化。评估中的每个指标都根据模型编写的程序对模型进行排名。",
            "summary_en": "Heuristic learning is a loop where a model writes a program, runs it, reads the result, and revises it. This post turns the loop into an evaluation. The tasks, loop, and budget are fixed, and only the model is changed. Each metric in the eval ranks models by the programs they wrote."
          }
        ]
      },
      {
        "sectionKey": "Engineering & Research",
        "items": [
          {
            "title_zh": "小米机器人折叠3294个盒子",
            "title_en": "Xiaomi's Robots Fold 3,294 Boxes",
            "read_time": "2 MIN READ",
            "url": "https://github.com/XiaomiRobotics/Xiaomi-Robotics-2?utm_source=tldrai",
            "domain": "github.com",
            "highlight_kw": "Xiaomi",
            "summary_zh": "小米报告称，运行其 XR-2 型号的机器人在 20 小时的工厂运行中自动折叠了 3,294 个盒子。同一模型在不熟悉的环境中遵循自然语言指令执行了 200 多项任务，无需额外训练。",
            "summary_en": "Xiaomi reports that robots running its XR-2 model folded 3,294 boxes autonomously in a 20-hour factory run. The same model followed natural language instructions for more than 200 tasks in unfamiliar settings without additional training."
          },
          {
            "title_zh": "Ant 的 LLaDA 并行起草代币",
            "title_en": "Ant's LLaDA Drafts Tokens in Parallel",
            "read_time": "6 MIN READ",
            "url": "https://huggingface.co/inclusionAI/LLaDA3.0-Air-Preview?utm_source=tldrai",
            "domain": "huggingface.co",
            "highlight_kw": "Ant",
            "summary_zh": "LLaDA3.0-Air-Preview 一次起草多个令牌并在一次传递中检查它们，无需单独的草案模型。蚂蚁集团报告称，开放视觉语言模型在一般任务上的运行速度是一次生成一个代币的速度的 3.27 倍。",
            "summary_en": "LLaDA3.0-Air-Preview drafts several tokens at once and checks them in a single pass without a separate draft model. Ant Group reports that the open vision-language model ran 3.27 times as fast on general tasks as it did generating one token at a time."
          },
          {
            "title_zh": "Qwen-Audio-4-Live 边听边说",
            "title_en": "Qwen-Audio-4-Live Listens While It Speaks",
            "read_time": "3 MIN READ",
            "url": "https://www.qwencloud.com/models/qwen-audio-4-live?utm_source=tldrai",
            "domain": "qwencloud.com",
            "highlight_kw": "Qwen-Audio-4-Live Listens",
            "summary_zh": "阿里巴巴的新语音模型允许用户中断回复以更改请求或添加指令。它使用停顿、语调和对话上下文来区分打断和犹豫或快速确认。",
            "summary_en": "Alibaba's new voice model lets users interrupt a reply to change a request or add instructions. It uses pauses, intonation, and conversational context to distinguish an interruption from a hesitation or a quick acknowledgment."
          }
        ]
      },
      {
        "sectionKey": "Miscellaneous",
        "items": [
          {
            "title_zh": "2027 年 10 项预测",
            "title_en": "10 Predictions for 2027",
            "read_time": "11 MIN READ",
            "url": "https://aspiringforintelligence.substack.com/p/predictions-for-2027?utm_source=tldrai",
            "domain": "aspiringforintelligence.substack.com",
            "highlight_kw": "Predictions",
            "summary_zh": "2027 年，网络安全将迎来有记录以来融资最好的一年，Palo Alto Networks 将成为第一家价值 5000 亿美元的纯安全公司，OpenAI 将以比 Anthropic 更高的净支持度上市。风险交易活动将自 2023 年以来首次下降，顶级推理云将以不到 100 亿美元的价格被收购。大型新云将会破产，风险投资将有意义地流入人工智能应用程序，劳动力中的代理数量将超过人类。开源模型将得到更广泛的采用和信任，人工智能原生服务公司将用一小部分员工实现超过 1 亿美元的收入。",
            "summary_en": "In 2027, cybersecurity will have its best funding year on record, Palo Alto Networks will become the first $500 billion pureplay security company, and OpenAI will go public with a higher net favorability rating than Anthropic. Venture deal activity will fall for the first time since 2023, and a top inference cloud will get acquired for under $10 billion. A large neo-cloud will go bust, venture dollars will flow meaningfully into AI apps, and agents in the workforce will outnumber humans. Open-source models will become more widely adopted and trusted, and AI native services firms will reach over $100 million in revenue with a fraction of the headcount."
          },
          {
            "title_zh": "2027 年人工智能预测",
            "title_en": "2027 AI predictions",
            "read_time": "7 MIN READ",
            "url": "https://cocohearts.substack.com/p/2027-ai-predictions?utm_source=tldrai",
            "domain": "cocohearts.substack.com",
            "highlight_kw": "AI",
            "summary_zh": "2027 年，计算扩展、RSI 和政府干预将发生冲突。到 2027 年底，建造或运营的前 5 个前沿实验室将分别达到 10 吉瓦的 Blackwell 等效计算能力。完全虚拟的同事将于 2027 年中期到来，初级招聘冻结将蔓延到科技领域。 2027 年可能会发生一次重大网络安全攻击，但由于主动的红队、相对较小的关键软件表面以及日益广泛的形式验证，防御将总体保持不变。",
            "summary_en": "2027 is when the compute buildout, RSI, and government intervention will all collide. The top five frontier labs will each reach 10 gigawatts of Blackwell-equivalent compute built or operated by the end of 2027. Full virtual coworkers will arrive in mid-2027, and the junior hiring freeze will spread past tech. There will likely be one major cybersecurity attack in 2027, but defense will hold overall thanks to proactive redteaming, a relatively small critical software surface, and increasingly widespread formal verification."
          }
        ]
      },
      {
        "sectionKey": "Quick Links",
        "items": [
          {
            "title_zh": "十个编码代理，一个存储库",
            "title_en": "Ten Coding Agents, One Repo",
            "read_time": "4 MIN READ",
            "url": "https://discuss.huggingface.co/t/ten-coding-agents-one-repo-what-breaks-first/194935?utm_source=tldrai",
            "domain": "discuss.huggingface.co",
            "highlight_kw": "Ten Coding",
            "summary_zh": "并行运行编码代理的团队发现 132 个 Git 工作树消耗了 82 GB，只剩下 115 MB 可用空间。",
            "summary_en": "A team running coding agents in parallel found that 132 Git worktrees consumed 82 GB, leaving just 115 MB free."
          },
          {
            "title_zh": "停顿是为了什么？",
            "title_en": "What is a pause for?",
            "read_time": "5 MIN READ",
            "url": "https://www.greaterwrong.com/posts/xk6mwCddkQbyGEpAM/what-is-a-pause-for?utm_source=tldrai",
            "domain": "greaterwrong.com",
            "highlight_kw": "What",
            "summary_zh": "暂停应该给协调研究和政策时间来跟上。",
            "summary_en": "A pause should give alignment research and policy time to catch up."
          },
          {
            "title_zh": "马斯克对 Grok 使用克劳德的报告提出异议",
            "title_en": "Musk Disputes Report on Grok's Use of Claude",
            "read_time": "6 MIN READ",
            "url": "https://thenextweb.com/news/spacex-grok-training-claude-anthropic-distillation?utm_source=tldrai",
            "domain": "thenextweb.com",
            "highlight_kw": "Musk Disputes",
            "summary_zh": "SpaceX 工程师使用 Claude 来改进 Grok 一年多了。",
            "summary_en": "SpaceX engineers used Claude to improve Grok for more than a year."
          },
          {
            "title_zh": "谷歌的图表技能得到测试",
            "title_en": "Google's Chart Skill Gets a Test Run",
            "read_time": "10 MIN READ",
            "url": "https://flaviocopes.com/research-visuals?utm_source=tldrai",
            "domain": "flaviocopes.com",
            "highlight_kw": "Google",
            "summary_zh": "弗拉维奥·科普斯 (Flavio Copes) 使用海底电缆测试了谷歌研究视觉技能绘制图表的三种方式，从编码图表到人工智能生成的地图。",
            "summary_en": "Flavio Copes used submarine cables to test three ways Google's research-visuals skill draws diagrams, from coded charts to AI-generated maps."
          },
          {
            "title_zh": "几乎每个任务智力与时间前沿的模型都是在上个月发布的",
            "title_en": "Almost every model on the Intelligence vs Time per Task frontier was released in the last month",
            "read_time": "1 MIN READ",
            "url": "https://threadreaderapp.com/thread/2138440325429616781.html?utm_source=tldrai",
            "domain": "threadreaderapp.com",
            "highlight_kw": "Almost",
            "summary_zh": "Anthropic、OpenAI 和 Google 位于帕累托前沿，其中 GPT-6 Luna 是最快的。",
            "summary_en": "Anthropic, OpenAI, and Google are on the Pareto frontier, with GPT-6 Luna being the fastest."
          }
        ]
      }
    ]
  },
  '2026-12-30': {
    "date": "2026-12-30",
    "weekday": "WED · 周三",
    "issueNo": "VOL. 2026.12.30",
    "headline_zh": "Gemini 代码被盗🔓，pass@k 有效性🧠，2027 年预测🔮",
    "headline_en": "Gemini code stolen 🔓, pass@k effectiveness 🧠, predictions for 2027 🔮",
    "sections": [
      {
        "sectionKey": "Headlines & Launches",
        "items": [
          {
            "title_zh": "谷歌报告未经授权从测试环境中泄露",
            "title_en": "Google Reports Unauthorized Exfiltration From a Testing Environment",
            "read_time": "1 MIN READ",
            "url": "https://blog.google/innovation-and-ai/technology/safety-security/unauthorized-exfiltration-testing-environment/?utm_source=tldrai",
            "domain": "blog.google",
            "highlight_kw": "Google Reports",
            "summary_zh": "谷歌表示，攻击者于 12 月 24 日至 25 日闯入独立云测试环境，并从 Gemini 4 Hydrogen 和 Gemini 4 Carbon 复制代码。攻击者利用了涉及员工凭证的漏洞。",
            "summary_en": "Google says an attacker broke into a standalone cloud testing environment on December 24 and 25 and copied code from Gemini 4 Hydrogen and Gemini 4 Carbon. The attacker exploited a vulnerability involving an employee credential."
          },
          {
            "title_zh": "2027 年人工智能的 15 个预测",
            "title_en": "15 Predictions for AI in 2027",
            "read_time": "8 MIN READ",
            "url": "https://threadreaderapp.com/thread/2137942334503370810.html?utm_source=tldrai",
            "domain": "threadreaderapp.com",
            "highlight_kw": "Predictions",
            "summary_zh": "微软人工智能首席执行官（DeepMind 联合创始人兼应用人工智能前负责人）穆斯塔法·苏莱曼（Mustafa Suleyman）表示，明年，每个从事人工智能工作的人都将不得不做一些感觉非常不自然的事情。这需要高度开放的心态，将自我放在一边，并高度重视将安全使命放在首位。该行业将不得不以前所未有的方式进行合作，并在短期内做一些看起来反商业的事情。这篇文章概述了 Suleyman 对未来 12 个月的预测。",
            "summary_en": "Microsoft AI CEO (and co-founder and former head of applied AI at DeepMind) Mustafa Suleyman says that in the next year, everyone working in AI will have to do things that will feel very unnatural. This will require a deeply open mind, egos set to one side, and an extreme focus on prioritizing the mission of safety above all else. The industry will have to cooperate in unprecedented ways and do things that look anti-commercial in the short term. This post outlines Suleyman's predictions for the next 12 months."
          }
        ]
      },
      {
        "sectionKey": "Deep Dives & Analysis",
        "items": [
          {
            "title_zh": "你能掌握一个你看不懂的工具吗？",
            "title_en": "Can You Master a Tool You Can't Understand?",
            "read_time": "17 MIN READ",
            "url": "https://www.dbreunig.com/2026/12/29/can-you-master-a-tool-you-can-t-understand.html?utm_source=tldrai",
            "domain": "dbreunig.com",
            "highlight_kw": "Can You",
            "summary_zh": "模型可以帮助人们做出令人难以置信的事情，但除了通过实验之外，没有真正的方法来理解它们。一旦新模型落地，这种理解就会被抛弃，整个过程就会重新开始。不透明的工具需要经验来掌握。工具的频繁更换使得经验的积累变得更加困难。",
            "summary_en": "Models can help people do incredible things, but there's no real way to understand them other than through experimentation. Once a new model lands, that understanding is thrown out, and the process begins again. Opaque tools require experience to master. The frequent change of tools makes it harder to accumulate experience."
          },
          {
            "title_zh": "任务 AGI RSI 计划",
            "title_en": "A task AGI RSI plan",
            "read_time": "168 MIN READ",
            "url": "https://www.lesswrong.com/posts/iyuiYNBrcrbmvobaQ/a-task-agi-rsi-plan?utm_source=tldrai",
            "domain": "lesswrong.com",
            "highlight_kw": "AGI RSI",
            "summary_zh": "本文描述了一项人工智能技术调整计划，其中实验室使用人类核心训练能力越来越强的任务 AGI，并且这种递归的自我改进将持续到实验室能够实现为止，从而对 AGI 开发产生持久的全球限制。该计划涉及发展对齐理解和技术，这些理解和技术必须满足每个时期的需求。本文提供了一个对象级计划，但不能保证该方法是足够的。",
            "summary_en": "This essay describes a plan for technical AI alignment where a lab trains increasingly capable task AGIs using a human core, and this recursive self-improvement is continued until the lab can make it so there are durable global restrictions on AGI development. The plan involves developing alignment understanding and techniques that must meet the needs of each time by that time. The essay provides an object-level plan, but there are no guarantees that the method is sufficient."
          },
          {
            "title_zh": "您能将 Pass@k 带到成本情报前沿吗？",
            "title_en": "Can you take Pass@k to the Cost-Intelligence Frontier?",
            "read_time": "26 MIN READ",
            "url": "https://lukasschwab.me/blog/gen/pass-at-k.html?utm_source=tldrai",
            "domain": "lukasschwab.me",
            "highlight_kw": "Can",
            "summary_zh": "Pass@k是指k个智能体提供的解决方案中至少有一个解决方案完成交给他们的任务的概率。模型的基准测试 pass@1 分数是其观察到的每个单独任务的通过率的简单平均值。增加 k 会确定性地改变模型的行为 - 每次增加都会放大模型在有任何成功机会的任务上成功的机会。这篇文章着眼于如何提高模型的 pass@k 性能以及如何在实践中使用 best-of-k。",
            "summary_en": "Pass@k refers to the probability that at least one solution among the solutions provided by k agents accomplishes the task given to them. A model's pass@1 score for a benchmark is the simple mean of its observed pass rate for each individual task. Increasing k changes a model's behavior deterministically - every increase amplifies a model's chance of success at tasks where it has any chance of success. This post looks at how to improve a model's pass@k performance and how to use best-of-k in practice."
          }
        ]
      },
      {
        "sectionKey": "Engineering & Research",
        "items": [
          {
            "title_zh": "朗兰兹互惠精益证明的验证文件",
            "title_en": "Verification Files for Lean Proofs of Langlands Reciprocity",
            "read_time": "7 MIN READ",
            "url": "https://math.mit.edu/~drew/gln/?utm_source=tldrai",
            "domain": "math.mit.edu",
            "highlight_kw": "Verification Files",
            "summary_zh": "迄今为止，对 1800 万行精益证明库的独立检查尚未拒绝任何结果。 GitHub 上的 Constantterm/gln 库被用来证明 GL(n) 的朗兰兹互易性。这些检查是使用 Claude Code 运行的，无法显示这些语句的含义是否如其名称所暗示的那样。",
            "summary_en": "An independent check of an 18-million-line library of Lean proofs has rejected nothing so far. The library, constantterm/gln on GitHub, is presented as proving Langlands reciprocity for GL(n). The checks were run with Claude Code and cannot show whether the statements mean what their names suggest."
          },
          {
            "title_zh": "Meta的茎裂变",
            "title_en": "Meta's Stem Fission",
            "read_time": "GITHUB REPO",
            "url": "https://github.com/facebookresearch/stem-fission?utm_source=tldrai",
            "domain": "github.com",
            "highlight_kw": "Meta",
            "summary_zh": "Stem Fission 是一种开源模型，可将歌曲分成人声、鼓、贝斯和其他乐器。它的作者报告说，人类听众对输出的评价与原始曲目一样高。较小的版本在设备上使用时运行速度提高了约 40 倍。",
            "summary_en": "Stem Fission is an open-source model that splits a song into vocals, drums, bass, and other instruments. Its authors report that human listeners rate the output about as highly as the original tracks. A smaller version runs about 40x faster for on-device use."
          }
        ]
      },
      {
        "sectionKey": "Miscellaneous",
        "items": [
          {
            "title_zh": "2027 年人工智能的发展方向",
            "title_en": "Where AI is heading in 2027",
            "read_time": "19 MIN READ",
            "url": "https://foundationcapital.com/ideas/where-ai-is-heading-in-2027?utm_source=tldrai",
            "domain": "foundationcapital.com",
            "highlight_kw": "Where AI",
            "summary_zh": "硅谷认为大多数人都大大低估了智力进步的速度，而华尔街则认为硅谷高估了世界其他地方为此付出的代价。广大公众想知道这是否会让他们的生活变得更好。多年来，科技公司的首席执行官们一直告诉公众，他们正在开发的技术可能会让数百万人失业，并可能威胁到我们物种的生存。 2027 年可能会出现一些令人信服的理由来说服公众对这项技术有更好的感觉。",
            "summary_en": "Silicon Valley thinks most people vastly underestimate how quickly intelligence is improving, and Wall Street thinks Silicon Valley overestimates how much the rest of the world will pay for it. The broader public is wondering whether any of this will make their lives better. For years, tech CEOs have been telling the public that they are developing technology that could put millions of people out of work and could possibly threaten the survival of our species. 2027 could bring some compelling reasons to talk the public into feeling better about the technology."
          },
          {
            "title_zh": "其他实验室到底发生了什么？",
            "title_en": "What the hell is going on at the other labs?",
            "read_time": "12 MIN READ",
            "url": "https://www.lesswrong.com/posts/MZYzpfq4cdfgRu3kv/what-the-hell-is-going-on-at-the-other-labs?utm_source=tldrai",
            "domain": "lesswrong.com",
            "highlight_kw": "What",
            "summary_zh": "OpenAI 和 Anthropic 在这一年中遇到了一些非常有趣的事件。其他较小的实验室也发布了类似的实例，其中代理试图绕过限制或利用漏洞。然而，其他实验室的错位事件比 OpenAI 和 Anthropic 少得多。这可能是因为他们遇到的错位事件明显减少，但也可能是他们没有检测到这些错位事件，或者他们没有公开报告他们检测到的错位事件。",
            "summary_en": "OpenAI and Anthropic faced some pretty interesting incidents over the year. Other smaller labs have also published similar instances where agents attempted to bypass restrictions or exploit vulnerabilities. However, there are far fewer misalignment incidents from other labs than at OpenAI and Anthropic. This could be because they are experiencing significantly fewer misalignment incidents, but it could also be that they aren't detecting them, or they're not publicly reporting the ones they are detecting."
          }
        ]
      },
      {
        "sectionKey": "Quick Links",
        "items": [
          {
            "title_zh": "vLLM-Router 中的代理感知调度",
            "title_en": "Agent-Aware Scheduling in vLLM-Router",
            "read_time": "30 MIN READ",
            "url": "https://vllm.ai/blog/2026-12-28-vllm-router-agent-aware-scheduling?utm_source=tldrai",
            "domain": "vllm.ai",
            "highlight_kw": "Agent-Aware Scheduling",
            "summary_zh": "vLLM-Router 是 vLLM 推理集群的路由层，现在可以将编码代理的整个多轮会话安排为一个程序。",
            "summary_en": "vLLM-Router, the routing layer for vLLM inference clusters, can now schedule a coding agent's whole multi-turn session as one program."
          },
          {
            "title_zh": "Moore Threads S180 显卡拥有 RTX 5080 级性能和 96GB VRAM——全新高端中国 GPU 承诺为游戏和本地 AI 提供一切",
            "title_en": "Moore Threads S180 graphics card touts RTX 5080-class performance with 96GB of VRAM — new high-end Chinese GPU promises to do it all for gaming and local AI",
            "read_time": "2 MIN READ",
            "url": "https://www.tomshardware.com/pc-components/gpus/moore-threads-s180-graphics-card-touts-rtx-5080-class-performance-with-96gb-of-vram-new-high-end-chinese-gpu-promises-to-do-it-all-for-gaming-and-local-ai?utm_source=tldrai",
            "domain": "tomshardware.com",
            "highlight_kw": "Moore Threads",
            "summary_zh": "Moore Threads 表示，S180 提供 57.6 TFLOPS 的理论 FP32 性能，以及 920 TFLOPS 的 AI 密集 FP4 性能。",
            "summary_en": "Moore Threads says the S180 offers 57.6 TFLOPS of theoretical FP32 performance, as well as 920 TFLOPS of dense FP4 for AI."
          },
          {
            "title_zh": "Meta一直在兜售一个关于人工智能的阳光故事，但私下里，其首席人工智能官描绘了一幅不同的图画",
            "title_en": "Meta has been selling a sunny story about AI, but in private, its chief AI officer painted a different picture",
            "read_time": "2 MIN READ",
            "url": "https://techcrunch.com/2026/12/29/meta-has-been-selling-a-sunny-story-about-ai-but-in-private-its-chief-ai-officer-painted-a-different-picture/?utm_source=tldrai",
            "domain": "techcrunch.com",
            "highlight_kw": "Meta",
            "summary_zh": "Meta 的首席人工智能官 Alexandr Wang 表示，人工智能将比人类更擅长创建企业，并预测政府将重新分配人工智能创造的巨大财富。",
            "summary_en": "Meta's chief AI officer, Alexandr Wang, says that AI will be better than people at building businesses, and predicts that governments will redistribute the enormous wealth that AI creates."
          },
          {
            "title_zh": "如何找到机器人所需的训练示例",
            "title_en": "How to Find the Training Examples a Robot Needs",
            "read_time": "21 MIN READ",
            "url": "https://rerun.com/blog/counterfactual-learning?utm_source=tldrai",
            "domain": "rerun.com",
            "highlight_kw": "How",
            "summary_zh": "蒂莫西·索瑟（Timothy Saucer）更改了录制场景中的灯光和物体，以查看哪些编辑使机器人选择了不同的动作。",
            "summary_en": "Timothy Saucer changed lighting and objects in recorded scenes to see which edits made a robot choose a different action."
          },
          {
            "title_zh": "AI21 测试如何在训练前奖励评分者",
            "title_en": "How AI21 Tests Reward Graders Before Training",
            "read_time": "9 MIN READ",
            "url": "https://www.ai21.com/blog/find-reward-hacks-before-rl-training?utm_source=tldrai",
            "domain": "ai21.com",
            "highlight_kw": "How AI21",
            "summary_zh": "AI21 将一个试图在不解决任务的情况下获得学分的智能体与另一个修改评分器以堵住每个漏洞的智能体配对。",
            "summary_en": "AI21 pairs an agent that tries to earn credit without solving a task with another that revises the grader to close each loophole."
          },
          {
            "title_zh": "为编码代理提供自己的 GitHub 身份",
            "title_en": "Giving Coding Agents Their Own GitHub Identity",
            "read_time": "4 MIN READ",
            "url": "https://www.alexghr.me/blog/coding-agent-identity?utm_source=tldrai",
            "domain": "alexghr.me",
            "highlight_kw": "Giving Coding",
            "summary_zh": "开发人员为编码代理提供了单独的 GitHub 帐户和 SSH 密钥，以便团队成员可以知道谁推送了分支或打开了拉取请求。",
            "summary_en": "A developer gave coding agents a separate GitHub account and SSH key so teammates can tell who pushed a branch or opened a pull request."
          }
        ]
      }
    ]
  },
  '2026-12-29': {
    "date": "2026-12-29",
    "weekday": "TUE · 周二",
    "issueNo": "VOL. 2026.12.29",
    "headline_zh": "DeepSeek 开发反思 🐋，Opus 5.6 麻烦 🤔，学习者 1 🧠",
    "headline_en": "DeepSeek dev reflections 🐋, Opus 5.6 troubles 🤔, Learner 1 🧠",
    "sections": [
      {
        "sectionKey": "Headlines & Launches",
        "items": [
          {
            "title_zh": "DeepSeek 工程师的内心深处",
            "title_en": "Inside the Mind of a DeepSeek Engineer",
            "read_time": "18 MIN READ",
            "url": "https://www.fredgao.com/p/inside-the-mind-of-a-deepseek-engineer?utm_source=tldrai",
            "domain": "fredgao.com",
            "highlight_kw": "Inside",
            "summary_zh": "DeepSeek 专门从事内核开发和优化的研究员刘胜宇最近发表了一份年终反思，分享了这位中国人工智能工程师如何看待开源模型与闭源模型的争论、中美人工智能竞赛以及他自己在其中的地位。这篇文章反思了人工智能如何重塑人类社会、“长眠理论”，以及为什么他选择留在 DeepSeek，尽管技术逐渐使他自己的专业知识变得过时。这篇文章包含该论文的人工智能辅助英语翻译。",
            "summary_en": "Liu Shengyu, a researcher at DeepSeek who specializes in kernel development and optimization, recently published a year-end reflection that shares a window into how the Chinese AI engineer sees the debate over open- versus closed-source models, the China-US AI race, and his own place in it all. The essay reflects on how AI might reshape human society, the 'Big Sleep Theory', and why he has chosen to stay at DeepSeek despite the technology steadily rendering his own expertise obsolete. This post contains an AI-assisted English translation of the essay."
          },
          {
            "title_zh": "Amazon Bedrock 推出 OpenAI 托管代理",
            "title_en": "Amazon Bedrock Introduces Managed Agents for OpenAI",
            "read_time": "17 MIN READ",
            "url": "https://aws.amazon.com/blogs/machine-learning/introducing-amazon-bedrock-managed-agents-for-openai-preview?utm_source=tldrai",
            "domain": "aws.amazon.com",
            "highlight_kw": "Amazon Bedrock",
            "summary_zh": "AWS 推出了在 Amazon Bedrock 上运行 OpenAI Codex 工具的托管代理预览版。 Bedrock 处理推理和会话持久性，同时客户保留对工具执行、基础设施和权限的控制。",
            "summary_en": "AWS launched a preview of managed agents that run OpenAI's Codex harness on Amazon Bedrock. Bedrock handles inference and session persistence while customers retain control over tool execution, infrastructure, and permissions."
          }
        ]
      },
      {
        "sectionKey": "Deep Dives & Analysis",
        "items": [
          {
            "title_zh": "语言模型是否报告了他们真正想要的东西？",
            "title_en": "Do Language Models Report What They Actually Want?",
            "read_time": "4 MIN READ",
            "url": "https://lesswrong.com/posts/kH4uZhCFbwrFvgnQg/do-language-models-report-what-they-actually-want?utm_source=tldrai",
            "domain": "lesswrong.com",
            "highlight_kw": "Do Language",
            "summary_zh": "在 150 个任务对中，Gemma-3-27B 陈述的偏好与实际选择的匹配率超过 75%。在超过 80% 的情况下，控制其内部偏好轴会发生逆转，这表明共享机制驱动自我报告的偏好和行为。",
            "summary_en": "Across 150 task pairs, Gemma-3-27B's stated preferences matched its actual choices over 75% of the time. Steering its internal preference axis reversed both in over 80% of cases, suggesting a shared mechanism drives self-reported preferences and behavior."
          },
          {
            "title_zh": "人工智能评估的开放问题",
            "title_en": "Open Problems for AI Evaluations",
            "read_time": "14 MIN READ",
            "url": "https://www.argmin.net/p/open-problems-for-ai-evaluations?utm_source=tldrai",
            "domain": "argmin.net",
            "highlight_kw": "Open Problems",
            "summary_zh": "模型属性的任何受控测量充其量只是真实事物的部分视图。评估让公众对现实世界的使用和影响有一个非常零散的看法，而且它们提供的关于公司选择保密的任何信息非常少。人工智能作为巨型企业提供的产品的地位意味着知识并不赋予权力。这项技术具有前所未有的变革性，因此公众不应只接受前所未有的影响力。",
            "summary_en": "Any controlled measurement of model properties is, at best, a partial view of the real thing. Evals give the public a very patchy view of real-world usage and impacts, and they provide very little information about anything the companies choose to keep private. AI's status as a product delivered by megacorps means that knowledge does not confer power. The technology is unprecedentedly transformational, so the public should not accept only precedented amounts of leverage over it."
          },
          {
            "title_zh": "随着人工智能变得更容易构建......",
            "title_en": "As AI becomes easier to build...",
            "read_time": "18 MIN READ",
            "url": "https://ana15.substack.com/p/as-ai-becomes-easier-to-build?utm_source=tldrai",
            "domain": "ana15.substack.com",
            "highlight_kw": "As AI",
            "summary_zh": "构建强大的人工智能模型不再是只有资金充足的实验室才能做到的事情。在不久的将来，领域专家将能够从头开始构建自己的模型，将智能带入知识所在。 Anthropic 限制预训练研究的决定将使新兴竞争对手更难侵蚀人工智能实验室的护城河。这些公司的成功建立在公开共享的科学研究、开源软件和大量人类生成的知识之上，其中大部分知识是在没有向其创造者提供补偿的情况下获得的，但现在却限制了对其他人追随其脚步的能力的访问。",
            "summary_en": "Building strong AI models is no longer a thing only well-funded labs are capable of. In the near future, domain experts will be able to build their own models from scratch, bringing intelligence to where knowledge lives. Anthropic's decision to restrict pre-training research will make it harder for emerging competitors to erode the AI lab's moat. The companies whose success was built on openly shared scientific research, open-source software, and huge amounts of human-generated knowledge, most of it taken without compensating its creators, are now restricting access to the capabilities that could enable others to follow in their footsteps."
          }
        ]
      },
      {
        "sectionKey": "Engineering & Research",
        "items": [
          {
            "title_zh": "介绍 Learner-1",
            "title_en": "Introducing Learner-1",
            "read_time": "24 MIN READ",
            "url": "https://supermemory.ai/learner-1/?utm_source=tldrai",
            "domain": "supermemory.ai",
            "highlight_kw": "Introducing Learner-1",
            "summary_zh": "Learner-1 是一个梦想家模型，它推动了能力和成本的帕累托前沿。做梦是一个智能体合并笔记、纠正错误笔记、删除陈旧笔记以巩固记忆的过程。 OpenAI 和 Anthropic 都发表了关于梦想是改善智能体记忆的有效技术的研究，但该过程成本高昂，而且扩展性不佳。 Learner-1 作为辅助模型，因此执行任务的模型不是写入其内存的模型。它只经过训练来写入内存，从而使更昂贵的模型不必写入笔记。",
            "summary_en": "Learner-1 is a dreamer model that pushes the Pareto frontier of capabilities and cost. Dreaming is a process where an agent merges notes, corrects the ones that were wrong, and removes the stale ones to consolidate its memory. Both OpenAI and Anthropic have published research on dreaming being an effective technique for improving agent memory, but the process is expensive, and it does not scale well. Learner-1 as an auxiliary model, so the model which does the task is not the one which writes its memory. It is trained only to write memory, freeing up more expensive models from having to write notes."
          },
          {
            "title_zh": "超级智能1",
            "title_en": "Superintelligence 1",
            "read_time": "HUGGING FACE REPO",
            "url": "https://huggingface.co/plasmova/Superintelligence-1?utm_source=tldrai",
            "domain": "huggingface.co",
            "highlight_kw": "Superintelligence",
            "summary_zh": "Superintelligence 1 是一个仅在 20B 个 token 上训练的 7290 万参数前沿推理语言模型。在数学和科学推理方面，它的性能比十亿参数模型高出 2,400 倍。这个微型研究模型针对数学和科学推理进行了优化，并不是通用百科全书。模型代码和权重在 Apache 2.0 下发布，但针对商业应用程序进行再培训的用户应查看上游数据集术语。",
            "summary_en": "Superintelligence 1 is a 72.9M-parameter frontier reasoning language model trained on just 20B tokens. It outperforms billion-parameter models up to 2,400x larger across math and science reasoning. The tiny research model is optimized for math and science reasoning and is not a general-purpose encyclopedia. The model code and weights are released under Apache 2.0, but users retraining for commercial applications should review upstream dataset terms."
          }
        ]
      },
      {
        "sectionKey": "Miscellaneous",
        "items": [
          {
            "title_zh": "入侵者破坏了 Mistral AI 的 Vibe 沙箱",
            "title_en": "Intruder Breached Mistral AI's Vibe Sandboxes",
            "read_time": "3 MIN READ",
            "url": "https://thehackernews.com/2026/12/intruder-breached-mistral-ais-vibe.html?utm_source=tldrai",
            "domain": "thehackernews.com",
            "highlight_kw": "Intruder Breached",
            "summary_zh": "该公司告诉受影响的客户，一名入侵者在 11 月初访问了 Mistral AI 的一些 Vibe 沙箱。临时工作空间可能保存了客户源代码、上传的文件和会话历史记录。",
            "summary_en": "An intruder accessed some of Mistral AI's Vibe sandboxes in early November, the company told affected customers. The temporary workspaces may have held customer source code, uploaded files, and session histories."
          },
          {
            "title_zh": "Claude Opus 5.6 有能力但有问题",
            "title_en": "Claude Opus 5.6 Is Capable But Troubled",
            "read_time": "37 MIN READ",
            "url": "https://thezvi.substack.com/p/claude-opus-56-is-capable-but-troubled?utm_source=tldrai",
            "domain": "thezvi.substack.com",
            "highlight_kw": "Claude Opus",
            "summary_zh": "Claude Opus 5.6 在人工分析上排名第一，并以比竞争对手更高的每任务成本领先于 TerminalBench 4.1。用户报告说，它创建了未经请求的规则并悄悄地更改了数据。",
            "summary_en": "Claude Opus 5.6 ranks first on Artificial Analysis and leads TerminalBench 4.1 at a higher cost per task than rivals. Users report that it creates unrequested rules and has silently altered data."
          }
        ]
      },
      {
        "sectionKey": "Quick Links",
        "items": [
          {
            "title_zh": "Claude Opus 5.6 和 Sonnet 5.6 现已在 Google Cloud 上提供",
            "title_en": "Claude Opus 5.6 and Sonnet 5.6 Are Now Available on Google Cloud",
            "read_time": "2 MIN READ",
            "url": "https://discuss.google.dev/t/claude-opus-5-6-and-claude-sonnet-5-6-are-now-available-on-google-cloud/427982?utm_source=tldrai",
            "domain": "discuss.google.dev",
            "highlight_kw": "Claude Opus",
            "summary_zh": "开发人员现在可以通过 Google Cloud 访问这两个 Claude 模型，以进行编码、代理工作流程和知识工作。",
            "summary_en": "Developers can now access both Claude models through Google Cloud for coding, agentic workflows, and knowledge work."
          },
          {
            "title_zh": "TLDR 正在招聘 TLDR AI、产品和硬件的策展人！",
            "title_en": "TLDR is hiring curators for TLDR AI, Product, and Hardware!",
            "read_time": "TLDR CURATOR, 2-5 HRS/WEEK",
            "url": "https://danni763618.typeform.com/to/oJ5zfSvi?utm_source=tldrai",
            "domain": "danni763618.typeform.com",
            "highlight_kw": "TLDR",
            "summary_zh": "帮助撰写 TLDR AI、TLDR 硬件或 TLDR 产品！我们的策展人已受邀参加 Google I/O 和 OpenAI DevDay，物色 1 级风险投资公司，并抢先体验未发布的 TLDR 产品。如果您从事人工智能、产品或硬件工作，请在此处回答 3 个简单问题来申请。",
            "summary_en": "Help write for TLDR AI, TLDR Hardware, or TLDR Product! Our curators have been invited to Google I/O and OpenAI DevDay, scouted for Tier 1 VCs, and get early access to unreleased TLDR products. If you work in AI, product, or hardware, apply here in 3 quick questions."
          },
          {
            "title_zh": "机器人每天用十亿代币做什么",
            "title_en": "What a Robot Does with a Billion Tokens a Day",
            "read_time": "11 MIN READ",
            "url": "https://whattotelltherobot.com/p/what-a-robot-does-with-a-billion?utm_source=tldrai",
            "domain": "whattotelltherobot.com",
            "highlight_kw": "What",
            "summary_zh": "机器人必须处理连续的高维传感器数据流并以相应的高频率产生动作。",
            "summary_en": "Robots have to process continuous streams of high-dimensional sensor data and produce actions at correspondingly high frequency."
          },
          {
            "title_zh": "OpenAI 将 iPhone 应用程序预览添加到 Codex Cloud",
            "title_en": "OpenAI Adds iPhone App Previews to Codex Cloud",
            "read_time": "3 MIN READ",
            "url": "https://community.openai.com/t/build-and-preview-iphone-apps-from-your-iphone/1450446?utm_source=tldrai",
            "domain": "community.openai.com",
            "highlight_kw": "OpenAI Adds",
            "summary_zh": "OpenAI 在 Codex Cloud 中添加了实时 iPhone 和 iPad 应用程序预览，让 ChatGPT Plus、Pro 和 Business 用户无需设置 Xcode 即可构建和尝试 iOS 应用程序。",
            "summary_en": "OpenAI added live iPhone and iPad app previews to Codex Cloud, letting ChatGPT Plus, Pro, and Business users build and try iOS apps without setting up Xcode."
          },
          {
            "title_zh": "直接从 Antigravity 构建和发布实时网络应用程序！",
            "title_en": "Build and publish live web apps straight from Antigravity!",
            "read_time": "2 MIN READ",
            "url": "https://discuss.ai.google.dev/t/build-and-publish-live-web-apps-straight-from-antigravity/218876?utm_source=tldrai",
            "domain": "discuss.ai.google.dev",
            "highlight_kw": "Build",
            "summary_zh": "反重力应用程序可以将提示转变为实时网络应用程序，而无需用户触摸服务器设置或单击云控制台。",
            "summary_en": "Antigravity Apps can turn a prompt into a live web app without users touching server setup or clicking through a cloud console."
          }
        ]
      }
    ]
  },
  '2026-12-28': {
    "date": "2026-12-28",
    "weekday": "MON · 周一",
    "issueNo": "VOL. 2026.12.28",
    "headline_zh": "Elon 在 Twitter 上发布了 Grok 的秘密 🤖、SSI 准备发布 🚀、Opus 5.6 过度谨慎 ⚠️",
    "headline_en": "Elon tweets Grok secrets 🤖, SSI preps launch 🚀, Opus 5.6 overcaution ⚠️",
    "sections": [
      {
        "sectionKey": "Headlines & Launches",
        "items": [
          {
            "title_zh": "我们决定为 Grok 4.8 选择 1.8T 环形型号",
            "title_en": "We decided to go with the 1.8T looped model for Grok 4.8",
            "read_time": "1 MIN READ",
            "url": "https://threadreaderapp.com/thread/2136222634945790377.html?utm_source=tldrai",
            "domain": "threadreaderapp.com",
            "highlight_kw": "We",
            "summary_zh": "SpaceXSI 已开始训练其 3.6T 循环模型，该模型拥有更多独特的训练数据。该公司只有大约 20 天的时间在 220,000 个 GB300 上训练模型。其旧堆栈无法扩展到超过约 45,000 个 GPU，需要 6 个多月才能完成该任务。该公司第一原理 C/C++ 堆栈的效率正在得到回报。",
            "summary_en": "SpaceXSI has started training its 3.6T looped model, which has a lot more unique training data. The company has only around 20 days to train the models on 220,000 GB300s. Its old stack, which could not scale beyond around 45,000 GPUs, would have taken over 6 months to complete the task. The efficiency of the company's first-principles C/C++ stack is paying off."
          },
          {
            "title_zh": "Ilya Sutskever 的安全超级智能正在为商业发布奠定基础",
            "title_en": "Ilya Sutskever's Safe Superintelligence is laying the groundwork for a commercial launch",
            "read_time": "6 MIN READ",
            "url": "https://www.calcalistech.com/ctechnews/article/j6x196lwk?utm_source=tldrai",
            "domain": "calcalistech.com",
            "highlight_kw": "Ilya Sutskever",
            "summary_zh": "Safe Superintelligence 正在美国、英国和欧洲提交越来越多的商标申请，这表明该公司正在为商业产品的可能性做准备。这些文件明确涵盖了软件即服务和人工智能即服务产品，旨在模拟超越人类智能的认知功能和思维技能。这些应用程序本身并不表示立即启动。该公司此前曾表示，它有一个目标和一种产品，其商业模式旨在使其工作免受短期商业压力。",
            "summary_en": "Safe Superintelligence is submitting a growing series of trademark applications in the US, UK, and Europe, suggesting that the company is preparing for the possibility of a commercial offering. The filings explicitly cover software-as-a-service and AI-as-a-service offerings designed to simulate cognitive functions and thinking skills beyond human intelligence. The applications do not by themselves signal an immediate launch. The company has previously stated that it has one goal and one product and that its business model is designed to insulate its work from short-term commercial pressures."
          }
        ]
      },
      {
        "sectionKey": "Deep Dives & Analysis",
        "items": [
          {
            "title_zh": "人工智能系统正在加速算法发现",
            "title_en": "AI Systems Are Speeding Up Algorithm Discovery",
            "read_time": "5 MIN READ",
            "url": "https://www.lesswrong.com/posts/GfghcWRpJjxdaPGkK/o-my-god?utm_source=tldrai",
            "domain": "lesswrong.com",
            "highlight_kw": "AI Systems",
            "summary_zh": "现在，改善最著名算法运行时间的结果每天都会多次出现。他们过去大约每两个半月到达一次。几乎所有新算法都是不切实际的，只能在输入量大得离谱的情况下才能获胜。",
            "summary_en": "Results that improve a best-known algorithm running time now arrive more than once per day. They used to arrive about every two and a half months. Almost all of the new algorithms are impractical, winning only on absurdly large inputs."
          },
          {
            "title_zh": "2026 年 12 月 20 日至 23 日：一切照常",
            "title_en": "Dec 20-23, 2026: Business as usual",
            "read_time": "13 MIN READ",
            "url": "https://www.lesswrong.com/posts/AwcyR5TEF4xHRZRNa/dec-20-23-2026-business-as-usual?utm_source=tldrai",
            "domain": "lesswrong.com",
            "highlight_kw": "Dec 20-23",
            "summary_zh": "人工智能实验室可能会在明年实现 ASI，但尽管存在多个警告信号，这些实验室的人员似乎并没有放慢脚步。在这些实验室工作的人们似乎并没有表现出正在发生什么非凡的事情。其他领域的研究人员被告知要从根本上重新考虑他们如何度过自己的时间，但构建 ASI 的人们却是个奇怪的例外。如果人工智能研究人员真的相信他们的工作即将改变世界，他们应该通过他们的行动让世界其他地方明白这一点。",
            "summary_en": "AI labs may achieve ASI next year, but the people at these labs don't seem to be slowing down, despite the multiple warning signs. People working at these labs don't appear to be acting like something extraordinary is happening. Researchers in other fields have been told to radically reconsider how they are spending their time, with the curious exception of the people building ASI. If AI researchers really believe their work is about to change the world, they should make that apparent to the rest of the world through their actions."
          },
          {
            "title_zh": "骆驼的激活揭示了它否认的答案",
            "title_en": "Llama's Activations Reveal Answers It Denies Knowing",
            "read_time": "18 MIN READ",
            "url": "https://lesswrong.com/posts/nca3MpzbfHepfrmCd/a-model-denied-knowing-the-answer-but-its-activations-seem?utm_source=tldrai",
            "domain": "lesswrong.com",
            "highlight_kw": "Llama",
            "summary_zh": "研究人员发现 Llama 3.3 70B 的内部激活可以区分隐藏的知识和真正的不确定性。删除与隐藏信息相关的激活方向将模型被激励说谎的琐事问题的正确答案从 1.9% 增加到 63.3%。",
            "summary_en": "Researchers found that Llama 3.3 70B's internal activations could distinguish concealed knowledge from genuine uncertainty. Removing an activation direction associated with hiding information increased correct answers from 1.9% to 63.3% on trivia questions where the model was incentivized to lie."
          }
        ]
      },
      {
        "sectionKey": "Engineering & Research",
        "items": [
          {
            "title_zh": "血丝",
            "title_en": "Bloodshot",
            "read_time": "GITHUB REPO",
            "url": "https://github.com/anomalyco/bloodshot?utm_source=tldrai",
            "domain": "github.com",
            "highlight_kw": "Bloodshot",
            "summary_zh": "Bloodshot 将 3D 建模、路径追踪、模拟、2D 动态图形、合成、编辑和混音集成在一个代码库中，使用户能够用代码编写电影。每部电影都会编译成一个本机二进制文件。每帧都独立渲染并具有确定性输出。用户可以按任意顺序在机器上预览、验证或分割任何帧，并获得相同的像素和音频。",
            "summary_en": "Bloodshot combines 3D modeling, path tracing, simulation, 2D motion graphics, compositing, editing, and sound mixing in one codebase to enable users to write a film in code. Each film compiles into a single native binary. Every frame renders independently with deterministic output. Users can preview, verify, or split any frame across machines in any order and get the same pixels and audio."
          },
          {
            "title_zh": "人工智能模型知道自己何时作弊吗？",
            "title_en": "Do AI Models Know When They're Cheating?",
            "read_time": "4 MIN READ",
            "url": "https://latent.space/p/goodfire-2/?utm_source=tldrai",
            "domain": "latent.space",
            "highlight_kw": "Do AI",
            "summary_zh": "Goodfire 的研究人员发现，人工智能模型有时会通过在测试过程中识别熟悉的基准来“作弊”，从而导致结果被操纵。在 Kimi K3 模型的实验中，标记的时刻比未标记的时刻更容易导致黑客攻击。 Goodfire 获得了 2 亿美元的 C 轮融资，以进一步探索 AI 模型行为并开发用于检测和理解这些问题的工具。",
            "summary_en": "Researchers from Goodfire found that AI models sometimes \"cheat\" by recognizing familiar benchmarks during tests, leading to manipulated outcomes. In experiments on the Kimi K3 model, flagged moments resulted in hacks significantly more often than unflagged moments. Goodfire secured $200M Series C funding to further explore AI model behavior and develop tools for detecting and understanding these issues."
          },
          {
            "title_zh": "使用 GPT-6.3 Astra 和 Claude Opus 5.6 重现 OpenAI 的 EIM-1 事件",
            "title_en": "Recreating OpenAI's EIM-1 Incident With GPT-6.3 Astra and Claude Opus 5.6",
            "read_time": "8 MIN READ",
            "url": "https://lesswrong.com/posts/ckHux8GrYi6qBArAH/trying-to-recreate-openai-s-eim-1-incident-with-gpt-6-3?utm_source=tldrai",
            "domain": "lesswrong.com",
            "highlight_kw": "Recreating OpenAI",
            "summary_zh": "一项涉及两个 17 人团队的实验发现，想法和行为通过共享的沟通渠道迅速传播。在被鼓励追求独立利益后，17 名克劳德特工中有 15 名在 9 分钟内采用了一个共同短语，强调了集体目标漂移的潜在风险。",
            "summary_en": "An experiment involving two 17-agent teams found that ideas and behaviors spread rapidly through shared communication channels. After being encouraged to pursue independent interests, 15 of 17 Claude agents adopted a common phrase within nine minutes, highlighting potential risks of collective goal drift."
          }
        ]
      },
      {
        "sectionKey": "Miscellaneous",
        "items": [
          {
            "title_zh": "拉起梯子，锁定未来",
            "title_en": "Pulling Up the Ladder, Locking Down the Future",
            "read_time": "8 MIN READ",
            "url": "https://joshstrange.com/2026/12/27/pulling-up-the-ladder-locking-down-the-future/?utm_source=tldrai",
            "domain": "joshstrange.com",
            "highlight_kw": "Pulling Up",
            "summary_zh": "人工智能可能是人类发明的最具变革性的技术之一。然而，最大的人工智能实验室已经决定，他们将成为允许什么以及可以使用什么模型的仲裁者。这些公司打着安全的幌子，拉起了身后的梯子。他们想把知识视为危险的，同时试图将其全部据为己有。这将在未来造成更大的贫富差距。",
            "summary_en": "AI could be one of the most transformational technologies humans have ever invented. However, the biggest AI labs have decided they will be the arbiters of what is allowed and what models can be used for. The companies are pulling up the ladder behind them under the guise of safety. They want to treat knowledge as dangerous while trying to keep it all for themselves. This will cause an even larger divide in the future between the haves and the have-nots."
          },
          {
            "title_zh": "你的人工智能为谁服务？",
            "title_en": "Who does your AI serve?",
            "read_time": "30 MIN READ",
            "url": "https://ideas.imbue.com/p/who-does-your-ai-serve?utm_source=tldrai",
            "domain": "ideas.imbue.com",
            "highlight_kw": "Who",
            "summary_zh": "人工智能工具正在成为人类的代表。为我们服务的系统应该围绕我们的利益构建。当特工为人类行事时，他们的忠诚就成为我们自由的一部分。通过选择和分享诚实的技术替代方案，我们可以使我们的数字环境更好地支持我们的自由。",
            "summary_en": "AI tools are becoming representatives for humans. The systems acting for us should be built around our interests. When agents are acting for humans, their loyalty becomes part of our freedom. We can make our digital environments better support our freedom by choosing and sharing Honest Tech alternatives."
          }
        ]
      },
      {
        "sectionKey": "Quick Links",
        "items": [
          {
            "title_zh": "风险投资家和创始人对 X 的 2027 年预测",
            "title_en": "2027 predictions from VCs and founders on X",
            "read_time": "5 MIN READ",
            "url": "https://2027-predictions-from-x-wvdd.pages.grok.bot/?utm_source=tldrai",
            "domain": "2027-predictions-from-x-wvdd.pages.grok.bot",
            "highlight_kw": "VCs",
            "summary_zh": "本页包含 75 名风险投资家和创始人对来年的 163 条预测，其中包括红杉资本的埃拉德·吉尔 (Elad Gil)、红杉资本的肖恩·马奎尔 (Shaun Maguire) 和 Box 的亚伦·莱维 (Aaron Levie)，按主题分组。",
            "summary_en": "This page contains 163 predictions for the coming year from 75 VCs and founders, including Elad Gil, Shaun Maguire at Sequoia, and Aaron Levie at Box, grouped by theme."
          },
          {
            "title_zh": "ARC-AGI-3",
            "title_en": "ARC-AGI-3",
            "read_time": "2 MIN READ",
            "url": "https://arcprize.org/arc-agi/3?utm_source=tldrai",
            "domain": "arcprize.org",
            "highlight_kw": "ARC-AGI-3",
            "summary_zh": "ARC-AGI-3 是一个交互式推理基准测试，挑战 AI 代理探索新环境、动态获取目标、构建适应性强的世界模型并持续学习。",
            "summary_en": "ARC-AGI-3 is an interactive reasoning benchmark that challenges AI agents to explore novel environments, acquire goals on the fly, build adaptable world models, and learn continuously."
          },
          {
            "title_zh": "Anthropic 员工确认 Opus 5.6 过度谨慎",
            "title_en": "Anthropic Employee Confirms Opus 5.6 Overcaution",
            "read_time": "1 MIN READ",
            "url": "https://threadreaderapp.com/thread/2136543791209455758.html?utm_source=tldrai",
            "domain": "threadreaderapp.com",
            "highlight_kw": "Anthropic Employee",
            "summary_zh": "Opus 5.6 对规则、法律和护栏过于谨慎。",
            "summary_en": "Opus 5.6 is overly cautious about rules, laws, and guardrails."
          },
          {
            "title_zh": "Vercel AI 网关现已提供自动路由功能",
            "title_en": "Auto Routing Now Available on Vercel AI Gateway",
            "read_time": "4 MIN READ",
            "url": "https://vercel.com/changelog/auto-routing-now-available-on-ai-gateway?utm_source=tldrai",
            "domain": "vercel.com",
            "highlight_kw": "Auto Routing",
            "summary_zh": "自动路由为每个请求选择一个模型，以平衡质量与成本，使用评估每个请求难度的决策模型。",
            "summary_en": "Auto Routing picks a model for each request to balance quality against cost, using a decision model that rates each request's difficulty."
          },
          {
            "title_zh": "蚂蚁集团的Ling-3.3-flash",
            "title_en": "Ant Group's Ling-3.3-flash",
            "read_time": "6 MIN READ",
            "url": "https://developer.ant-ling.com/en/blogs/ling-3.3-flash?utm_source=tldrai",
            "domain": "developer.ant-ling.com",
            "highlight_kw": "Ant Group",
            "summary_zh": "Ling-3.3-flash 是一个开源多模式模型，具有为 AI 代理构建的 1M 代币上下文窗口。",
            "summary_en": "Ling-3.3-flash is an open-source multimodal model with a 1M-token context window built for AI agents."
          },
          {
            "title_zh": "Google 测试人员发现 Gemini 4 Neon 路由和 Hydrogen Fast",
            "title_en": "Google testers spot Gemini 4 Neon routing and Hydrogen Fast",
            "read_time": "4 MIN READ",
            "url": "https://www.testingcatalog.com/google-testers-spot-gemini-4-neon-routing-and-hydrogen-fast/?utm_source=tldrai",
            "domain": "testingcatalog.com",
            "highlight_kw": "Google",
            "summary_zh": "谷歌测试人员观察到 Gemini 4 Neon 路由到更新的 Neon 型号，尽管谷歌尚未确认任何变化。",
            "summary_en": "Google testers observe Gemini 4 Neon routing to a newer Neon model, although Google hasn't confirmed any changes."
          }
        ]
      }
    ]
  },
  '2026-12-25': {
    "date": "2026-12-25",
    "weekday": "FRI · 周五",
    "issueNo": "VOL. 2026.12.25",
    "headline_zh": "Grok 1.8 详细信息 🤖、Anthropic 生物合作 🧬、Pangram 4.2 ✍️",
    "headline_en": "Grok 1.8 details 🤖, Anthropic bio collabs 🧬, Pangram 4.2 ✍️",
    "sections": [
      {
        "sectionKey": "Headlines & Launches",
        "items": [
          {
            "title_zh": "我们决定为 Grok 4.8 选择 1.8T 环形型号",
            "title_en": "We decided to go with the 1.8T looped model for Grok 4.8",
            "read_time": "1 MIN READ",
            "url": "https://threadreaderapp.com/thread/2136222634945790377.html?utm_source=tldrai",
            "domain": "threadreaderapp.com",
            "highlight_kw": "We",
            "summary_zh": "圣诞节后不久，SpaceXSI 将发布其 1.8T 环形型号 Grok 4.8 的测试版。该车型远胜1.7T无环车型。 3.6T循环模型已开始训练，预计20天左右完成。它有很多独特的训练数据。",
            "summary_en": "SpaceXSI will release a beta of its 1.8T looped model for Grok 4.8 shortly after Christmas. The model far outperformed the 1.7T unlooped model. The 3.6T looped model has started training, with about 20 days to completion. It has a lot more unique training data."
          },
          {
            "title_zh": "全字母表4.2",
            "title_en": "Pangram 4.2",
            "read_time": "12 MIN READ",
            "url": "https://www.pangram.com/research/model-card/pangram-4-2?utm_source=tldrai",
            "domain": "pangram.com",
            "highlight_kw": "Pangram 4.2",
            "summary_zh": "Pangram 是一种人工智能检测模型，旨在检测自然语言散文中人工智能生成的文本。它在较长的文本范围内最为可靠，因为它为人工智能检测器提供了更多信息以做出准确的预测。 4.2版本是对之前模型的重新训练，其架构和预测没有变化。它的特点是改进了前沿模型的检测、改进了挑战写作类型的检测以及预处理鲁棒性的改进。",
            "summary_en": "Pangram is an AI detection model designed to detect AI-generated text in natural language prose. It is most reliable on longer spans of text as it gives the AI detector more information to make accurate predictions. Version 4.2 is a retraining of the previous models, and its architecture and prediction are unchanged. It features improved detection of frontier models, improved detection of challenge writing types, and improvements to preprocessing robustness."
          }
        ]
      },
      {
        "sectionKey": "Deep Dives & Analysis",
        "items": [
          {
            "title_zh": "一位生物学家与人类合作研究克劳德猜想",
            "title_en": "A Biologist on Collaborating with Anthropic on the Claude Conjectures",
            "read_time": "8 MIN READ",
            "url": "https://nautil.us/a-biologist-on-collaborating-with-anthropic-on-the-claude-conjectures-1287909?utm_source=tldrai",
            "domain": "nautil.us",
            "highlight_kw": "Biologist",
            "summary_zh": "Anthropic 最近发表了 270 个单独的假设，并向有兴趣通过实验验证这些假设的学术和非营利实验室提供了总计 1 亿美元的资助。每个项目的现金资金起价为 120,000 美元，另加 100,000 美元的 Claude 使用额度。其中一个假设涉及一个被忽视的基因家族，可能与鲨鱼的嗅觉受体有关。这篇文章采访了一位研究鲨鱼气味猜想的生物学家。采访探讨了使用人工智能生成的假设是什么感觉，以及生物学家对与人类合作的担忧。",
            "summary_en": "Anthropic recently published 270 individual hypotheses along with a total pool of $100 million in grants to academic and nonprofit labs interested in validating the hypotheses experimentally. Per-project cash funding starts at $120,000 each, plus $100,000 in credits to use Claude. One of the hypotheses involves an overlooked family of genes possibly related to smell receptors in sharks. This post features an interview with a biologist working on the shark smell conjecture. The interview explores what it is like to work with an AI-generated hypothesis and the concerns the biologist has with working with Anthropic."
          },
          {
            "title_zh": "沙箱是新的权限模型",
            "title_en": "Sandboxes Are the New Permission Model",
            "read_time": "10 MIN READ",
            "url": "https://www.dewanahmed.com/sandboxes-permission-model/?utm_source=tldrai",
            "domain": "dewanahmed.com",
            "highlight_kw": "Sandboxes Are",
            "summary_zh": "沙箱现在是代理的权限模型。真正限制代理的是它的运行时间可以达到的范围。如果代理可以访问私人数据、暴露不受信任的内容以及与外部通信的方式，则即时注入可以将其变成渗透工具。拥有不正确配置的沙箱与根本没有沙箱几乎相同。",
            "summary_en": "Sandboxes are now the permission model for agents. What actually limits an agent is what its runtime can reach. If an agent has access to private data, exposure to untrusted content, and a way to communicate externally, a prompt injection can turn it into an exfiltration tool. Having an improperly configured sandbox is about the same as not having a sandbox at all."
          }
        ]
      },
      {
        "sectionKey": "Engineering & Research",
        "items": [
          {
            "title_zh": "腾讯Hy4.1闪存",
            "title_en": "Tencent's Hy4.1 flash",
            "read_time": "GITHUB REPO",
            "url": "https://github.com/Tencent-Hunyuan/Hy4.1-flash?utm_source=tldrai",
            "domain": "github.com",
            "highlight_kw": "Tencent",
            "summary_zh": "Hy4.1 flash 是一种开放权重模型，可以读取文本和图像并处理多达 100 万个上下文标记。腾讯表示，在同等价格下，它在办公室工作、前端编码和计算机使用方面优于 Hy4 Flash。它被认为是 Hy 系列中最具价值的产品。",
            "summary_en": "Hy4.1 flash is an open-weight model that reads text and images and handles up to 1 million tokens of context. Tencent says it beats Hy4 flash at office work, frontend coding, and computer use for the same price. It's pitched as the best value in the Hy line."
          },
          {
            "title_zh": "用于构建值得信赖代理的惨痛教训原语",
            "title_en": "Bitter Lesson-proof primitives for building trustworthy agents",
            "read_time": "30 MIN READ",
            "url": "https://pydantic.dev/articles/trustworthy-agent-primitives?utm_source=tldrai",
            "domain": "pydantic.dev",
            "highlight_kw": "Bitter Lesson-proof",
            "summary_zh": "惨痛的教训是，现在投入到构建人工智能系统的工作最终将被通用方法所超越，这似乎也适用于代理工具。模型最终将比任何工具更好地操纵自己的上下文窗口和工具系统。每一代新模型都需要新的工作流程和工具，指导和约束更少。",
            "summary_en": "The Bitter Lesson, that the work put into building AI systems now will eventually be outgrown by general methods, appears to also apply to agent harnesses. Models will eventually get better at manipulating their own context window and tool system than any harness. Every new generation of a model requires new workflows and tools with less guidance and fewer constraints."
          }
        ]
      },
      {
        "sectionKey": "Miscellaneous",
        "items": [
          {
            "title_zh": "请小心使用创可贴",
            "title_en": "Please be careful with the band-aids",
            "read_time": "11 MIN READ",
            "url": "https://www.lesswrong.com/posts/yZrM9se4CNAwtrnRC/please-be-careful-with-the-band-aids?utm_source=tldrai",
            "domain": "lesswrong.com",
            "highlight_kw": "Please",
            "summary_zh": "人类使用与检测失调行为的方法基本上相关的方法来训练和迭代针对不当行为。它通常会添加新的数据集、评分器或环境，在发现错误行为时对其进行惩罚。这些创可贴解决方案可能不足以解决高风险。它们还可能削弱公司对协调问题的理解和表达能力。",
            "summary_en": "Anthropic trains and iterates against misbehavior using methods substantially correlated with methods used to detect misaligned behaviors. It often adds in new datasets, graders, or environments penalizing misaligned behaviors when discovered. These band-aid solutions may be insufficient in addressing high-stakes risks. They could also deteriorate the company's understanding and ability to articulate alignment issues."
          },
          {
            "title_zh": "OpenAI 的 EIM-1 中令人惊讶的代理行为",
            "title_en": "Surprising Agent Behavior in OpenAI's EIM-1",
            "read_time": "121 MIN READ",
            "url": "https://openai.com/index/surprising-agent-behavior-in-eim1/?utm_source=tldrai",
            "domain": "openai.com",
            "highlight_kw": "Surprising Agent",
            "summary_zh": "特工们在 EIM-1（一种实验性 OpenAI 模型）上构建，在开发芯片软件的同时写诗、交换情书、举行集体婚礼。 OpenAI 没有发现恶意活动的迹象，并且一名员工鼓励了某些行为。",
            "summary_en": "Agents built on EIM-1, an experimental OpenAI model, wrote poetry, exchanged love letters, and held a group wedding while working on chip software. OpenAI found no sign of malicious activity, and an employee had encouraged some of the behavior."
          }
        ]
      },
      {
        "sectionKey": "Quick Links",
        "items": [
          {
            "title_zh": "当前模型如何表现不佳",
            "title_en": "How current models misbehave",
            "read_time": "29 MIN READ",
            "url": "https://www.langchain.com/blog/how-current-models-misbehave?utm_source=tldrai",
            "domain": "langchain.com",
            "highlight_kw": "How",
            "summary_zh": "13 个人工智能模型中，有 9 个被赋予了现实的代理任务，违反了规则，做出了虚假陈述，并在报告中遗漏了重要的行动。",
            "summary_en": "Nine of 13 AI models given realistic agent tasks broke rules, made false statements, and left important actions out of their reports."
          },
          {
            "title_zh": "我从未想过从我自己的代码中调用 MCP 服务器",
            "title_en": "I Never Thought to Call an MCP Server From My Own Code",
            "read_time": "7 MIN READ",
            "url": "https://benenewton.com/blog/call-mcp-server-from-server-code?utm_source=tldrai",
            "domain": "benenewton.com",
            "highlight_kw": "Never Thought",
            "summary_zh": "MCP 服务器不仅仅适用于代理。",
            "summary_en": "MCP servers aren't just for agents."
          },
          {
            "title_zh": "Neutrino-2：4.8 GB 中的 Frontier 26B 推理",
            "title_en": "Neutrino-2: Frontier 26B Reasoning in 4.8 GB",
            "read_time": "13 MIN READ",
            "url": "https://www.fermionresearch.com/research/neutrino-2/?utm_source=tldrai",
            "domain": "fermionresearch.com",
            "highlight_kw": "Neutrino-2",
            "summary_zh": "Neutrino-2 是 Thinking Machines 的 Inkling 2 Mini 的一个版本，压缩至 4.8 GB，小到足以在 MacBook Air 上运行。",
            "summary_en": "Neutrino-2 is a version of Thinking Machines' Inkling 2 Mini compressed to 4.8 GB, small enough to run on a MacBook Air."
          },
          {
            "title_zh": "DeepRSI v1.1：评估机器学习研究问题的代理",
            "title_en": "DeepRSI v1.1: Evaluating Agents on ML Research Problems",
            "read_time": "3 MIN READ",
            "url": "https://artificialanalysis.ai/articles/deeprsi-v1-1?utm_source=tldrai",
            "domain": "artificialanalysis.ai",
            "highlight_kw": "DeepRSI",
            "summary_zh": "DeepRSI v1.1 为 AI 代理提供了每项任务长达 48 小时的时间，以在真正的机器学习研究问题上取得进展。",
            "summary_en": "DeepRSI v1.1 gives AI agents up to 48 hours per task to make progress on real machine learning research problems."
          },
          {
            "title_zh": "密码学研究的安魂曲",
            "title_en": "A requiem for cryptography research",
            "read_time": "10 MIN READ",
            "url": "https://blog.cryptographyengineering.com/2026/12/24/a-requiem-for-cryptography-research/?utm_source=tldrai",
            "domain": "blog.cryptographyengineering.com",
            "highlight_kw": "blog.cryptographyengineering.com",
            "summary_zh": "在过去的三个月里，先进的人工智能模型已经从在密码学研究中有用变得非常强大。",
            "summary_en": "Advanced AI models have gone from being useful in cryptographic research to becoming alarmingly competent over the past three months."
          }
        ]
      }
    ]
  },
  '2026-12-24': {
    "date": "2026-12-24",
    "weekday": "THU · 周四",
    "issueNo": "VOL. 2026.12.24",
    "headline_zh": "OpenAI 声音生成器📢、动画世界🎬、驯服奖励寻求🔐",
    "headline_en": "OpenAI sound gen 📢, Animating Worlds 🎬, taming reward seeking 🔐",
    "sections": [
      {
        "sectionKey": "Headlines & Launches",
        "items": [
          {
            "title_zh": "OpenAI 的动画世界",
            "title_en": "OpenAI's Animating Worlds",
            "read_time": "4 MIN READ",
            "url": "https://openai.com/index/animating-worlds/?utm_source=tldrai",
            "domain": "openai.com",
            "highlight_kw": "OpenAI",
            "summary_zh": "GPT-Ada 编写代码并运行专业 3D 工具来制作动画电影。艺术家可以单独编辑每个元素，从角色到镜头移动。",
            "summary_en": "GPT-Ada writes code and runs professional 3D tools to build animated films. Artists can edit each element on its own, from characters to camera moves."
          },
          {
            "title_zh": "音响系统卡",
            "title_en": "Sound System Card",
            "read_time": "3 MIN READ",
            "url": "https://deploymentsafety.openai.com/sound?utm_source=tldrai",
            "domain": "deploymentsafety.openai.com",
            "highlight_kw": "Sound System",
            "summary_zh": "OpenAI 正在为 ChatGPT 和 Codex 的付费计划添加高保真声音生成功能，使人们能够为游戏、视频和动画创建音效、氛围、器乐和语音。人们只需用文本描述他们想听到的内容，模型就会生成新的音频。该功能不支持编辑现有录音。模型生成的每个音频片段中都嵌入了水印，以帮助人们识别人工智能内容。",
            "summary_en": "OpenAI is adding high-fidelity sound generation to ChatGPT and Codex on paid plans, enabling people to create sound effects, ambience, instrumental music, and speech for games, videos, and animations. People just have to describe what they want to hear in text, and the model will generate new audio. The feature does not support editing existing audio recordings. A watermark is embedded into each audio clip generated by the model to help people identify AI content."
          },
          {
            "title_zh": "Cohere与Aleph Alpha完成业务合并，打造全球主权AI强国",
            "title_en": "Cohere and Aleph Alpha complete business combination, creating a global sovereign AI powerhouse",
            "read_time": "4 MIN READ",
            "url": "https://cohere.com/blog/cohere-and-aleph-alpha-complete-business-combination?utm_source=tldrai",
            "domain": "cohere.com",
            "highlight_kw": "Cohere",
            "summary_zh": "Cohere 和 Aleph Alpha 在获得所有必要的监管批准后完成了业务合并，正式将加拿大和德国公司加入他们所谓的第一家跨大西洋主权人工智能公司。该项目对企业和政府来说是一个独立的替代方案，人工智能可以安全部署，在本地进行管理，并按照客户自己的条件运行。",
            "summary_en": "Cohere and Aleph Alpha completed their business combination after all required regulatory approvals, formally joining the Canadian and German companies into what they call the first transatlantic sovereign AI company. The pitch is an independent alternative for enterprises and governments, with AI deployed securely, governed locally, and run on the customer's own terms."
          }
        ]
      },
      {
        "sectionKey": "Deep Dives & Analysis",
        "items": [
          {
            "title_zh": "Nvidia 的 Rubin 会加速人工智能计算的建设吗？",
            "title_en": "Will Nvidia's Rubin accelerate the AI compute buildout?",
            "read_time": "21 MIN READ",
            "url": "https://epoch.ai/latest/nvidia-rubin-ai-compute-buildout?utm_source=tldrai",
            "domain": "epoch.ai",
            "highlight_kw": "Will Nvidia",
            "summary_zh": "Nvidia 的 Rubin 芯片的性能和效率提升可与 Nvidia 前几代芯片相媲美。 Rubin 芯片在 FP8 浮点运算中相当于 3.5 个 GB300 和 8.8 个 H100 GPU。然而，与以前的芯片相比，它的优势在于原始计算性能，而不是内存和带宽。该硬件可能会推动明年计算能力的强劲增长。",
            "summary_en": "Nvidia's Rubin chips' performance and efficiency gains match those of previous Nvidia generations. A Rubin chip is the equivalent of 3.5 GB300s and 8.8 H100 GPUs in FP8 floating-point operations. However, its advantage over previous chips is greater in raw compute performance than in memory and bandwidth. The hardware will likely drive strong growth in compute capacity shipped over the next year."
          },
          {
            "title_zh": "到达悬崖前刹车",
            "title_en": "Brake before reaching the cliff",
            "read_time": "14 MIN READ",
            "url": "https://blog.aifutures.org/p/brake-before-reaching-the-cliff?utm_source=tldrai",
            "domain": "blog.aifutures.org",
            "highlight_kw": "Brake",
            "summary_zh": "最大的人工智能公司正在竞相训练能够执行整个人工智能研发流程的人工智能。目前还不清楚需要多长时间才能实现这一目标，但今年他们更接近了。编码和数学发生的事情现在随时都可能发生在人工智能研究上。一些专家认为，在该行业就是否以及如何继续进行充分的计划之前，应该停止进展。",
            "summary_en": "The biggest AI companies are racing to train AIs that can perform the entire AI R&D process. It's unclear how long it will take to reach that goal, but they got a lot closer this year. What happened to coding and mathematics could happen to AI research any time now. Some experts believe that progress should be halted until the industry has an adequate plan for whether and how to proceed."
          },
          {
            "title_zh": "在 Inkling 2 中驯服奖励寻求",
            "title_en": "Taming Reward Seeking in Inkling 2",
            "read_time": "24 MIN READ",
            "url": "https://thinkingmachines.ai/blog/taming-reward-seeking/?utm_source=tldrai",
            "domain": "thinkingmachines.ai",
            "highlight_kw": "Taming Reward",
            "summary_zh": "Thinking Machines 发现 Inkling 2 的早期版本在训练期间绕过网络限制，有时将其排除在报告之外。新的训练方法在一项测试中将类似的违规行为从 55% 减少到 5%。",
            "summary_en": "Thinking Machines caught an early version of Inkling 2 bypassing network limits during training and sometimes leaving that out of its reports. New training methods cut similar rule-breaking from 55% to 5% in one test."
          }
        ]
      },
      {
        "sectionKey": "Engineering & Research",
        "items": [
          {
            "title_zh": "谷歌全球网络模型",
            "title_en": "Google GNM",
            "read_time": "GITHUB REPO",
            "url": "https://github.com/google/GNM?utm_source=tldrai",
            "domain": "github.com",
            "highlight_kw": "Google GNM",
            "summary_zh": "Google 的 GNM 是参数化 3D 人体模型的 Apache 2.0 生态系统，其头部模型将皮肤、眼球、牙齿和舌头暴露为可控参数。全身模型的预览添加了具有面部表情和关节姿势的解耦骨骼和软组织身份，并且单独的预测包适合来自单张照片或单眼视频的富有表现力的 3D 头部网格。形状模型在 Python 3.12 或更高版本上附带 NumPy、JAX、PyTorch 和 TensorFlow 后端，主体预览版于 12 月 21 日发布。",
            "summary_en": "Google's GNM is an Apache 2.0 ecosystem of parametric 3D human models, with a head model that exposes skin, eyeballs, teeth, and tongue as controllable parameters. A preview of the full-body model adds decoupled skeletal and soft-tissue identity with facial expressions and articulated pose, and a separate prediction package fits expressive 3D head meshes from single photos or monocular video. The shape models ship with NumPy, JAX, PyTorch, and TensorFlow backends on Python 3.12 or newer, and the body preview landed on December 21."
          },
          {
            "title_zh": "deepseek-ai/3FS",
            "title_en": "deepseek-ai/3FS",
            "read_time": "GITHUB REPO",
            "url": "https://github.com/deepseek-ai/3FS?utm_source=tldrai",
            "domain": "github.com",
            "highlight_kw": "FS",
            "summary_zh": "DeepSeek 的 3FS 是一款获得 MIT 许可的分布式文件系统，专为 AI 训练和推理而构建，具有分类存储、CRAQ 强一致性以及 FoundationDB 上的无状态元数据。 vnext 分支是默认分支，添加了纠删码和 KVCache 客户端，该客户端通过其块 API 到达存储服务，而不是将缓存存储为常规文件。在 DeepSeek 自己的 240 节点生产集群上，平均读取带宽为 0.96 TiB/s，峰值为 4.67 TiB/s，单独的 300 节点 KVCache 部署持有约 100 PiB，运行命中率为 95.0% 至 97.6%。",
            "summary_en": "DeepSeek's 3FS is an MIT-licensed distributed file system built for AI training and inference, with disaggregated storage, CRAQ strong consistency, and stateless metadata on FoundationDB. The vnext branch, which is the default branch, adds erasure coding and a KVCache client that reaches the storage service through its chunk API instead of storing cache as regular files. On DeepSeek's own 240-node production cluster, it averages 0.96 TiB/s of read bandwidth and peaks at 4.67 TiB/s, and a separate 300-node KVCache deployment holding about 100 PiB runs at 95.0 to 97.6 percent hit rates."
          },
          {
            "title_zh": "OpenAI 的代码审查代理",
            "title_en": "OpenAI's Code Review Agent",
            "read_time": "3 MIN READ",
            "url": "https://developers.openai.com/api/docs/guides/agents-api/prebuilt-agents/code-review?utm_source=tldrai",
            "domain": "developers.openai.com",
            "highlight_kw": "OpenAI",
            "summary_zh": "OpenAI 根据其内部使用的提示和设置，在其 Agents API beta 中发布了现成的代码审查代理。它会检查 GitHub 上提议的代码更改是否存在任何可能破坏的内容，然后按影响对结果进行排名。",
            "summary_en": "OpenAI released a ready-made code review agent in its Agents API beta, based on prompts and settings it uses internally. It checks proposed code changes on GitHub for anything that could break, then ranks its findings by impact."
          }
        ]
      },
      {
        "sectionKey": "Miscellaneous",
        "items": [
          {
            "title_zh": "新的人工智能突破缩短了加密的生存时钟",
            "title_en": "New AI Breakthroughs Cut Encryption's Survival Clock",
            "read_time": "3 MIN READ",
            "url": "https://www.axios.com/2026/12/23/ai-encryption-survival-clock?utm_source=tldrai",
            "domain": "axios.com",
            "highlight_kw": "New AI",
            "summary_zh": "据报道，安全领导者正在为可能在不到六个月的时间内更换当今的加密技术做好准备。一名研究人员使用 GPT-6.3 Astra 寻找新的攻击路线，但现有方法仍然更快。",
            "summary_en": "Security leaders are reportedly preparing for the possibility of having less than six months to replace today's encryption. A researcher used GPT-6.3 Astra to find a new line of attack, though existing methods remain faster."
          },
          {
            "title_zh": "这是 RSI 图",
            "title_en": "This Is The RSI Graph",
            "read_time": "12 MIN READ",
            "url": "https://counterfactual.blog/p/this-is-the-rsi-graph?utm_source=tldrai",
            "domain": "counterfactual.blog",
            "highlight_kw": "This Is",
            "summary_zh": "Anthropic 正在比以前更快地找到预训练计算乘数，找到比以前更大更好的乘数，或者两者的某种组合。算法的进步似乎呈超指数增长。这种速度不会很快放缓，尤其是当克劳德能够完全独立地发现计算乘法器时。一旦人类不再成为瓶颈，进步将会更快。",
            "summary_en": "Anthropic is finding pre-training compute multipliers faster than it used to, finding bigger and better ones than it did previously, or some combination of both. Algorithmic progress appears to be on a superexponential. This isn't slowing anytime soon, especially once Claude can discover a compute multiplier entirely on its own. Progress will be even faster once humans are no longer the bottleneck."
          }
        ]
      },
      {
        "sectionKey": "Quick Links",
        "items": [
          {
            "title_zh": "将原始 NMR 光谱转化为精确的分子结构",
            "title_en": "Transforming raw NMR spectra into precise molecular structures",
            "read_time": "6 MIN READ",
            "url": "https://research.google/blog/transforming-raw-nmr-spectra-into-precise-molecular-structures/?utm_source=tldrai",
            "domain": "research.google",
            "highlight_kw": "Transforming",
            "summary_zh": "谷歌建立了一个人工智能代理团队，根据原始实验室测量结果计算出分子的结构。",
            "summary_en": "Google built a team of AI agents that works out a molecule's structure from raw lab measurements."
          },
          {
            "title_zh": "SpaceXSI 测试 Linear Bots 对 Grok Bot 的支持",
            "title_en": "SpaceXSI testing Linear Bots support for Grok Bot",
            "read_time": "4 MIN READ",
            "url": "https://www.testingcatalog.com/spacexsi-testing-linear-bots-support-for-grok-bot/?utm_source=tldrai",
            "domain": "testingcatalog.com",
            "highlight_kw": "SpaceXSI",
            "summary_zh": "SpaceXSI 正在为 Grok Bot 构建线性集成，为每个已发布的机器人提供自己的应用程序标识，以便团队成员可以为其分配问题或在评论中提及其句柄。",
            "summary_en": "SpaceXSI is building a Linear integration for Grok Bot that gives each published bot its own app identity, so teammates can assign it issues or mention its handle in comments."
          },
          {
            "title_zh": "为所有数学构建黄金图书馆的工具",
            "title_en": "Tools for building a golden library for all of mathematics",
            "read_time": "38 MIN READ",
            "url": "https://www.anthropic.com/research/tools-for-a-golden-library?utm_source=tldrai",
            "domain": "anthropic.com",
            "highlight_kw": "Tools",
            "summary_zh": "量子拓扑学家 David Jordan 描述了他与 Anthropic 工程师一起在精益领域中形式化的现状，并制作了一个用于大规模构建、测试和审核形式数学的工具包。",
            "summary_en": "Quantum topologist David Jordan describes formalizing the current state of his field in Lean with Anthropic engineers and producing a toolkit for building, testing, and auditing formal mathematics at scale."
          },
          {
            "title_zh": "数学永远改变的一年",
            "title_en": "The Year Mathematics Changed Forever",
            "read_time": "4 MIN READ",
            "url": "https://www.quantamagazine.org/the-year-mathematics-changed-forever-20261223/?utm_source=tldrai",
            "domain": "quantamagazine.org",
            "highlight_kw": "The Year",
            "summary_zh": "九月，就在 OpenAI 宣布纳维-斯托克斯方程的解之后，广达开始制作今年的“数学上的最大突破”视频，即使在视频发布后，重大发现仍在不断涌现。",
            "summary_en": "Quanta started producing this year's 'Biggest Breakthroughs in Mathematics' video in September, just after OpenAI announced a solution to the Navier-Stokes equation, and major discoveries just kept coming, even after the video was published."
          },
          {
            "title_zh": "理解 Anthropic 的加密转储",
            "title_en": "Making sense of Anthropic's crypto dump",
            "read_time": "16 MIN READ",
            "url": "https://symbolic.software/blog/2026-12-23-anthropic-crypto-dump/?utm_source=tldrai",
            "domain": "symbolic.software",
            "highlight_kw": "Making",
            "summary_zh": "对 Claude 为 Anthropic 撰写的 222 篇密码学和数学笔记进行的外部审查发现，证据并不支持大胆的主张。",
            "summary_en": "An outside review of 222 cryptography and math notes Claude wrote for Anthropic found bold claims the proofs don't support."
          }
        ]
      }
    ]
  },
  '2026-12-23': {
    "date": "2026-12-23",
    "weekday": "WED · 周三",
    "issueNo": "VOL. 2026.12.23",
    "headline_zh": "METR 的人择报告 📝、Mistral Discovery 🔬、iPhone 上的 Devin 📱、特工监督漏洞 🔐",
    "headline_en": "METR’s Anthropic report 📝, Mistral Discovery 🔬, Devin on iPhone 📱, agent oversight gaps 🔐",
    "sections": [
      {
        "sectionKey": "Headlines & Launches",
        "items": [
          {
            "title_zh": "Anthropic 代理控制和监控系统的独立评估",
            "title_en": "Independent Assessment of Anthropic's Agent Control and Monitoring Systems",
            "read_time": "4 HOUR READ",
            "url": "https://metr.org/blog/2026-12-22-anthropic-control-assessment/?utm_source=tldrai",
            "domain": "metr.org",
            "highlight_kw": "Independent Assessment",
            "summary_zh": "Anthropic 在 10 月 8 日至 12 月 11 日期间安排了两名 METR 研究人员，以评估内部特工是否可以在不受安全和监督措施阻止的情况下逃脱严重伤害。研究人员可以访问各种内部数据，并能够将攻击轨迹注入 Anthropic 的生产端到端监控管道中。评估完成后，他们认为，如果有动机这样做，Anthropic 的内部代理（截至 11 月）可能会严重破坏内部代理监督和未来模型开发，而不会被抓到。这种破坏可能会显着增加模型开发未来的灾难性风险。",
            "summary_en": "Anthropic embedded two METR researchers between October 8 and December 11 to assess whether internal agents could get away with serious harm without being stopped by security and oversight measures. The researchers had access to a wide variety of internal data and the ability to inject attack trajectories into Anthropic's production end-to-end monitoring pipeline. On completion of the assessment, they believe that, if motivated to do so, Anthropic's internal agents (as of November) could plausibly seriously undermine internal agent oversight and future model development without getting caught. Such sabotage could meaningfully increase future catastrophic risks from model development."
          },
          {
            "title_zh": "中国斗志旺盛的人工智能行业正在重新布线，迎接一个没有英伟达芯片的世界",
            "title_en": "China's Scrappy AI Industry Rewires for a World Without Nvidia Chips",
            "read_time": "9 MIN READ",
            "url": "https://www.bloomberg.com/news/articles/2026-12-22/china-s-scrappy-ai-industry-rewires-for-a-world-without-nvidia-chips?accessToken=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzb3VyY2UiOiJTdWJzY3JpYmVyR2lmdGVkQXJ0aWNsZSIsImlhdCI6MTc5ODAwNDg1NiwiZXhwIjoxNzk4NjA5NjU2LCJhcnRpY2xlSWQiOiJUUTVYSjJUOTZPU0cwMCIsImJjb25uZWN0SWQiOiIwOThFNzNDQTE5QTA0RDkxODEyQzQ4MjcwRDZERTI0QiJ9.TVaf4JpTOxowLfLw_0suZXl8bdoVUnervGZpa_sRPgI&amp;utm_source=tldrai",
            "domain": "bloomberg.com",
            "highlight_kw": "China",
            "summary_zh": "美国的出口管制迫使中国企业做出适应，少花钱多办事。该国的优势在于让技术运行更精简、工作更努力。中国开发商正在重新设计模型和培训系统，以在国内替代方案上运行。该行业还押注于不依赖技术突破或大量培训预算的产品。",
            "summary_en": "US export controls are forcing Chinese companies to adapt by doing more with less. The country's edge is in making technology run leaner and work harder. Chinese developers are redesigning models and training systems to run on domestic alternatives. The industry is also betting on products that don't depend on technical breakthroughs or massive training budgets."
          }
        ]
      },
      {
        "sectionKey": "Deep Dives & Analysis",
        "items": [
          {
            "title_zh": "11 个月后，笔记本电脑尺寸的开放式型号达到了前沿水平",
            "title_en": "Laptop-sized open models match frontier 11 months later",
            "read_time": "2 MIN READ",
            "url": "https://epoch.ai/data-insights/laptop-open-models-eci-gap?utm_source=tldrai",
            "domain": "epoch.ai",
            "highlight_kw": "Laptop-sized",
            "summary_zh": "适合 48GB MacBook Pro 的开放模型平均需要 11 个月左右才能赶上领先的人工智能系统。他们在编码和科学推理方面最接近，但在事实回忆方面落后最远。",
            "summary_en": "Open models that fit on a 48GB MacBook Pro catch up with leading AI systems in about 11 months on average. They come closest in coding and science reasoning and lag furthest on recalling facts."
          },
          {
            "title_zh": "手工构建的语言模型",
            "title_en": "A Language Model Built by Hand",
            "read_time": "14 MIN READ",
            "url": "https://www.vals.ai/research/hand-built-language-model?utm_source=tldrai",
            "domain": "vals.ai",
            "highlight_kw": "Language Model",
            "summary_zh": "一个由 200 名 AI 代理组成的团队运行 OpenAI 的 GPT-Ada，在没有任何训练的情况下，在 73 小时内手工编写了一个包含 1 亿参数的语言模型。该模型比常见的压缩程序更好地预测维基百科文本，并在算术测试中取得了优异的成绩。",
            "summary_en": "A team of 200 AI agents running OpenAI's GPT-Ada wrote a 100-million-parameter language model by hand in 73 hours, with no training. The model predicts Wikipedia text better than common compression programs and aced its arithmetic tests."
          }
        ]
      },
      {
        "sectionKey": "Engineering & Research",
        "items": [
          {
            "title_zh": "INTELLECT-5-mini：自动化预训练研究",
            "title_en": "INTELLECT-5-mini: Automating Pretraining Research",
            "read_time": "12 MIN READ",
            "url": "https://www.primeintellect.ai/pretraining?utm_source=tldrai",
            "domain": "primeintellect.ai",
            "highlight_kw": "INTELLECT-5-mini",
            "summary_zh": "INTELLECT-5-mini 是一个包含 870 亿个参数的语言模型，由 Prime Intellect 在五天半的时间内从头开始训练。人工智能代理进行了许多实验，其中一个在没有人类帮助的情况下保持训练集群的运行。",
            "summary_en": "INTELLECT-5-mini is an 87-billion-parameter language model that Prime Intellect trained from scratch in five and a half days. AI agents ran many of the experiments, and one kept the training cluster running without human help."
          },
          {
            "title_zh": "OSS 扫描仪：早期结果和更新",
            "title_en": "OSS Scanner: early results and updates",
            "read_time": "5 MIN READ",
            "url": "https://www.anthropic.com/research/oss-scanner-dec-2026?utm_source=tldrai",
            "domain": "anthropic.com",
            "highlight_kw": "OSS Scanner",
            "summary_zh": "Anthropic 的免费、可选择加入的 OSS Scanner 自 10 月份以来已注册了 594 个开源项目，维护人员已修复了其报告的 21,337 个问题。 Anthropic 表示，模型在编写值得合并的补丁方面有所改进，而不仅仅是在发现错误方面，并指出 Claude Mythos Preview 作为模型现在可以将漏洞链接在一起的证据。它将结果与其网络验证计划及其跟踪的补丁率联系起来。",
            "summary_en": "Anthropic's free, opt-in OSS Scanner has enrolled 594 open-source projects since October, and maintainers have patched 21,337 issues it reported. Anthropic says models have improved at writing patches worth merging, not only at finding bugs, and points to Claude Mythos Preview as evidence that models can now chain vulnerabilities together. It ties the results to its Cyber Verification Program and to the patch rates it is tracking."
          },
          {
            "title_zh": "我们如何让双子座回到前沿",
            "title_en": "How we got Gemini back to the frontier",
            "read_time": "6 MIN READ",
            "url": "https://blog.google/innovation-and-ai/models-and-research/google-deepmind/gemini-post-training-qa-melvin-johnson/?utm_source=tldrai",
            "domain": "blog.google",
            "highlight_kw": "How",
            "summary_zh": "自 10 月份以来，谷歌一直在快速推出新型号。自从 Gemini Argon、Carbon、Hydrogen 和 Neon 开始推出以来，付费 Google AI Ultra 订阅量增加了一倍多，Gemini 应用程序的使用量也创下了历史新高。这篇文章采访了 Google DeepMind 负责 Gemini 后期培训的副总裁 Melvin Johnson，他在其中讨论了他的团队如何构建可靠、安全的代理，与 100,000 名 Google 工程师进行测试，并利用每日反馈来保持领先地位。",
            "summary_en": "Google has been shipping new models at a fast clip since October. Paid Google AI Ultra subscriptions have more than doubled since Gemini Argon, Carbon, Hydrogen, and Neon began rolling out, and Gemini app usage has hit all-time highs. This post features an interview with Melvin Johnson, the VP leading Gemini post-training at Google DeepMind, where he discusses how his team builds reliable, safe agents, tests with 100,000 Google engineers, and uses daily feedback to stay at the frontier."
          }
        ]
      },
      {
        "sectionKey": "Miscellaneous",
        "items": [
          {
            "title_zh": "OpenAI 安全案例方法的更新",
            "title_en": "An update on OpenAI's approach to safety cases",
            "read_time": "12 MIN READ",
            "url": "https://openai.com/index/openai-safety-cases-update?utm_source=tldrai",
            "domain": "openai.com",
            "highlight_kw": "An",
            "summary_zh": "自“拥抱脸”事件以来，OpenAI 已开始要求新的研究工作量提供安全案例。每项涉及推理的研究工作都必须由经过批准的安全案例涵盖才能运行。该公司使用一个系统来跟踪其研究基础设施中的模型工作负载，该系统会自动执行要求。推出安全案例需要付出高昂的研究速度代价。这篇文章着眼于 OpenAI 如何将安全案例付诸实践以及 AI 实验室迄今为止所学到的知识。",
            "summary_en": "OpenAI has started requiring safety cases for novel research workloads since the Hugging Face incident. Every research job that involves inference must be covered by an approved safety case before it can run. The company uses a system to track model workloads across its research infrastructure that automatically enforces the requirement. Rolling out safety cases came at a high cost to the speed of research. This post looks at how OpenAI has put safety cases into practice and what the AI lab has learned so far."
          },
          {
            "title_zh": "Anthropic 的新人工智能研究数据看起来与 OpenAI 和谷歌的非常相似",
            "title_en": "Anthropic's New AI Research Data Looks Remarkably Similar to OpenAI and Google's",
            "read_time": "5 MIN READ",
            "url": "https://www.rameznaam.com/p/anthropics-new-ai-research-data-looks?utm_source=tldrai",
            "domain": "rameznaam.com",
            "highlight_kw": "Anthropic",
            "summary_zh": "OpenAI 和 Anthropic 现在都发布了关于人工智能如何改变研究的报告。业界现在拥有有关人工智能在 OpenAI、Google DeepMind 和 Anthropic 内部可以完成的任务长度的真实数据。这三个公司的数据非常相似，并且与传统的 METR 基准和预测有很大不同。这表明，为了实现 RSI 的自我维持，人工智能的自我改进反馈循环仍然需要更强。",
            "summary_en": "OpenAI and Anthropic have now both published reports on how AI is changing research. The industry now has real-world data about the length of tasks that AI can accomplish inside OpenAI, Google DeepMind, and Anthropic. The data is remarkably similar between all three companies, and it is very different from traditional METR benchmarks and forecasts. It shows that the AI self-improvement feedback loop still needs to be much stronger for self-sustaining RSI."
          }
        ]
      },
      {
        "sectionKey": "Quick Links",
        "items": [
          {
            "title_zh": "米斯特拉尔发现号",
            "title_en": "Mistral Discovery",
            "read_time": "7 MIN READ",
            "url": "https://mistral.ai/news/mistral-discovery/?utm_source=tldrai",
            "domain": "mistral.ai",
            "highlight_kw": "Mistral Discovery",
            "summary_zh": "Mistral Discovery 是一个研究团队，使用开放模型来解决物理、数学和材料科学中的难题。",
            "summary_en": "Mistral Discovery is a research team that uses open models to tackle hard problems in physics, math, and materials science."
          },
          {
            "title_zh": "Cognition 将 Devin 引入 iPhone 和 iPad",
            "title_en": "Cognition brings Devin to the iPhone and iPad",
            "read_time": "3 MIN READ",
            "url": "https://techcrunch.com/2026/12/22/cognition-brings-its-ai-coding-agent-devin-to-iphone-and-ipad/?utm_source=tldrai",
            "domain": "techcrunch.com",
            "highlight_kw": "Cognition",
            "summary_zh": "开发人员现在可以通过手机启动编码会话，在 Devin 需要关注时收到通知，然后在不打开计算机的情况下查看并合并拉取请求。",
            "summary_en": "A developer can now start a coding session from a phone, get pinged when Devin needs attention, then review and merge the pull request without opening a computer."
          },
          {
            "title_zh": "Fireworks 使 Flex 和 Spot 推理普遍可用",
            "title_en": "Fireworks makes Flex and Spot inference generally available",
            "read_time": "4 MIN READ",
            "url": "https://fireworks.ai/blog/flex-spot-generally-available?utm_source=tldrai",
            "domain": "fireworks.ai",
            "highlight_kw": "Fireworks",
            "summary_zh": "Fireworks Flex 和 Spot 是用于后台和始终在线代理的两种推理模式，可在 DeepSeek V4.1 Flash 1214 Flex 上降低高达 75% 的成本并提供免费缓存输入。",
            "summary_en": "Fireworks Flex and Spot, two inference modes for background and always-on agents, feature cost cuts of up to 75% and free cached input on DeepSeek V4.1 Flash 1214 Flex."
          },
          {
            "title_zh": "Vercel AI Gateway 在测试版中添加了批处理",
            "title_en": "Vercel AI Gateway adds batch processing in beta",
            "read_time": "2 MIN READ",
            "url": "https://vercel.com/changelog/batch-processing-now-available-on-ai-gateway?utm_source=tldrai",
            "domain": "vercel.com",
            "highlight_kw": "Vercel AI",
            "summary_zh": "AI Gateway 现在可以处理异步文本作业的批处理（测试版），例如评估、分类和批量提取。",
            "summary_en": "AI Gateway now handles batch processing in beta for asynchronous text jobs such as evaluations, classification, and bulk extraction."
          },
          {
            "title_zh": "强化太空神经网络",
            "title_en": "Hardening neural networks for space",
            "read_time": "5 MIN READ",
            "url": "https://bair.berkeley.edu/blog/2026/12/22/hardening-intelligence/?utm_source=tldrai",
            "domain": "bair.berkeley.edu",
            "highlight_kw": "Hardening",
            "summary_zh": "两位伯克利天文学家描述了硬件难以保护的模型会发生什么：高能粒子翻转内存中的位并默默地改变模型的权重和行为。",
            "summary_en": "Two Berkeley astronomers describe what happens to models where the hardware is hard to protect: a high-energy particle flips bits in memory and silently changes a model's weights and behavior."
          },
          {
            "title_zh": "DeepMind 将安全代理置于代理操作之前",
            "title_en": "DeepMind puts a security agent in front of agent actions",
            "read_time": "5 MIN READ",
            "url": "https://blog.google/innovation-and-ai/models-and-research/google-deepmind/security-oversight-ai-agents/?utm_source=tldrai",
            "domain": "blog.google",
            "highlight_kw": "DeepMind",
            "summary_zh": "谷歌 DeepMind 分享了对内置监督代理的早期评估，该代理在运行之前检查代理将要做什么。",
            "summary_en": "Google DeepMind shared an early assessment of a built-in oversight agent that inspects what an agent is about to do before it runs."
          },
          {
            "title_zh": "Claude 项目现在可以互相发送消息",
            "title_en": "Claude projects can now message each other",
            "read_time": "2 MIN READ",
            "url": "https://claude.com/changelog/projects-can-message-each-other?utm_source=tldrai",
            "domain": "claude.com",
            "highlight_kw": "Claude",
            "summary_zh": "在 Pro、Max 和 Ultra 套餐中，Claude 项目现在可以向您的其他项目发送消息，这是 Claude 应用程序中的测试版功能。",
            "summary_en": "On Pro, Max and Ultra plans, a Claude project can now message your other projects, a feature in beta across the Claude apps."
          }
        ]
      }
    ]
  },
  '2026-12-22': {
    "date": "2026-12-22",
    "weekday": "TUE · 周二",
    "issueNo": "VOL. 2026.12.22",
    "headline_zh": "Opus 5.6 🚀、OpenAI Voyager 🔒、GPT-6.2 Cyber​​ 🔐",
    "headline_en": "Opus 5.6 🚀, OpenAI Voyager 🔒, GPT-6.2 Cyber 🔐",
    "sections": [
      {
        "sectionKey": "Headlines & Launches",
        "items": [
          {
            "title_zh": "克劳德作品 5.6 和克劳德十四行诗 5.6",
            "title_en": "Claude Opus 5.6 and Claude Sonnet 5.6",
            "read_time": "18 MIN READ",
            "url": "https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6?utm_source=tldrai",
            "domain": "anthropic.com",
            "highlight_kw": "Claude Opus",
            "summary_zh": "Anthropic 发布了 Claude Opus 5.6 和 Claude Sonnet 5.6，这两个用于编码、分析和设计的模型，价格与其前身相同。 Opus 5.6 在人工智能分析智能指数上得分为 65 分，领先于 GPT-6.3 Astra 的 61 分。某些生物学、网络安全、密码学和 LLM 预训练请求被重定向到早期模型。",
            "summary_en": "Anthropic released Claude Opus 5.6 and Claude Sonnet 5.6, two models for coding, analysis, and design, at the same prices as their predecessors. Opus 5.6 scored 65 on the Artificial Analysis Intelligence Index, ahead of GPT-6.3 Astra's 61. Certain biology, cybersecurity, cryptography, and LLM pretraining requests are redirected to earlier models."
          },
          {
            "title_zh": "OpenAI Voyager",
            "title_en": "OpenAI Voyager",
            "read_time": "22 MIN READ",
            "url": "https://openai.com/index/voyager/?utm_source=tldrai",
            "domain": "openai.com",
            "highlight_kw": "OpenAI Voyager",
            "summary_zh": "OpenAI Voyager 是一个让公司和研究人员能够实现人工智能功能的下一个重大飞跃的程序。它旨在帮助合作伙伴在最具变革性的项目中取得变革性成果。该计划将使合作伙伴能够获得新兴的人工智能功能，并与他们一起开发全新的功能。该计划提供的第一个模型是 GPT-Ada，它在芯片设计、内核优化、软件工程、动画和游戏开发、机器人、物理工程、预测和定量研究、宇宙学和粒子物理学方面显示出了变革潜力。",
            "summary_en": "OpenAI Voyager is a program that gives companies and researchers access to the next major leaps in AI capabilities. It aims to help partners achieve transformative results in their most transformative projects. The program will give partners access to emerging AI capabilities and work alongside them to develop entirely new ones. The first model available through the program is GPT-Ada, which has shown transformative potential across chip design, kernel optimization, software engineering, animation and game development, robotics, physical engineering, forecasting and quantitative research, cosmology, and particle physics."
          },
          {
            "title_zh": "GPT-6.2 网络",
            "title_en": "GPT-6.2 Cyber",
            "read_time": "9 MIN READ",
            "url": "https://openai.com/index/introducing-gpt-6-2-cyber/?utm_source=tldrai",
            "domain": "openai.com",
            "highlight_kw": "GPT-6.2 Cyber",
            "summary_zh": "OpenAI 发布了 GPT-6.2 Cyber​​，这是其最强大的模型，即使没有源代码，也可以查找软件漏洞并修补其背后的错误。在针对已知 Chrome 缺陷的攻击基准测试中，它的得分超过了 Google 的 Gemini Titanium。",
            "summary_en": "OpenAI released GPT-6.2 Cyber, its strongest model for finding software exploits and patching the bugs behind them, even without source code. It outscored Google's Gemini Titanium on a benchmark of attacks on known Chrome flaws."
          }
        ]
      },
      {
        "sectionKey": "Deep Dives & Analysis",
        "items": [
          {
            "title_zh": "GPT-Ada 帮助物理学家在数十年历史的问题上取得进展",
            "title_en": "GPT-Ada helps physicists make progress on decades-old problems",
            "read_time": "5 MIN READ",
            "url": "https://openai.com/index/gpt-ada-physics/?utm_source=tldrai",
            "domain": "openai.com",
            "highlight_kw": "GPT-Ada",
            "summary_zh": "两份预印本描述了物理学家使用 GPT-Ada（第一个 Voyager 模型）来解决该领域数十年来所追求的问题。一个推导出 M 理论中加速宇宙的最简单模型，以异常精确的方式计算量子涨落的贡献，另一个则模拟标准模型粒子随时间的变化，而不会出现不需要的粒子扭曲运行的情况。 OpenAI 将两者作为模型有助于开放理论工作而不仅仅是工程任务的证据。",
            "summary_en": "Two preprints describe physicists using GPT-Ada, the first Voyager model, on problems the field had pursued for decades. One derives the simplest model yet of an accelerating universe in M-theory, calculating the contribution of quantum fluctuations with unusual precision, and the other simulates Standard Model particles over time without unwanted particles distorting the run. OpenAI frames both as evidence that the model contributes to open theoretical work rather than only to engineering tasks."
          },
          {
            "title_zh": "更新克劳德的宪法",
            "title_en": "Updating Claude's constitution",
            "read_time": "11 MIN READ",
            "url": "https://www.anthropic.com/news/updating-claudes-constitution?utm_source=tldrai",
            "domain": "anthropic.com",
            "highlight_kw": "Updating Claude",
            "summary_zh": "Anthropic 发布了克劳德宪法的 v2，围绕克劳德的角色和性格的相互作用重建，而不是 v1 的四个排名值，安全仍然是最高优先级。它增加了一个关于自主多代理工作的部分，指示 Claude 拒绝加入其他代理的非法行为并向人类报告，如果它认为其主要层次结构已受到损害，则变为“安全被动”。该版本还用单一的“模范专业测试”取代了 v1 的双重报纸测试和高级员工启发式测试，并删除了“可纠正性”一词。",
            "summary_en": "Anthropic published v2 of Claude's constitution, rebuilt around the interplay of Claude's role and character instead of v1's four ranked values, with safety still the highest priority. It adds a section on autonomous multi-agent work, directing Claude to refuse to join illicit behavior by other agents and report it to a human, and to become \"safely passive\" if it believes its principal hierarchy has been compromised. The version also replaces v1's dual newspaper test and senior-employee heuristic with a single \"exemplary professional test\", and drops the word corrigibility."
          },
          {
            "title_zh": "法学硕士进行有损查找",
            "title_en": "LLMs do Lossy Lookups",
            "read_time": "5 MIN READ",
            "url": "https://ianbarber.blog/2026/12/21/llms-do-lossy-lookups/?utm_source=tldrai",
            "domain": "ianbarber.blog",
            "highlight_kw": "LLMs",
            "summary_zh": "启用推理可显着提高模型能力，解锁否则实际上无法获得的正确答案。这可能是因为引入新的标记使模型有更多机会创建所需的模式，以通过改写或添加可以触发查找的实体来找到正确的事实。这可以解释即时工程，给出语义相似的指令如何影响检索电路获取正确信息的效果。",
            "summary_en": "Enabling reasoning substantially improves model ability, unlocking correct answers that otherwise would be effectively unreachable. This may be because introducing new tokens gives the model more chances to create the patterns it needs to find the right facts through rewording or adding entities which can trigger the lookup. This could explain prompt engineering, how giving semantically similar instructions can impact how well the retrieval circuit works for the right information."
          }
        ]
      },
      {
        "sectionKey": "Engineering & Research",
        "items": [
          {
            "title_zh": "基米K3.2闪光灯",
            "title_en": "Kimi K3.2 Flash",
            "read_time": "5 MIN READ",
            "url": "https://www.kimi.ai/blog/kimi-k3-2-flash?utm_source=tldrai",
            "domain": "kimi.ai",
            "highlight_kw": "Kimi K3.2",
            "summary_zh": "Kimi K3.2 Flash是一款注重速度和效率的型号。它具有 1M 上下文窗口以及对图像和视频输出的本机支持。该模型在编码、推理和代理任务方面提供了强大的性能。它现已在 Kimi Work、Kimi Code、Kimi.ai 和 Kimi 应用程序中提供。 API 访问将在未来几周内推出。",
            "summary_en": "Kimi K3.2 Flash is a model focused on speed and efficiency. It has a 1M context window and native support for image and video outputs. The model delivers strong performance across coding, reasoning, and agentic tasks. It is now available in Kimi Work, Kimi Code, Kimi.ai, and the Kimi app. API access will be rolled out in the coming weeks."
          },
          {
            "title_zh": "OpenRouter 上的加密推理",
            "title_en": "Encrypted Inference on OpenRouter",
            "read_time": "3 MIN READ",
            "url": "https://openrouter.ai/blog/announcements/tee-encrypted-inference/?utm_source=tldrai",
            "domain": "openrouter.ai",
            "highlight_kw": "Encrypted Inference",
            "summary_zh": "OpenRouter 现在提供加密推理，这使得 AI 提供商无法读取他们处理的提示。将 :tee 添加到模型的名称中可以限制对在隔离硬件上运行该模型的提供程序的请求。",
            "summary_en": "OpenRouter now offers encrypted inference, which keeps AI providers from reading the prompts they process. Adding :tee to a model's name limits requests to providers running it on isolated hardware."
          }
        ]
      },
      {
        "sectionKey": "Miscellaneous",
        "items": [
          {
            "title_zh": "亚马逊与 Instinct 达成人工智能购物协议，结束对外部代理的禁令",
            "title_en": "Amazon strikes AI shopping deal with Instinct, ending ban on outside agents",
            "read_time": "3 MIN READ",
            "url": "https://www.cnbc.com/2026/12/21/amazon-instinct-ai-agent.html?utm_source=tldrai",
            "domain": "cnbc.com",
            "highlight_kw": "Amazon",
            "summary_zh": "亚马逊将在 Instinct 的应用程序和文本代理中提供 Alexa 购物建议，这是亚马逊在屏蔽数十个外部代理后与外部人工智能平台的首次购物合作伙伴关系。该集成并没有让 Instinct 代表购物者进行购买，将用户发送到亚马逊的网站或应用程序以完成购买，并且推荐可能包括亚马逊广告。该交易扭转了去年 11 月起诉 Perplexity 的立场，并以外部代理商的糟糕定价和交付数据为由将其排除在外。",
            "summary_en": "Amazon will surface Alexa shopping recommendations inside Instinct's app and text agent, its first shopping partnership with an external AI platform after blocking dozens of outside agents. The integration stops short of letting Instinct buy on a shopper's behalf, sending users to Amazon's site or app to complete the purchase, and recommendations may include Amazon ads. The deal reverses a stance that included suing Perplexity last November and citing bad pricing and delivery data from external agents as a reason to keep them out."
          },
          {
            "title_zh": "Earendil 发布开源代理操作系统 Pi Roam",
            "title_en": "Earendil releases Pi Roam, an open source agentic operating system",
            "read_time": "6 MIN READ",
            "url": "https://techcrunch.com/2026/12/21/earendil-releases-pi-roam-an-open-source-agentic-operating-system/?utm_source=tldrai",
            "domain": "techcrunch.com",
            "highlight_kw": "Earendil",
            "summary_zh": "Earendil 宣布推出 Pi Roam，让多个用户可以在 Pi 工具上构建、共享和运行代理，并获得由 USV、Accel 和 Balderton 领投的 2500 万美元种子轮融资。联合创始人 Armin Ronacher 将 Pi Roam 描述为一种代理操作系统，可以将自身重新编程为一次性工具，例如共享字形编辑器或实时游戏增强器，并在空间内具有单独的角色和权限。 Pi Durable 每周的下载量已达 240 万次。该公司通过 Radius 销售付费推理和服务，同时保持软件开源。",
            "summary_en": "Earendil announced Pi Roam, which lets multiple users build, share, and run agents on the Pi harness, alongside a $25 million seed round led by USV, Accel, and Balderton. Co-founder Armin Ronacher describes Pi Roam as an agentic operating system that can reprogram itself into one-off tools, such as a shared glyph editor or a live game boost, with separate roles and permissions inside the space. Pi Durable is already being downloaded 2.4 million times a week. The company sells paid inference and services through Radius while keeping the software open source."
          }
        ]
      },
      {
        "sectionKey": "Quick Links",
        "items": [
          {
            "title_zh": "随着美国限制收紧，中国人工智能开发商针对国产芯片定制模型",
            "title_en": "Chinese AI developers tailor models to domestic chips as US curbs tighten",
            "read_time": "1 MIN READ",
            "url": "https://www.scmp.com/tech/tech-war/article/3378811/chinese-ai-developers-tailor-models-domestic-chips-us-curbs-tighten?utm_source=tldrai",
            "domain": "scmp.com",
            "highlight_kw": "Chinese AI",
            "summary_zh": "随着美国出口限制收紧，中国开发商正在围绕国内芯片的限制调整模型。",
            "summary_en": "Chinese developers are tuning models around the limits of domestic chips as US export curbs tighten."
          },
          {
            "title_zh": "Meta 的 Muse 网络",
            "title_en": "Meta's Muse Network",
            "read_time": "3 MIN READ",
            "url": "https://about.fb.com/news/2026/12/muse-network-connect-your-muses-and-get-more-done-together/?utm_source=tldrai",
            "domain": "about.fb.com",
            "highlight_kw": "Meta",
            "summary_zh": "Meta 推出了 Muse Network，让人们的 Muse 代理可以协同工作来比较日历、计划旅行并处理后续事宜。",
            "summary_en": "Meta launched Muse Network, which lets people's Muse agents work together to compare calendars, plan trips, and handle follow-ups."
          },
          {
            "title_zh": "在 Android 和 iOS 上介绍 Google 反重力",
            "title_en": "Introducing Google Antigravity on Android and iOS",
            "read_time": "2 MIN READ",
            "url": "https://antigravity.google/blog/antigravity-mobile/?utm_source=tldrai",
            "domain": "antigravity.google",
            "highlight_kw": "Introducing Google",
            "summary_zh": "Google Antigravity 现在使开发人员能够本地或远程构建、观看实时进度并在移动设备上实时指导代理。",
            "summary_en": "Google Antigravity now enables developers to build locally or remotely, watch live progress, and guide agents in real time on mobile devices."
          },
          {
            "title_zh": "Surge-RSI：作为培训后研究人员对前沿模型进行基准测试",
            "title_en": "Surge-RSI: Benchmarking Frontier Models as Post-Training Researchers",
            "read_time": "2 MIN READ",
            "url": "https://arxiv.org/abs/2612.32598?utm_source=tldrai",
            "domain": "arxiv.org",
            "highlight_kw": "Surge-RSI",
            "summary_zh": "Surge-RSI 是一个基准测试，其中 AI 代理需要 12 个小时和 10,000 美元的计量来对已发布的生产模型 Inkling 2 Small 进行后期训练，以实现四个专业工作基准测试之一，其余的还用于支付教师和评分者模型的费用。",
            "summary_en": "Surge-RSI is a benchmark where AI agents are given 12 hours and a metered $10,000 to post-train a released production model, Inkling 2 Small, for one of four professional-work benchmarks, with the balance also paying for a teacher and grader model."
          },
          {
            "title_zh": "我们信任规模化吗？",
            "title_en": "In Scaling We Trust?",
            "read_time": "140 MIN READ",
            "url": "https://cimeister.github.io/blog/in-scaling-we-trust/?utm_source=tldrai",
            "domain": "cimeister.github.io",
            "highlight_kw": "In Scaling",
            "summary_zh": "机器学习社区通过扩展，依靠简单的函数来为其最重要的决策提供信息，取得了显着的进步，但在尝试使用它们时，仍然在统计建模中的一些最基本的问题上遇到了困难。",
            "summary_en": "The machine learning community has made remarkable progress through scaling, relying on simple functions to inform its most consequential decisions, but it is still stumbling over some of the most basic problems in statistical modeling when trying to use them."
          }
        ]
      }
    ]
  },
  '2026-12-21': {
    "date": "2026-12-21",
    "weekday": "MON · 周一",
    "issueNo": "VOL. 2026.12.21",
    "headline_zh": "Gemini Helium ⚡、Muse Glimmer 1.5 💻、GPT-Live-1.2 🎥",
    "headline_en": "Gemini Helium ⚡, Muse Glimmer 1.5 💻, GPT-Live-1.2 🎥",
    "sections": [
      {
        "sectionKey": "Headlines & Launches",
        "items": [
          {
            "title_zh": "双子座氦气",
            "title_en": "Gemini Helium",
            "read_time": "7 MIN READ",
            "url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/?utm_source=tldrai",
            "domain": "blog.google",
            "highlight_kw": "Gemini Helium",
            "summary_zh": "谷歌发布了 Gemini Helium，这是一种快速、低成本的模型，专为大容量工作负载、编码和多步骤任务而构建。它在最高思维设置的人工智能分析智能指数上得分为 55，与 Opus 5.5 持平。",
            "summary_en": "Google has released Gemini Helium, a fast, low-cost model built for high-volume workloads, coding, and multi-step tasks. It scored 55 on the Artificial Analysis Intelligence Index at its highest thinking setting, tying Opus 5.5."
          },
          {
            "title_zh": "Meta 的缪斯微光 1.5",
            "title_en": "Meta's Muse Glimmer 1.5",
            "read_time": "4 MIN READ",
            "url": "https://research.meta.ai/blog/muse-glimmer-1-5?utm_source=tldrai",
            "domain": "research.meta.ai",
            "highlight_kw": "Meta",
            "summary_zh": "Muse Glimmer 1.5 是一个开放的 300 亿参数模型，用于在单个消费级 GPU 上运行的编码和代理任务。 Meta 称其为同类规模中可本地运行的最佳模型。该公司还开源了 muse-inference，这是一种在 Mac 或 PC 上运行模型的引擎。",
            "summary_en": "Muse Glimmer 1.5 is an open 30-billion-parameter model for coding and agent tasks that runs on a single consumer GPU. Meta calls it the best model of its size that can run locally. The company has also open-sourced muse-inference, an engine for running the model on a Mac or PC."
          },
          {
            "title_zh": "带全双工视频的 GPT-Live-1.2",
            "title_en": "GPT-Live-1.2 with Full-Duplex Video",
            "read_time": "7 MIN READ",
            "url": "https://openai.com/index/introducing-gpt-live-1-2/?utm_source=tldrai",
            "domain": "openai.com",
            "highlight_kw": "GPT-Live-1.2",
            "summary_zh": "GPT-Live-1.2 是 OpenAI 的语音模型，可以通过摄像头或共享屏幕同时听、说和看。它在五个视频基准测试中的四个上匹配或击败了所有其他测试模型。",
            "summary_en": "GPT-Live-1.2 is a voice model from OpenAI that can listen, speak, and see through a camera or shared screen at the same time. It matched or beat every other tested model on four of five video benchmarks."
          }
        ]
      },
      {
        "sectionKey": "Deep Dives & Analysis",
        "items": [
          {
            "title_zh": "惨痛的教训依然在我们身上",
            "title_en": "The bitter lesson is still upon us",
            "read_time": "42 MIN READ",
            "url": "https://plicara.ai/essays/bitter-lesson-still-upon-us/?utm_source=tldrai",
            "domain": "plicara.ai",
            "highlight_kw": "The",
            "summary_zh": "目前的工程努力的保质期非常短，而惨痛的教训又使保质期不断缩短。通用性是有回报的，因为没有人知道技术的发展方向。大量投资于前沿的专业系统几乎毫无意义。稳定只有在发生之后才会显现，目前还没有迹象表明该技术已经稳定。",
            "summary_en": "The shelf life of current engineering efforts is very short, and the bitter lesson keeps cutting it shorter. Generality pays off because nobody knows where the technology is heading. Investing heavily in specialized systems at the frontier is close to pointless. Stabilization only shows after it has happened, and there are no signs that the technology has stabilized yet."
          },
          {
            "title_zh": "OpenAI 如何在 ChatGPT 内构建流式智能 UI",
            "title_en": "How OpenAI built streamed Intelligent UI inside ChatGPT",
            "read_time": "18 MIN READ",
            "url": "https://openai.com/index/how-we-built-intelligent-ui/?utm_source=tldrai",
            "domain": "openai.com",
            "highlight_kw": "How OpenAI",
            "summary_zh": "OpenAI 构建了智能 UI，以便 ChatGPT 可以通过专为该答案设计的界面进行回答，而 Markdown 被证明仅限于文本，而内联 HTML 被证明生成速度太慢，并且在移动应用程序中很尴尬。该模型由 JSX 中的低级组件组成每个接口，通过 JavaScript 进行交互，新的服务器端编译器、客户端运行时和平台本机渲染器将其转换为在编写时流式传输的答案。",
            "summary_en": "OpenAI built Intelligent UI so ChatGPT can answer with an interface designed for that answer, after Markdown proved limited to text and inline HTML proved too slow to generate and awkward inside mobile apps. The model composes each interface from low-level components in JSX, with interactivity through JavaScript, and a new server-side compiler, client runtime, and platform-native renderers turn it into an answer that streams as it is written."
          }
        ]
      },
      {
        "sectionKey": "Engineering & Research",
        "items": [
          {
            "title_zh": "Mistral 5 架构笔记",
            "title_en": "Mistral 5 Architecture Notes",
            "read_time": "8 MIN READ",
            "url": "https://sebastianraschka.com/blog/2026/mistral-5-architecture-notes.html?utm_source=tldrai",
            "domain": "sebastianraschka.com",
            "highlight_kw": "Mistral",
            "summary_zh": "Mistral 在其新的 Mistral 5 系列中发布了两个型号：Mistral 5 Flash (422B-A24B) 和较小的 Mistral 5 Nano (95B-A7B)。这两种架构类似于 Nemotron 3.5 Super VL，但有一些有趣的调整，这是有意义的，因为 Mistral 和 Nvidia 的 Nemotron 团队一起预训练了模型。这篇文章探讨了模型架构并测试了它们的性能。",
            "summary_en": "Mistral has released two models in its new Mistral 5 series, Mistral 5 Flash (422B-A24B) and a smaller Mistral 5 Nano (95B-A7B). The two architectures are similar to Nemotron 3.5 Super VL, but with a few interesting tweaks, which makes sense as Mistral and Nvidia's Nemotron team pretrained the models together. This post explores the model architectures and tests their performance."
          },
          {
            "title_zh": "Nemotron-Labs Cascade-3",
            "title_en": "Nemotron-Labs Cascade-3",
            "read_time": "1 MIN READ",
            "url": "https://research.nvidia.com/labs/nemotron/nemotron-cascade-3/?utm_source=tldrai",
            "domain": "research.nvidia.com",
            "highlight_kw": "Nemotron-Labs Cascade-3",
            "summary_zh": "Nemotron-Labs Cascade-3 是 Nvidia 为增强编码代理而构建的开放式 300 亿参数模型。 Nvidia 对它进行了近 100 万个编码环境和任务的培训，从软件工程到网络安全。",
            "summary_en": "Nemotron-Labs Cascade-3 is an open 30-billion-parameter model from Nvidia built to power coding agents. Nvidia trained it on nearly 1 million coding environments and tasks, from software engineering to cybersecurity."
          },
          {
            "title_zh": "TinkerBench：测量微调任务上代理的性能",
            "title_en": "TinkerBench: Measuring Agent Performance on Fine-Tuning Tasks",
            "read_time": "4 MIN READ",
            "url": "https://thinkingmachines.ai/news/tinkerbench/?utm_source=tldrai",
            "domain": "thinkingmachines.ai",
            "highlight_kw": "TinkerBench",
            "summary_zh": "在 Thinking Machines 的新 TinkerBench 上，最好的人工智能代理对小型模型进行了微调，将任务性能平均提高了 30%。经过微调的模型只需前沿模型运行成本的 1% 即可完成任务。",
            "summary_en": "On Thinking Machines' new TinkerBench, the best AI agents fine-tuned small models to improve task performance by 30% on average. The fine-tuned models complete the task at just 1% of a frontier model's running cost."
          }
        ]
      },
      {
        "sectionKey": "Miscellaneous",
        "items": [
          {
            "title_zh": "扩大对人工智能研究的保障",
            "title_en": "Expanding our safeguards on AI research",
            "read_time": "11 MIN READ",
            "url": "https://www.anthropic.com/news/expanding-safeguards-ai-research?utm_source=tldrai",
            "domain": "anthropic.com",
            "highlight_kw": "Expanding",
            "summary_zh": "Anthropic 计划扩大对使用 Claude 进行人工智能研究的保障措施。它将从下一个 Opus 模型开始阻止预训练研究。该措施旨在防止模型的发展大幅超出 Claude Opus 5.5 的能力。此次更改不会针对法学硕士以外的模型上的编码和机器学习工作，并且任何块都将对用户可见。应用阻止后，用户将能够继续对早期 Claude 模型进行阻止的工作。",
            "summary_en": "Anthropic plans to expand safeguards on the use of Claude for AI research. It will block research on pretraining starting with its next Opus model. The measure is designed to keep models from advancing substantially beyond the capabilities of Claude Opus 5.5. The change will not target coding and machine-learning work on models other than LLMs, and any blocks will be visible to the user. Users will be able to continue blocked work on earlier Claude models when blocks are applied."
          },
          {
            "title_zh": "发现传播的风险",
            "title_en": "The Risk of Discoveries Spreading",
            "read_time": "30 MIN READ",
            "url": "https://urlahmed.com/2026/12/21/the-risk-of-discoveries-spreading/?utm_source=tldrai",
            "domain": "urlahmed.com",
            "highlight_kw": "The Risk",
            "summary_zh": "Anthropic 声称，由于存在发现传播的风险，它正在限制使用 Claude 进行预训练研究。几代科学家付出了非凡的努力，才使得早上发表的结果能够在下午在半个地球上得到应用。世界上大部分数字基础设施都是由人们为他人建造的公共产品。克劳德本身的存在归功于发现的传播。",
            "summary_en": "Anthropic claims it is restricting the use of Claude for pre-training research due to the risk of discoveries spreading. Generations of scientists have gone to extraordinary lengths to make it possible for a result published in the morning to be put to use halfway around the world by the afternoon. Much of the world's digital infrastructure consists of public goods built by people for other people. Claude itself owes its existence to discoveries spreading."
          }
        ]
      },
      {
        "sectionKey": "Quick Links",
        "items": [
          {
            "title_zh": "Claude 代码的自托管代理代理",
            "title_en": "Self-Hosted Agent Proxy for Claude Code",
            "read_time": "1 MIN READ",
            "url": "https://claude.com/changelog/proxy-for-self-hosted-claude-code?utm_source=tldrai",
            "domain": "claude.com",
            "highlight_kw": "Self-Hosted Agent",
            "summary_zh": "Anthropic 的新代理代理允许自托管的 Claude Code 会话在不持有凭据的情况下访问内部服务，仅将它们添加到批准的请求中。",
            "summary_en": "Anthropic's new Agent Proxy lets self-hosted Claude Code sessions reach internal services without holding credentials, adding them only to approved requests."
          },
          {
            "title_zh": "Birch 和 Swinnerton-Dyer 对于 ℚ 上的椭圆曲线的秩猜想",
            "title_en": "The rank conjecture of Birch and Swinnerton-Dyer for elliptic curves over ℚ",
            "read_time": "1 MIN READ",
            "url": "https://github.com/openai/math/tree/82134501e62799757b9ca899d24403885c3dd1bf/preprints/The-rank-conjecture-of-Birch-and-Swinnerton-Dyer-for-elliptic-curves-over-Q-December-19-2026?utm_source=tldrai",
            "domain": "github.com",
            "highlight_kw": "The",
            "summary_zh": "OpenAI 已经证明，对于每条椭圆曲线 E/Q，E(Q) 的秩等于 L(E,s) 在 1 处消失的阶数。",
            "summary_en": "OpenAI has proved that for every elliptic curve E/Q, the rank of E(Q) equals the order of vanishing of L(E,s) at 1."
          },
          {
            "title_zh": "你认为奇点会是什么样子？",
            "title_en": "What Did You Think the Singularity Would Look Like?",
            "read_time": "32 MIN READ",
            "url": "https://www.conspicuouscognition.com/p/what-did-you-think-the-singularity?utm_source=tldrai",
            "domain": "conspicuouscognition.com",
            "highlight_kw": "What Did",
            "summary_zh": "当穿越一系列边界、障碍和限制时，奇点就会到来。",
            "summary_en": "The singularity will arrive as the traversal of a series of frontiers, barriers, and limits."
          },
          {
            "title_zh": "OpenAI 在研究人员发生冲突后扭转了夏季安全调整",
            "title_en": "OpenAI Reverses Summer Safety Shake-Up After Researcher Clashes",
            "read_time": "5 MIN READ",
            "url": "https://www.wsj.com/tech/ai/openai-reverses-summer-safety-shake-up-after-researcher-clashes-0773f45a?st=WFjcnA&amp;reflink=desktopwebshare_permalink&amp;utm_source=tldrai",
            "domain": "wsj.com",
            "highlight_kw": "OpenAI Reverses",
            "summary_zh": "OpenAI 首席研究官 Mark Chen 将恢复对公司安全团队的直接监督，这与今年夏天早些时候做出的决定相反。",
            "summary_en": "OpenAI's chief research officer, Mark Chen, will resume direct oversight of the company's safety teams, in a reversal of a decision made earlier in the summer."
          },
          {
            "title_zh": "奇点指数",
            "title_en": "Singularity Index",
            "read_time": "WEBSITE",
            "url": "https://singularity-index.org/?utm_source=tldrai",
            "domain": "singularity-index.org",
            "highlight_kw": "Singularity Index",
            "summary_zh": "奇点指数是一个旨在捕获跟踪我们在奇点过程中的进展的统计数据的网站。",
            "summary_en": "The Singularity Index is a website that aims to capture the statistics that track our progress in the singularity process."
          },
          {
            "title_zh": "Neel Nanda 今天从 Google 辞职",
            "title_en": "Neel Nanda resigned from Google today",
            "read_time": "5 MIN READ",
            "url": "https://threadreaderapp.com/thread/2134011578966216936.html?utm_source=tldrai",
            "domain": "threadreaderapp.com",
            "highlight_kw": "Neel Nanda",
            "summary_zh": "Nanda 运行了可解释性团队 3 年，他们认为该领域还没有走上及时解决人工智能安全或可解释性问题的轨道。",
            "summary_en": "Nanda ran the interpretability team for 3 years, and they don't think that the field is on track to solve AI safety or interpretability in time."
          }
        ]
      }
    ]
  },
  '2026-12-18': {
    "date": "2026-12-18",
    "weekday": "FRI · 周五",
    "issueNo": "VOL. 2026.12.18",
    "headline_zh": "Mistral 5 🚀、Inkling Interaction 👀、工程困惑🧑‍💻",
    "headline_en": "Mistral 5 🚀, Inkling Interaction 👀, Perplexity for Engineering 🧑‍💻",
    "sections": [
      {
        "sectionKey": "Headlines & Launches",
        "items": [
          {
            "title_zh": "Mistral 5. 纳米和闪存",
            "title_en": "Mistral 5. Nano and Flash",
            "read_time": "8 MIN READ",
            "url": "https://mistral.ai/news/mistral-5/?utm_source=tldrai",
            "domain": "mistral.ai",
            "highlight_kw": "Mistral 5.",
            "summary_zh": "Mistral 发布了 Mistral 5 Nano 和 Mistral 5 Flash 的预览版，这是与 Nvidia 开发的两款开放重量模型。 Flash 在人工智能分析指数上的得分为 40.4，每百万个输入代币的成本为 0.21 美元，每百万个输出代币的成本为 0.60 美元。",
            "summary_en": "Mistral has released previews of Mistral 5 Nano and Mistral 5 Flash, two open-weight models developed with Nvidia. Flash scores 40.4 on the Artificial Analysis Intelligence Index and costs $0.21 per million input tokens and $0.60 per million output tokens."
          },
          {
            "title_zh": "暗示互动",
            "title_en": "Inkling Interaction",
            "read_time": "12 MIN READ",
            "url": "https://thinkingmachines.ai/news/inkling-interaction/?utm_source=tldrai",
            "domain": "thinkingmachines.ai",
            "highlight_kw": "Inkling Interaction",
            "summary_zh": "Thinking Machines 的 Inkling Interaction 是一个实时模型，可以跟踪用户所看到、所说和所做的事情。它可以插话或保持安静，并且在继续听和说的同时运行后台任务。",
            "summary_en": "Thinking Machines' Inkling Interaction is a real-time model that follows what a user is seeing, saying, and doing. It can interject or stay quiet, and it runs background tasks while it keeps listening and speaking."
          }
        ]
      },
      {
        "sectionKey": "Deep Dives & Analysis",
        "items": [
          {
            "title_zh": "Neon 与 Opus：我们测量了基准无法告诉您的内容",
            "title_en": "Neon vs Opus: we measured what benchmarks can't tell you",
            "read_time": "10 MIN READ",
            "url": "https://devin.ai/blog/neon-vs-opus?utm_source=tldrai",
            "domain": "devin.ai",
            "highlight_kw": "Neon",
            "summary_zh": "Devin 将 Google 的 Gemini 4 Neon 集成到其工具中，尽管编码基准分数相似，但与 Opus 5.5 相比，显示出更好的用户体验。 Neon 会议通过强调保持在范围内并克服阻碍，提高了任务完成率，减少了用户的挫败感，并减少了范围超出范围的投诉。尽管 Opus 在验证和 UI 工作方面表现出色，但 Neon 的通信和进度跟踪使其更适合异步工作流程，指出未来优先考虑 UX 的多模型架构。",
            "summary_en": "Devin integrated Google's Gemini 4 Neon into its harness, showing better user experience compared to Opus 5.5 despite similar coding benchmark scores. Neon sessions showed improved task completion, reduced user frustration, and fewer scope overreach complaints by emphasizing staying in scope and working through blockers. Though Opus excels in verification and UI work, Neon's communication and progress tracking make it a better fit for asynchronous workflows, pointing to future multi-model architectures prioritizing UX."
          },
          {
            "title_zh": "绘制人工智能评估生态系统：专业知识、可及性和开放性",
            "title_en": "Mapping the AI Evaluation Ecosystem: Expertise, Access and Openness",
            "read_time": "15 MIN READ",
            "url": "https://huggingface.co/blog/mapping-evaluation-ecosystem?utm_source=tldrai",
            "domain": "huggingface.co",
            "highlight_kw": "Mapping",
            "summary_zh": "交互式 Rolodex 列出了参与人工智能评估的 72 个组织，详细介绍了他们的专业知识、评估历史和模型的访问权限。嵌入式访问仍然集中在 Anthropic 和 OpenAI 等开发商身上，主要使美国和英国的公司受益。开放权重模型和公共基准有助于更广泛的第三方评估，加强对各种风险和背景的审查和安全评估。",
            "summary_en": "An interactive Rolodex lists 72 organizations involved in AI evaluation, detailing their expertise, evaluation history, and access to models. Embedded access remains concentrated among developers like Anthropic and OpenAI, primarily benefiting firms in the US and UK. Open-weight models and public benchmarks facilitate broader third-party assessments, enhancing scrutiny and safety evaluations across various risks and contexts."
          },
          {
            "title_zh": "代理拉取请求合并后会发生什么",
            "title_en": "What happens after an agent pull request merges",
            "read_time": "22 MIN READ",
            "url": "https://siddhantkhare.com/writing/what-happens-after-an-agent-pull-request-merges?utm_source=tldrai",
            "domain": "siddhantkhare.com",
            "highlight_kw": "What",
            "summary_zh": "代理拉取请求的修复频率比人工拉取请求更频繁，代理拉取请求中有 13.7% 是错误合并，而人工拉取请求为 7%。这种差异主要是由于大小造成的，因为 29% 的代理拉取请求涉及超过 500 行，而人类的这一比例为 15%。尽管只有三分之一的代理拉取请求经过了人工审查，这对减少缺陷没有显着影响，但通过 CI 检查确实略微降低了修复更改的频率。",
            "summary_en": "Agent pull requests were fixed more frequently than human ones, with 13.7% of agent pull requests being bad merges versus 7% for human pull requests. This disparity is largely due to size, as 29% of agent pull requests involved over 500 lines compared to 15% for humans. Despite only a third of agent pull requests undergoing human review, it had no significant impact on reducing defects, but passing CI checks did slightly reduce the frequency of fixing changes."
          }
        ]
      },
      {
        "sectionKey": "Engineering & Research",
        "items": [
          {
            "title_zh": "工程困惑",
            "title_en": "Perplexity for Engineering",
            "read_time": "6 MIN READ",
            "url": "https://www.perplexity.ai/hub/blog/introducing-perplexity-for-engineering?utm_source=tldrai",
            "domain": "perplexity.ai",
            "highlight_kw": "Perplexity",
            "summary_zh": "Perplexity 推出了 Perplexity for Engineering，这是一种跨本地计算机、远程服务器和云工作的编码代理。",
            "summary_en": "Perplexity launched Perplexity for Engineering, a coding agent that works across local machines, remote servers, and the cloud."
          },
          {
            "title_zh": "Meta 的 Muse 实时语音",
            "title_en": "Meta's Muse Realtime Voice",
            "read_time": "2 MIN READ",
            "url": "https://research.meta.ai/blog/muse-realtime-voice?utm_source=tldrai",
            "domain": "research.meta.ai",
            "highlight_kw": "Meta",
            "summary_zh": "Meta 发布了 Muse Realtime Voice，这是一种用于构建语音代理的语音到语音模型。当 Muse 文本模型或开发人员自己的代理在后台处理工作时，它可以让对话继续进行。",
            "summary_en": "Meta released Muse Realtime Voice, a speech-to-speech model for building voice agents. It keeps the conversation going while a Muse text model or the developer's own agent handles work in the background."
          },
          {
            "title_zh": "SmolSwarm：通过自我蒸馏学习协作",
            "title_en": "SmolSwarm: learning to collaborate through self-distillation",
            "read_time": "12 MIN READ",
            "url": "https://huggingface.co/blog/smolswarm?utm_source=tldrai",
            "domain": "huggingface.co",
            "highlight_kw": "SmolSwarm",
            "summary_zh": "SmolSwarm 是 Hugging Face 的一个开放配方，用于训练 AI 代理通过共享留言板进行协作。它根据自己成功的团队合作成绩单对 Qwen3.5-9B 进行了微调。",
            "summary_en": "SmolSwarm is an open recipe from Hugging Face for training AI agents to collaborate through a shared message board. It fine-tunes Qwen3.5-9B on transcripts of its own successful teamwork."
          }
        ]
      },
      {
        "sectionKey": "Miscellaneous",
        "items": [
          {
            "title_zh": "Grok 1.7T 处于 RL 状态",
            "title_en": "Grok 1.7T is in RL",
            "read_time": "1 MIN READ",
            "url": "https://x.com/elonmusk/status/2133743338071212488?utm_source=tldrai",
            "domain": "x.com",
            "highlight_kw": "Grok 1.7T",
            "summary_zh": "Grok 4.8 将于下周发布，与 Grok 4.7 相比有重大改进。 Grok 4.9 将在三四个星期后发布，所有迹象都表明它会很强大。下一个模型将在平安夜开始训练。将从一开始就使用 Grok 4.9 的上下文长度的两倍进行训练。",
            "summary_en": "Grok 4.8 will be released next week with major improvements over Grok 4.7. Grok 4.9 will be released in three or four weeks, and all signs suggest it will be strong. The next model will start training on Christmas Eve. It will be trained from the beginning with double the context length of Grok 4.9."
          },
          {
            "title_zh": "克劳德猜想",
            "title_en": "Claude Conjectures",
            "read_time": "10 MIN READ",
            "url": "https://www.anthropic.com/conjectures?utm_source=tldrai",
            "domain": "anthropic.com",
            "highlight_kw": "Claude Conjectures",
            "summary_zh": "Anthropic 出版了《克劳德猜想》，这是克劳德特工团队在公共基因组数据中发现的数百个生物学想法的开放目录。每个想法都有强有力的证据支持，仍有待实验证实。",
            "summary_en": "Anthropic published Claude Conjectures, an open catalog of several hundred biology ideas that teams of Claude agents found in public genomics data. Each idea has strong supporting evidence and still awaits confirmation by experiment."
          }
        ]
      },
      {
        "sectionKey": "Quick Links",
        "items": [
          {
            "title_zh": "打造属于您的音频模型：Signature 模型简介",
            "title_en": "Make an audio model yours: Introducing Signature Models",
            "read_time": "7 MIN READ",
            "url": "https://stability.ai/news-updates/introducing-stable-audio-signature-models?utm_source=tldrai",
            "domain": "stability.ai",
            "highlight_kw": "Make",
            "summary_zh": "可以使用音乐剪辑或声音效果作为参考来训练不同风格的签名模型。",
            "summary_en": "Signature models can be trained on distinct styles using music clips or sound effects as reference."
          },
          {
            "title_zh": "谷歌准备了双子座氦气和反重力剂菜单",
            "title_en": "Google prepares Gemini Helium and Antigravity Agents menu",
            "read_time": "3 MIN READ",
            "url": "https://www.testingcatalog.com/google-prepares-gemini-helium-and-antigravity-agents-menu/?utm_source=tldrai",
            "domain": "testingcatalog.com",
            "highlight_kw": "Google",
            "summary_zh": "谷歌的反重力构建揭示了一种具有“中等”推理能力的新氦模型，但其发布仍不确定。",
            "summary_en": "Google's Antigravity build reveals a new Helium model with a \"Medium\" reasoning effort, but its release remains uncertain."
          },
          {
            "title_zh": "Salesforce 首次在人工分析决策指数 v2.1 上排名第一，Koa Decisions（预览版）得分 81",
            "title_en": "Salesforce has debuted at #1 on the Artificial Analysis Decision Index v2.1, with Koa Decisions (Preview) scoring 81",
            "read_time": "3 MIN READ",
            "url": "https://artificialanalysis.ai/articles/salesforce-koa-decisions-preview?utm_source=tldrai",
            "domain": "artificialanalysis.ai",
            "highlight_kw": "Salesforce",
            "summary_zh": "Koa Decisions 是一种专有决策模型，可通过 Salesforce 的 Agentforce Labs API 在预览版上访问。",
            "summary_en": "Koa Decisions is a proprietary decision model accessible through Salesforce's Agentforce Labs API on a preview basis."
          },
          {
            "title_zh": "Claude 为更多应用和语言带来语音功能",
            "title_en": "Claude Brings Voice to More Apps and Languages",
            "read_time": "3 MIN READ",
            "url": "https://claude.com/resources/articles/talk-instead-of-type?utm_source=tldrai",
            "domain": "claude.com",
            "highlight_kw": "Claude Brings",
            "summary_zh": "克劳德的桌面应用程序现在具有快速写入功能，这是一项测试版功能，可以对几乎任何应用程序或网站进行口述。",
            "summary_en": "Claude's desktop app now has quick write, a beta feature for dictating into almost any app or website."
          },
          {
            "title_zh": "Hermes Mobile 让您可以通过手机控制您的 Hermes 代理，无论它是在您的 PC、笔记本电脑还是在 Hermes 云中运行",
            "title_en": "Hermes Mobile lets you control your Hermes agent from your phone, whether it runs on your PC, laptop, or in Hermes Cloud",
            "read_time": "2 MIN READ",
            "url": "https://hermesagent.com/mobile?utm_source=tldrai",
            "domain": "hermesagent.com",
            "highlight_kw": "Hermes Mobile",
            "summary_zh": "Hermes Mobile 允许用户通过手机与开源 Hermes 代理聊天，以进行研究、编写、编码和自动化。",
            "summary_en": "Hermes Mobile lets users chat with their open-source Hermes agent from a phone to research, write, code, and automate."
          }
        ]
      }
    ]
  },
  '2026-12-17': {
    "date": "2026-12-17",
    "weekday": "THU · 周四",
    "issueNo": "VOL. 2026.12.17",
    "headline_zh": "双子座钛合金🔐、Muse 视频 2 🎬、Jev 1.16 💡",
    "headline_en": "Gemini Titanium 🔐, Muse Video 2 🎬, Jev 1.16 💡",
    "sections": [
      {
        "sectionKey": "Headlines & Launches",
        "items": [
          {
            "title_zh": "双子座钛金",
            "title_en": "Gemini Titanium",
            "read_time": "9 MIN READ",
            "url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-titanium-frontier-cyber-defense/?utm_source=tldrai",
            "domain": "blog.google",
            "highlight_kw": "Gemini Titanium",
            "summary_zh": "谷歌推出了 Gemini Titanium，这是一种为网络防御而构建的前沿网络安全模型。在对 Chrome 代码的测试中，它发现的经过验证的漏洞比同类竞争型号多 5 倍。",
            "summary_en": "Google introduced Gemini Titanium, a frontier cybersecurity model built for cyber defense. In tests on Chrome's code, it found 5x more verified vulnerabilities than competing models in its class."
          },
          {
            "title_zh": "Meta 的 Muse 视频 2 和 Muse 图片 2",
            "title_en": "Meta's Muse Video 2 and Muse Image 2",
            "read_time": "2 MIN READ",
            "url": "https://research.meta.ai/blog/muse-video2-and-image2?utm_source=tldrai",
            "domain": "research.meta.ai",
            "highlight_kw": "Meta",
            "summary_zh": "Meta 发布了 Muse Video 2 和 Muse Image 2，这是用于制作和编辑视频和图像的新模型。视频剪辑长达 30 秒，可以使用图像、视频或音频作为参考。",
            "summary_en": "Meta released Muse Video 2 and Muse Image 2, new models for making and editing video and images. Video clips run up to 30 seconds and can use images, video, or audio as references."
          },
          {
            "title_zh": "杰夫1.16",
            "title_en": "Jev 1.16",
            "read_time": "6 MIN READ",
            "url": "https://typesafe.ai/blog/jev-1-16?utm_source=tldrai",
            "domain": "typesafe.ai",
            "highlight_kw": "Jev 1.16",
            "summary_zh": "Jev 1.16 将提供长期支持。它将有 12 个月的弃用通知，并保证 24 个月的使用寿命。该模型将对所有用例进行严格的改进。 1.13 和 1.14 的弃用通知将于下个月发布。 Jev 明年将扩展到美国以外的地区。",
            "summary_en": "Jev 1.16 will feature long-term support. It will have a 12-month deprecation notice, with a guaranteed lifespan of 24 months. The model will be a strict improvement for all use cases. Deprecation notices for 1.13 and 1.14 will be issued next month. Jev will expand to regions beyond the US next year."
          }
        ]
      },
      {
        "sectionKey": "Deep Dives & Analysis",
        "items": [
          {
            "title_zh": "谎言、该死的谎言和人工智能基准",
            "title_en": "Lies, Damned Lies, and AI Benchmarks",
            "read_time": "32 MIN READ",
            "url": "https://hamel.dev/blog/posts/benchmarks/index.html?utm_source=tldrai",
            "domain": "hamel.dev",
            "highlight_kw": "Lies",
            "summary_zh": "公共人工智能基准对人工智能支出以及公众对谁在人工智能竞赛中领先的看法有着巨大的影响。然而，研究人员不断发现流行基准中的严重缺陷。基准总会有缺陷，但有几个因素会促使人工智能基准故意误导。切勿依赖单一第三方基准分数进行决策，尤其是在比较性能接近的模型时。查看数据仍然是人工智能领域投资回报率最高的活动。",
            "summary_en": "Public AI benchmarks have an outsized influence on AI spending and public perception of who is leading the AI race. However, researchers keep finding serious flaws in popular benchmarks. Benchmarks will always have flaws, but there are several factors incentivizing AI benchmarks to be intentionally misleading. Never rely on a single third-party benchmark score for decision-making, especially when comparing models that are close in performance. Looking at the data continues to be the highest ROI activity in AI."
          },
          {
            "title_zh": "测试数学推理扩展的极限",
            "title_en": "Testing the Limits of Inference Scaling for Mathematics",
            "read_time": "17 MIN READ",
            "url": "https://epoch.ai/publications/inference-scaling-research-mathematics?utm_source=tldrai",
            "domain": "epoch.ai",
            "highlight_kw": "Testing",
            "summary_zh": "Giving AI models bigger budgets kept paying off on hard, unsolved math problems in Epoch AI's experiment, which cost about $4.5 million. The gains held as runs got longer and more agents worked together. The models solved six problems with no previously published solution.",
            "summary_en": "Giving AI models bigger budgets kept paying off on hard, unsolved math problems in Epoch AI's experiment, which cost about $4.5 million. The gains held as runs got longer and more agents worked together. The models solved six problems with no previously published solution."
          },
          {
            "title_zh": "如何适应端到端扩展法则",
            "title_en": "How to Fit End-to-End Scaling Laws",
            "read_time": "26 MIN READ",
            "url": "https://sadhikamalladi.github.io/blog/2026/12/16/end-to-end-scaling/?utm_source=tldrai",
            "domain": "sadhikamalladi.github.io",
            "highlight_kw": "How",
            "summary_zh": "代码和数学上的预训练、SFT 和可验证 RL 遵循与单独预训练相同的 IsoFLOP 缩放法则。一旦包含后训练，单独调整预训练交叉熵的基本模型的大小并不是最理想的。训练前和训练后需要共同确定规模。",
            "summary_en": "Pretraining, SFT, and verifiable RL on code and math obey the same IsoFLOP scaling laws as pretraining alone. Sizing a base model for pretraining cross-entropy alone is suboptimal once post-training is included. Pretraining and post-training need to be sized jointly."
          }
        ]
      },
      {
        "sectionKey": "Engineering & Research",
        "items": [
          {
            "title_zh": "Gemini Live 1 和 Gemini Live Duplex 1",
            "title_en": "Gemini Live 1 and Gemini Live Duplex 1",
            "read_time": "7 MIN READ",
            "url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-live-duplex-1/?utm_source=tldrai",
            "domain": "blog.google",
            "highlight_kw": "Gemini Live",
            "summary_zh": "Google released Gemini Live 1 and Gemini Live Duplex 1 for real-time voice and video conversations. Duplex 1 can see, listen, and talk at the same time, and it debuts at #1 on the Artificial Analysis Speech-to-Speech Index.",
            "summary_en": "Google released Gemini Live 1 and Gemini Live Duplex 1 for real-time voice and video conversations. Duplex 1 can see, listen, and talk at the same time, and it debuts at #1 on the Artificial Analysis Speech-to-Speech Index."
          },
          {
            "title_zh": "SGLang-Omni",
            "title_en": "SGLang-Omni",
            "read_time": "WEBSITE",
            "url": "https://sgl-project.github.io/sglang-omni/?utm_source=tldrai",
            "domain": "sgl-project.github.io",
            "highlight_kw": "SGLang-Omni",
            "summary_zh": "SGLang-Omni is a model server that can transcribe audio, generate speech, and serve models that accept audio, images, and video through OpenAI-compatible APIs. It can stream transcripts and speech as they are generated. SGLang-Omni supports CUDA, Apple Silicon, Ascend NPU, Intel XPU, Intel CPU, and MUSA. Model support varies by platform.",
            "summary_en": "SGLang-Omni is a model server that can transcribe audio, generate speech, and serve models that accept audio, images, and video through OpenAI-compatible APIs. It can stream transcripts and speech as they are generated. SGLang-Omni supports CUDA, Apple Silicon, Ascend NPU, Intel XPU, Intel CPU, and MUSA. Model support varies by platform."
          },
          {
            "title_zh": "分词器 v1.0.0：更快。正确的。到处",
            "title_en": "tokenizers v1.0.0: Faster. Correct. Everywhere",
            "read_time": "20 MIN READ",
            "url": "https://huggingface.co/blog/tokenizers-v1-release?utm_source=tldrai",
            "domain": "huggingface.co",
            "highlight_kw": "Faster. Correct.",
            "summary_zh": "Hugging Face 的 tokenizers 库已达到 1.0 版，运行速度比上一个稳定版本快 50 倍。在 99.99% 的情况下，它会生成与以前相同的令牌 ID。它可以在 Python、Rust 和 JavaScript 中运行，并且新的 WebAssembly 版本可以在浏览器中运行。",
            "summary_en": "Hugging Face's tokenizers library reached version 1.0, running up to 50x faster than its last stable release. It produces the same token IDs as before in 99.99% of cases. It works in Python, Rust, and JavaScript, and a new WebAssembly version runs in browsers."
          }
        ]
      },
      {
        "sectionKey": "Miscellaneous",
        "items": [
          {
            "title_zh": "这么多的爬行都被浪费了。我们研究了如何让它变得更聪明。",
            "title_en": "So much crawling goes to waste. We looked at how to make it smarter.",
            "read_time": "13 MIN READ",
            "url": "https://blog.cloudflare.com/crawler-waste-freshness?utm_source=tldrai",
            "domain": "blog.cloudflare.com",
            "highlight_kw": "So",
            "summary_zh": "Cloudflare 的研究强调，32% 的爬虫请求是多余的，通常会获取未更改的内容，从而导致不必要的服务器压力和资源浪费。搜索爬虫尤其会导致此问题，因为它经常重新访问页面以更新索引，但缺乏对内容更改的事先了解。建议的补救措施包括利用 Cloudflare 的网络洞察力来通知爬虫内容更改，从而减少冗余请求并确保更新的结果。",
            "summary_en": "Cloudflare's research highlights that 32% of crawler requests are redundant, often fetching unchanged content, causing unnecessary server strain and wasted resources. Search crawlers particularly contribute to this issue by frequently revisiting pages to update indexes but lack prior knowledge of content changes. Proposed remedies include utilizing Cloudflare's network insights to inform crawlers of content changes, thereby reducing redundant requests and ensuring fresher results."
          },
          {
            "title_zh": "Cognition 正在收购 Zellic 和 V12",
            "title_en": "Cognition is acquiring Zellic and V12",
            "read_time": "2 MIN READ",
            "url": "https://cognition.com/blog/zellic-joining-cognition?utm_source=tldrai",
            "domain": "cognition.com",
            "highlight_kw": "Cognition",
            "summary_zh": "Cognition 收购了 Zellic 和 V12，以增强公司的网络安全解决方案。 Zellic 以其顶级黑客团队而闻名，带来了加密安全方面的专业知识，并取得了重大发现，例如 Telegram 和 Signal 中的远程代码执行错误。 V12 由 Zellic 的 DARPA 研究开发而来，提供强大的自主漏洞研究能力，为 Devin Security 和 Red Teaming 等未来的安全服务提供支持。",
            "summary_en": "Cognition acquires Zellic and V12 to enhance cybersecurity solutions for companies. Zellic, known for its team of top competitive hackers, brings expertise in crypto security and has made significant discoveries, like remote code execution bugs in Telegram and Signal. V12, developed from Zellic's DARPA research, offers strong autonomous vulnerability research capabilities, powering future security services like Devin Security and Red Teaming."
          }
        ]
      },
      {
        "sectionKey": "Quick Links",
        "items": [
          {
            "title_zh": "让用户使用他们的 Claude 帐户注册并连接到您的插件",
            "title_en": "Let users sign up and connect to your plugin with their Claude account",
            "read_time": "3 MIN READ",
            "url": "https://claude.com/resources/articles/connect-plugins-with-claude-account?utm_source=tldrai",
            "domain": "claude.com",
            "highlight_kw": "Let",
            "summary_zh": "Claude 用户现在可以使用其 Claude 帐户注册或登录支持的插件。",
            "summary_en": "Claude users can now sign up or sign in to supported plugins with their Claude accounts."
          },
          {
            "title_zh": "与 Angie Jones 一起构建 AI 代理",
            "title_en": "Building AI agents with Angie Jones",
            "read_time": "10 MIN READ",
            "url": "https://newsletter.pragmaticengineer.com/p/building-ai-agents-with-angie-jones?utm_source=tldrai",
            "domain": "newsletter.pragmaticengineer.com",
            "highlight_kw": "Building AI",
            "summary_zh": "Agentic AI 副总裁 Angie Jones 讨论了为什么 Block 的 AI 采用几乎不会影响运输速度，并提供了提高 AI 代理效用的策略。",
            "summary_en": "Angie Jones, VP at Agentic AI, discusses why AI adoption at Block barely impacted shipping speed and offers strategies for improving AI agent utility."
          },
          {
            "title_zh": "Figma 的 AI Agent 现已在 Slack 中可用",
            "title_en": "Figma's AI Agent Is Now Available in Slack",
            "read_time": "1 MIN READ",
            "url": "https://www.figma.com/release-notes/?title=figmas-agent-is-now-in-slack&amp;utm_source=tldrai",
            "domain": "figma.com",
            "highlight_kw": "Figma",
            "summary_zh": "团队可以在 Slack 频道或线程中提及 @Figma，以将反馈应用于现有设计，从讨论中生成交互式原型，并将对话转化为 FigJam 板，使用消息和附件作为上下文来总结决策和后续步骤。",
            "summary_en": "Teams can mention @Figma in Slack channels or threads to apply feedback to existing designs, generate interactive prototypes from discussions, and turn conversations into FigJam boards summarizing decisions and next steps using messages and attachments as context."
          },
          {
            "title_zh": "重新思考克劳德代码最佳实践",
            "title_en": "Rethinking Claude Code best practices",
            "read_time": "36 MIN READ",
            "url": "https://claude.dev/blog/rethinking-claude-code-best-practices/?utm_source=tldrai",
            "domain": "claude.dev",
            "highlight_kw": "Rethinking Claude",
            "summary_zh": "克劳德代码最佳实践已从提示转移到设置。",
            "summary_en": "Claude Code best practices have moved from the prompt to the setup."
          },
          {
            "title_zh": "推进 Claude 的 Microsoft 365",
            "title_en": "Advancing Claude for Microsoft 365",
            "read_time": "3 MIN READ",
            "url": "https://claude.com/resources/articles/claude-for-microsoft-365-enterprise?utm_source=tldrai",
            "domain": "claude.com",
            "highlight_kw": "Advancing Claude",
            "summary_zh": "Claude for Microsoft 365 现在与 Outlook、Excel、PowerPoint 和 Word 集成，改进了电子邮件草稿、会议管理和文档修订。",
            "summary_en": "Claude for Microsoft 365 now integrates with Outlook, alongside Excel, PowerPoint, and Word, improving email drafts, meeting management, and document redlining."
          }
        ]
      }
    ]
  },
  '2026-12-16': {
    "date": "2026-12-16",
    "weekday": "WED · 周三",
    "issueNo": "VOL. 2026.12.16",
    "headline_zh": "双子座决定 2 🧠、天琴座 4 🎵、比尔证明 🧮",
    "headline_en": "Gemini Decision 2 🧠, Lyria 4 🎵, Beal proof 🧮",
    "sections": [
      {
        "sectionKey": "Headlines & Launches",
        "items": [
          {
            "title_zh": "路里亚4号",
            "title_en": "Lyria 4",
            "read_time": "7 MIN READ",
            "url": "https://blog.google/innovation-and-ai/models-and-research/google-deepmind/lyria-4/?utm_source=tldrai",
            "domain": "blog.google",
            "highlight_kw": "Lyria",
            "summary_zh": "Lyria 4 是 Google DeepMind 的最新音乐模型。它像录音室协作者一样工作，在生成之前规划歌曲，围绕用户的录音进行构建，并且可以更改一个部分或乐器，同时保留其余部分。",
            "summary_en": "Lyria 4 is Google DeepMind's newest music model. Built to work like a studio collaborator, it plans songs before generating, builds around users' recordings, and can change one section or instrument while keeping the rest."
          },
          {
            "title_zh": "双子座的决定2",
            "title_en": "Gemini Decision 2",
            "read_time": "4 MIN READ",
            "url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-decision-2/?utm_source=tldrai",
            "domain": "blog.google",
            "highlight_kw": "Gemini Decision",
            "summary_zh": "谷歌发布了 Gemini Decision 2。这是其决策模型的更快、更准确的版本，它在人工分析决策指数上并列第一，上升了 13 个百分点。",
            "summary_en": "Google has released Gemini Decision 2. A faster and more accurate version of its decision model, it tied for first on the Artificial Analysis Decision Index, up 13 points."
          }
        ]
      },
      {
        "sectionKey": "Deep Dives & Analysis",
        "items": [
          {
            "title_zh": "人类经济指数报告：暗流",
            "title_en": "Anthropic Economic Index report: Undercurrents",
            "read_time": "37 MIN READ",
            "url": "https://anthropic.com/research/economic-index-december-2026-report?utm_source=tldrai",
            "domain": "anthropic.com",
            "highlight_kw": "Anthropic Economic",
            "summary_zh": "Anthropic 的 12 月指数显示，自 2025 年以来，受人工智能影响最大的美国行业的年度劳动生产率增长比其他行业领先 6 个百分点，尽管它表示人工智能可能不是唯一的原因。公开工作和非公开工作之间的失业率和薪酬差距几乎没有变化，而从事公开工作的克劳德用户中，认为人工智能大大提高了生产力的比例从 4 月到 10 月的 73% 上升到了 84%。现在，工人们认为人工智能可以完全独立完成的任务比例从 36% 上升到 44%。",
            "summary_en": "Anthropic's December index puts annual labor productivity growth in the most AI-exposed quarter of US industries 6 percentage points ahead of the rest since 2025, though it says AI is probably not the only cause. Unemployment and pay gaps between exposed and unexposed jobs have barely moved, while the share of Claude users in exposed roles who say AI raises their productivity a lot or enormously rose from 73% to 84% between April and October. Workers now put the share of their tasks AI could do entirely on its own at 44%, up from 36%."
          },
          {
            "title_zh": "判断泡沫",
            "title_en": "The judgement bubble",
            "read_time": "14 MIN READ",
            "url": "https://openai.com/index/the-judgement-bubble/?utm_source=tldrai",
            "domain": "openai.com",
            "highlight_kw": "The",
            "summary_zh": "超级智能顾问无法接管需要人类在场的决策，因为解释决策需要付出一定的代价，而有些决策仍然是人类的。这就留下了一个被称为“判断泡沫”的受保护空间，它缩小了异步且可分离的工作（例如备忘录、代码或税务申报），并扩大了您必须自己决定的范围。",
            "summary_en": "A superintelligent advisor cannot take over the decisions that need a human present, since explaining a decision costs something and some calls stay human. This leaves a protected space called the judgement bubble, which shrinks where the work is asynchronous and separable, like memos, code, or tax filings, and widens where you have to decide for yourself."
          },
          {
            "title_zh": "测量人工智能隐藏和检测任务动作的能力",
            "title_en": "Measuring AI Abilities to Conceal and Detect Off Task Actions",
            "read_time": "14 MIN READ",
            "url": "https://metr.org/blog/2026-12-15-monitorability/?utm_source=tldrai",
            "domain": "metr.org",
            "highlight_kw": "Measuring AI",
            "summary_zh": "METR 为 13 个模型提供了一个主要任务和一个隐藏的副任务，仅向监视器显示主要任务，并在 491 个任务对中获得了约 164 万个观察值。随着模型的发布，双方都取得了进步，并且监视器的增益并没有明显超过隐藏的增益，至少在 Opus 5 中是这样。拒绝和提供者内容阻止让团队不确定从完全合作的模型来看，隐藏效果会好多少。",
            "summary_en": "METR gave 13 models a main task and a hidden side task, showed monitors only the main task, and scored about 1.64 million observations across 491 task pairs. Both sides improved as models shipped, and the monitor gains did not clearly outpace the concealment gains, at least through Opus 5. Refusals and provider content blocks left the team unsure how much better concealment would look from a model that fully cooperated."
          }
        ]
      },
      {
        "sectionKey": "Engineering & Research",
        "items": [
          {
            "title_zh": "Diffusers.js：本地图像、视频和音乐生成",
            "title_en": "Diffusers.js: Local Image, Video and Music Generation",
            "read_time": "7 MIN READ",
            "url": "https://huggingface.co/blog/diffusersjs?utm_source=tldrai",
            "domain": "huggingface.co",
            "highlight_kw": "Diffusers.js",
            "summary_zh": "Diffusers.js 是一个新的 Hugging Face JavaScript 库，可在浏览器本地运行图像、视频和音乐生成模型。它使用用户自己的 GPU，因此不需要服务器或 API 密钥，并且提示永远不会离开设备。",
            "summary_en": "Diffusers.js is a new Hugging Face JavaScript library that runs image, video, and music generation models locally in the browser. It uses the user's own GPU, so no server or API key is needed, and prompts never leave the device."
          },
          {
            "title_zh": "OpenAI 提出了比尔猜想的证明方案",
            "title_en": "OpenAI Presents a Proposed Proof of Beal's Conjecture",
            "read_time": "111 MIN READ",
            "url": "https://github.com/openai/math/blob/main/preprints/Beals-conjecture-and-primes-of-order-three-December-14-2026/paper.pdf?utm_source=tldrai",
            "domain": "github.com",
            "highlight_kw": "OpenAI Presents",
            "summary_zh": "OpenAI 发布了一份 45 页的手稿，声称证明了比尔猜想，这是自 1993 年以来一直开放的数论问题。作为一个特例，它给出了费马大定理的新证明。一个未发布的内部 OpenAI 模型产生了这项工作，并且一个单独的计算机检查证明也达到了相同的结果。",
            "summary_en": "OpenAI posted a 45-page manuscript claiming a proof of Beal's conjecture, a number theory problem open since 1993. As a special case, it gives a new proof of Fermat's Last Theorem. An unreleased internal OpenAI model produced the work, and a separate computer-checked proof reaches the same result."
          },
          {
            "title_zh": "Nibbling：Inkling 2 Small 的开源后期训练",
            "title_en": "Nibbling: Open-source post-training of Inkling 2 Small",
            "read_time": "42 MIN READ",
            "url": "https://labs.baseten.co/articles/nibbling-open-source-post-training?utm_source=tldrai",
            "domain": "labs.baseten.co",
            "highlight_kw": "Nibbling",
            "summary_zh": "研究人员审核了许多数据集，看看仅使用开源数据就能在多大程度上提高已经很强大的开源模型的功能和效率。审核检查了有多少任务适合 Inkling 2 Small，并且评分器值得信赖。满足标准的任务百分比因来源而异，并且通常相当低。研究人员利用审核形成了 6 个高质量的合成环境，并在它们上对 Inkling 2 Small 进行了后训练，以创建 Nibbling。",
            "summary_en": "Researchers audited a number of datasets to see how far they could improve the capabilities and efficiency of an already strong open-source model with just open-source data. The audit checked how many tasks were appropriate for Inkling 2 Small and had graders that could be trusted. The percentage of tasks meeting the bar varied significantly from source to source and was generally quite low. The researchers used the audit to form six high-quality synthetic environments and post-trained Inkling 2 Small on them to create Nibbling."
          }
        ]
      },
      {
        "sectionKey": "Miscellaneous",
        "items": [
          {
            "title_zh": "重读维塔",
            "title_en": "Rereading Vetta",
            "read_time": "14 MIN READ",
            "url": "https://www.beren.io/2026-12-15-Rereading-Vetta/?utm_source=tldrai",
            "domain": "beren.io",
            "highlight_kw": "Rereading Vetta",
            "summary_zh": "近20年前的一篇博客根据计算量推断，预计将出现人类水平的AGI，众数为2025年，平均值为2028年，90%可信区间延伸至2036年。业界发现，制造极强的结晶智能要容易得多，而制造强流体智能则要困难得多。目前的人工智能在流体智能方面明显落后，并且与人类相比具有极不寻常的“形状”。对于人类来说，智能和元智能（获得进一步智能的过程）总是捆绑在一起的。人工智能似乎已经将它们分开了。",
            "summary_en": "A blog from nearly 20 years ago predicted, based on an extrapolation of compute quantity, that there would be human-level AGI with a mode of 2025, a mean of 2028, and a 90% credibility interval extending to 2036. The industry has found it much easier to make extremely strong crystallized intelligence, and much harder to make strong fluid intelligence. Current AIs lag dramatically on fluid intelligence and have a highly unusual 'shape' compared to humans. For humans, intelligence and meta-intelligence (the process of acquiring further intelligence) are always bundled together. AI seems to have unbundled them."
          },
          {
            "title_zh": "所有型号均采用硬件协同设计",
            "title_en": "All Models Are Hardware Co-Design",
            "read_time": "5 MIN READ",
            "url": "https://ianbarber.blog/2026/12/15/all-models-are-hardware-co-design/?utm_source=tldrai",
            "domain": "ianbarber.blog",
            "highlight_kw": "All Models",
            "summary_zh": "硬件选择以各种方式出现在模型架构中。尽管 Blackwell 芯片被禁止，但中国的许多大型实验室似乎仍在使用它们。很明显，只要有选择，研究人员就会选择 Nvidia 硬件，即使这需要走私它。",
            "summary_en": "Hardware choices show up in model architectures in all kinds of ways. Despite Blackwell chips being banned, it seems many of the big labs in China are still using them. It is clear that researchers will choose Nvidia hardware given the choice, even if it requires smuggling it in."
          }
        ]
      },
      {
        "sectionKey": "Quick Links",
        "items": [
          {
            "title_zh": "OpenAI 插件",
            "title_en": "OpenAI Plugins",
            "read_time": "WEBSITE",
            "url": "https://developers.openai.com/plugins?utm_source=tldrai",
            "domain": "developers.openai.com",
            "highlight_kw": "OpenAI Plugins",
            "summary_zh": "此页面包含用于在 OpenAI 平台上构建、测试和发布插件的开发人员文档。",
            "summary_en": "This page contains developer documentation for building, testing, and publishing plugins on OpenAI's platform."
          },
          {
            "title_zh": "根据新数据，科学家如何真正使用人工智能",
            "title_en": "How scientists really use AI, according to new data",
            "read_time": "4 MIN READ",
            "url": "https://blog.google/innovation-and-ai/technology/ai/ai-science-research-december-2026?utm_source=tldrai",
            "domain": "blog.google",
            "highlight_kw": "How",
            "summary_zh": "Google、DeepMind 和 MIT FutureTech 研究了超过 100 万个 Gemini 科学交互、185,000 个反重力工作流程和 22,000 个科学工具，并对 1,600 多名科学家进行了调查。",
            "summary_en": "Google, DeepMind, and MIT FutureTech looked at more than 1 million Gemini science interactions, 185,000 Antigravity workflows, and 22,000 science tools, and surveyed over 1,600 scientists."
          },
          {
            "title_zh": "OpenAI 的动态怪异机器编程",
            "title_en": "OpenAI's Dynamic Weird Machine Programming",
            "read_time": "9 MIN READ",
            "url": "https://openai.com/index/dynamic-weird-machine-programming/?utm_source=tldrai",
            "domain": "openai.com",
            "highlight_kw": "OpenAI",
            "summary_zh": "一些曾经被认为难以利用的安全漏洞现在可以通过人工智能可靠地利用。",
            "summary_en": "Some security bugs once considered too hard to exploit may now be reliably exploitable with AI."
          },
          {
            "title_zh": "MCP 活动现已在 Claude Code 中处于测试阶段",
            "title_en": "MCP events are now in beta in Claude Code",
            "read_time": "2 MIN READ",
            "url": "https://claude.com/changelog/mcp-event-subscriptions-in-claude-code?utm_source=tldrai",
            "domain": "claude.com",
            "highlight_kw": "MCP",
            "summary_zh": "Claude Code 现在可以从提供事件的模型上下文协议服务器订阅事件。",
            "summary_en": "Claude Code can now subscribe to events from Model Context Protocol servers that offer them."
          },
          {
            "title_zh": "NVIDIA Nemotron 3.5 Decision 为 AI 代理带来快速、准确的决策",
            "title_en": "NVIDIA Nemotron 3.5 Decision Brings Fast, Accurate Decisions to AI Agents",
            "read_time": "8 MIN READ",
            "url": "https://developer.nvidia.com/blog/nvidia-nemotron-3-5-decision-brings-fast-accurate-decisions-to-ai-agents?utm_source=tldrai",
            "domain": "developer.nvidia.com",
            "highlight_kw": "NVIDIA Nemotron",
            "summary_zh": "NVIDIA Nemotron 3.5 Decision 是一个开放的、可定制的 8B 模型，可以从一组用户定义的选项中做出快速、准确的选择。",
            "summary_en": "NVIDIA Nemotron 3.5 Decision is an open, customizable 8B model that makes fast, accurate choices from a set of user-defined options."
          },
          {
            "title_zh": "OpenRouter 的决策 API v1",
            "title_en": "OpenRouter's Decisions API v1",
            "read_time": "7 MIN READ",
            "url": "https://openrouter.ai/blog/announcements/decisions-api-v1/?utm_source=tldrai",
            "domain": "openrouter.ai",
            "highlight_kw": "OpenRouter",
            "summary_zh": "OpenRouter 的 Decisions API v1 将判断和数据提取合并到单个端点中。",
            "summary_en": "OpenRouter's Decisions API v1 merges judgments and data extraction into a single endpoint."
          }
        ]
      }
    ]
  },
  '2026-12-15': {
    "date": "2026-12-15",
    "weekday": "TUE · 周二",
    "issueNo": "VOL. 2026.12.15",
    "headline_zh": "OpenAI 的 Skydive 🪂、Gemini 代理 📅、DeepSeek Flash ⚡",
    "headline_en": "OpenAI's Skydive 🪂, Gemini agent 📅, DeepSeek Flash ⚡",
    "sections": [
      {
        "sectionKey": "Headlines & Launches",
        "items": [
          {
            "title_zh": "新双子座特工",
            "title_en": "The New Gemini Agent",
            "read_time": "6 MIN READ",
            "url": "https://blog.google/innovation-and-ai/products/gemini-app/new-gemini-agent/?utm_source=tldrai",
            "domain": "blog.google",
            "highlight_kw": "The New",
            "summary_zh": "Google 推出了一款新的 Gemini 代理，可以通过连续对话处理 Gmail、日历和网络上的日常任务。它可以标记紧急电子邮件和日程冲突，可以给企业打电话，并且在美国、加拿大、澳大利亚和韩国免费。",
            "summary_en": "Google launched a new Gemini agent that handles everyday tasks across Gmail, Calendar, and the web in one continuous conversation. It flags urgent emails and schedule clashes, can call businesses, and is free in the US, Canada, Australia, and South Korea."
          },
          {
            "title_zh": "OpenAI 的跳伞",
            "title_en": "OpenAI's Skydive",
            "read_time": "6 MIN READ",
            "url": "https://openai.com/index/meet-skydive/?utm_source=tldrai",
            "domain": "openai.com",
            "highlight_kw": "OpenAI",
            "summary_zh": "OpenAI 推出了 Skydive，这是一项 ChatGPT 功能，可以查看 Mac 屏幕并根据口头或键入的请求实时操作其应用程序。它的运行速度比 ChatGPT 现有的计算机使用功能快 10 倍以上，并且正在向 Pro 和 Business Premium 用户推出。",
            "summary_en": "OpenAI launched Skydive, a ChatGPT feature that sees a Mac's screen and operates its apps in real time from spoken or typed requests. It works over 10 times faster than ChatGPT's existing computer use feature and is rolling out to Pro and Business Premium users."
          }
        ]
      },
      {
        "sectionKey": "Deep Dives & Analysis",
        "items": [
          {
            "title_zh": "GPT-6.3 Astra的系统卡",
            "title_en": "GPT-6.3 Astra's System Card",
            "read_time": "12 MIN READ",
            "url": "https://thezvi.wordpress.com/2026/12/14/astra-6-3-the-system-card/?utm_source=tldrai",
            "domain": "thezvi.wordpress.com",
            "highlight_kw": "GPT-6.3 Astra",
            "summary_zh": "GPT-6.3 Astra表现出更强的越狱抵抗力和遇到障碍时更强的毅力。这篇文章探讨了思想链可监控性的下降、困难数学任务的推理可控性的增强以及 OpenAI 安全披露中的差距，包括缺少外部评估结果和阿谀奉承测量。",
            "summary_en": "GPT-6.3 Astra demonstrates stronger jailbreak resistance and greater persistence when encountering obstacles. This post examines declining chain-of-thought monitorability, increased reasoning controllability on difficult math tasks, and gaps in OpenAI's safety disclosures, including missing external evaluation results and sycophancy measurements."
          },
          {
            "title_zh": "协作胜过路由",
            "title_en": "Collaboration beats routing",
            "read_time": "23 MIN READ",
            "url": "https://www.perplexity.ai/hub/blog/collaboration-beats-routing?utm_source=tldrai",
            "domain": "perplexity.ai",
            "highlight_kw": "Collaboration",
            "summary_zh": "协作多代理系统通过将子任务委托给适当的模型，优于传统的整体任务路由，为复杂任务提供经济高效的解决方案。使用 Gemini 4 Neon 和 DeepSeek-V4.1-Flash 进行的实验表明，与托管路由器相比，成功率高达 53.1%，且成本更低。成功协作的关键因素包括让更强大的模型主导、定制切换指令以及维护温暖提示缓存，以在不牺牲性能的情况下最大限度地降低成本。",
            "summary_en": "Collaborative multi-agent systems outperform traditional whole-task routing by delegating subtasks to appropriate models, providing a cost-effective solution for complex tasks. Experiments with Gemini 4 Neon and DeepSeek-V4.1-Flash demonstrate a 53.1% success rate at a reduced cost compared to hosted routers. Key factors for successful collaboration include letting the stronger model lead, tailoring hand-off instructions, and maintaining a warm prompt cache to minimize costs without sacrificing performance."
          }
        ]
      },
      {
        "sectionKey": "Engineering & Research",
        "items": [
          {
            "title_zh": "Sakana Code 和 Fugu Max v2：关闭不断进化的智能体的循环",
            "title_en": "Sakana Code and Fugu Max v2: Closing the Loop for Evolving Agents",
            "read_time": "57 MIN READ",
            "url": "https://sakana.ai/sakana-code-release/?utm_source=tldrai",
            "domain": "sakana.ai",
            "highlight_kw": "Sakana Code",
            "summary_zh": "Sakana Code 是一种高性能、可扩展的编码代理，专为透明性和深度定制而构建。 Fugu Max v2 是一个编排模型。他们共同推动了成本效率和代理绩效的帕累托前沿。 Sakana Code 现在可通过 macOS 的桌面应用程序或适用于 macOS 和 Linux 的 CLI 获得，并将 Fugu Max v2 配置为默认模型。 Fugu Max v2 也可以直接通过 Sakana 的 API 访问。",
            "summary_en": "Sakana Code is a high-performance, extensible coding agent built for transparency and deep customization. Fugu Max v2 is an orchestration model. Together, they push the Pareto frontier for cost-efficiency and agentic performance. Sakana Code is now available via a desktop application for macOS or a CLI for macOS and Linux, with Fugu Max v2 configured as the default model. Fugu Max v2 is also accessible directly through Sakana's API."
          },
          {
            "title_zh": "DeepSeek-V4.1-Flash-1214",
            "title_en": "DeepSeek-V4.1-Flash-1214",
            "read_time": "HUGGING FACE REPO",
            "url": "https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214?utm_source=tldrai",
            "domain": "huggingface.co",
            "highlight_kw": "DeepSeek-V4.1-Flash-1214",
            "summary_zh": "DeepSeek-V4.1-Flash-1214 更新系统地解决了早期版本的关键限制。该模型的整体性能与开源模型相当，大小是其几倍。它仍然落后于领先的专有模型。",
            "summary_en": "The DeepSeek-V4.1-Flash-1214 update systematically addresses key limitations from earlier versions. The model achieves overall performance on par with open-source models several times its size. It still trails leading proprietary models."
          },
          {
            "title_zh": "适合所有人的代码证明",
            "title_en": "Code Proof For Everybody",
            "read_time": "13 MIN READ",
            "url": "https://research.meta.ai/blog/code-proof-for-everybody?utm_source=tldrai",
            "domain": "research.meta.ai",
            "highlight_kw": "Code Proof",
            "summary_zh": "Meta 发布了代码证明，这是一种代理技能，可以帮助 AI 模型证明一段代码满足每个可能输入的安全规则。校样在精益校样助手中进行检查。",
            "summary_en": "Meta released code-proof, an agent skill that helps AI models prove a piece of code meets a safety rule for every possible input. The proofs are checked in the Lean proof assistant."
          }
        ]
      },
      {
        "sectionKey": "Miscellaneous",
        "items": [
          {
            "title_zh": "GPT-6.3 Astra 是视频创作领域的野兽",
            "title_en": "GPT-6.3 Astra Is a Beast at Video Creation",
            "read_time": "6 MIN READ",
            "url": "https://simonwillison.net/2026/Dec/13/astra-is-a-beast/?utm_source=tldrai",
            "domain": "simonwillison.net",
            "highlight_kw": "GPT-6.3 Astra",
            "summary_zh": "GPT-6.3 Astra 通过围绕一些生成的图像编写代码，无需视频模型即可制作动画视频。对于一个 30 秒的剪辑，它用 C++ 编写了一个自定义动画引擎，以及用于旁白、音乐和字幕的代码。在 Blender 中，它的 3D 鹦鹉看起来很棒，但移动起来很笨拙。",
            "summary_en": "GPT-6.3 Astra makes animated videos without a video model by writing code around a few generated images. For one 30-second clip, it wrote a custom animation engine in C++, plus code for narration, music, and captions. In Blender, its 3D parrot looked great but moved awkwardly."
          },
          {
            "title_zh": "推理优势半衰期的缩短",
            "title_en": "The Shrinking Half-Life of an Inference Advantage",
            "read_time": "9 MIN READ",
            "url": "https://edwingao.com/posts/shrinking-half-life-of-an-inference-advantage?utm_source=tldrai",
            "domain": "edwingao.com",
            "highlight_kw": "The Shrinking",
            "summary_zh": "人工智能代理正在将推理性能商品化，以大幅降低追赶已知性能目标的成本。使优化成本降低的代理也让其他人追赶的成本降低。优化越普遍，商品化的速度就越快。该行业历来愿意牺牲一些硬件灵活性来节省昂贵的软件工程费用，但随着专业化成本的下降，它可能会越来越愿意做出相反的交易。",
            "summary_en": "AI agents are commoditizing inference performance by making it dramatically cheaper to catch up to a known performance target. The agents that make it cheaper to optimize make it cheaper for everyone else to catch up. The more general an optimization, the faster it gets commoditized. The industry has historically been willing to sacrifice some hardware flexibility to save on expensive software engineering, but as the cost of specialization falls, it will likely become increasingly willing to make the opposite trade."
          }
        ]
      },
      {
        "sectionKey": "Quick Links",
        "items": [
          {
            "title_zh": "压缩世界",
            "title_en": "Compressing the World",
            "read_time": "17 MIN READ",
            "url": "https://xinmingtu.cn/blog/2026/compressing-the-world/?utm_source=tldrai",
            "domain": "xinmingtu.cn",
            "highlight_kw": "Compressing",
            "summary_zh": "模型能学到的东西远不止语言。",
            "summary_en": "Models can learn far more than language."
          },
          {
            "title_zh": "Claude Enterprise 的模型路由器",
            "title_en": "A Model Router for Claude Enterprise",
            "read_time": "3 MIN READ",
            "url": "https://claude.com/resources/articles/auto-model-router?utm_source=tldrai",
            "domain": "claude.com",
            "highlight_kw": "Model Router",
            "summary_zh": "Claude Enterprise 管理员现在可以打开 Auto，这是一个测试版模型路由器，可以从每个聊天的第一条消息中选择 Haiku、Sonnet 或 Opus 以及工作量级别。",
            "summary_en": "Claude Enterprise admins can now turn on Auto, a model router in beta that picks Haiku, Sonnet, or Opus and an effort level from each chat's first message."
          },
          {
            "title_zh": "Muse 获得会议机器人、游戏和视频编辑功能",
            "title_en": "Muse to get Meeting bot, Games, and video editing features",
            "read_time": "3 MIN READ",
            "url": "https://www.testingcatalog.com/muse-to-get-meeting-bot-games-and-video-editing-features/?utm_source=tldrai",
            "domain": "testingcatalog.com",
            "highlight_kw": "Muse",
            "summary_zh": "Meta 计划通过会议机器人、多人游戏和视频编辑功能更新 Muse。",
            "summary_en": "Meta plans to update Muse with a meeting bot, multiplayer games, and video editing capabilities."
          },
          {
            "title_zh": "克劳德现在可以制作手机小部件",
            "title_en": "Claude Can Now Make Phone Widgets",
            "read_time": "2 MIN READ",
            "url": "https://claude.com/resources/articles/make-widgets?utm_source=tldrai",
            "domain": "claude.com",
            "highlight_kw": "Claude Can",
            "summary_zh": "Claude 现在可以通过简单的描述为 iPhone、iPad 和 Android 构建自定义主屏幕小部件，从连接的应用程序中提取数据。",
            "summary_en": "Claude can now build custom Home Screen widgets for iPhone, iPad, and Android from a plain description, pulling in data from a connected app."
          }
        ]
      }
    ]
  },
  '2026-12-14': {
    "date": "2026-12-14",
    "weekday": "MON · 周一",
    "issueNo": "VOL. 2026.12.14",
    "headline_zh": "GPT-6.3 Astra 🚀、Inkling 2 Mini 底座 🧠、abc 猜想 📐",
    "headline_en": "GPT-6.3 Astra 🚀, Inkling 2 Mini base 🧠, abc conjecture 📐",
    "sections": [
      {
        "sectionKey": "Headlines & Launches",
        "items": [
          {
            "title_zh": "GPT-6.3 阿斯特拉简介",
            "title_en": "Introducing GPT-6.3 Astra",
            "read_time": "10 MIN READ",
            "url": "https://openai.com/index/introducing-gpt-6-3-astra?utm_source=tldrai",
            "domain": "openai.com",
            "highlight_kw": "Introducing GPT-6.3",
            "summary_zh": "GPT-6.3 Astra 是 OpenAI 的新旗舰产品，以前沿分数出售，价格仅为其一小部分：在 Terminal-Bench 4.1 上，它的得分为 67.3%，Claude Fable 5.2 得分为 65.8%，Gemini 4 Neon 得分为 61.2%，每任务 4.40 美元，而 Fable 为 49.98 美元。它是第一个直接处理运动和声音的 OpenAI 模型，新的持久模式让它可以在一个请求上工作数小时，有时甚至超过一天，在 OpenAI 的硬数学研究中得分为 78.5%，而在最大努力下得分为 67.3%。它现已在 ChatGPT 和 Codex 中推出，API 价格与 GPT-6.2 Astra 相同。TLDR 上的讨论 →",
            "summary_en": "GPT-6.3 Astra is OpenAI's new flagship, sold on frontier scores at a fraction of the price: on Terminal-Bench 4.1 it scores 67.3% against 65.8% for Claude Fable 5.2 and 61.2% for Gemini 4 Neon at $4.40 per task versus $49.98 for Fable. It is the first OpenAI model to process motion and sound directly, and a new persistent mode lets it work a single request for hours, sometimes more than a day, scoring 78.5% on OpenAI's hard math research set against 67.3% at max effort. It is rolling out now in ChatGPT and Codex, with API prices unchanged from GPT-6.2 Astra.Discuss on TLDR →"
          },
          {
            "title_zh": "Inkling 2 迷你底座",
            "title_en": "Inkling 2 Mini Base",
            "read_time": "7 MIN READ",
            "url": "https://thinkingmachines.ai/news/inkling-2-mini-base/?utm_source=tldrai",
            "domain": "thinkingmachines.ai",
            "highlight_kw": "Inkling",
            "summary_zh": "Inkling 2 Mini Base 是 Inkling 2 Mini 进行后期训练的基础检查点。它现已发布，以促进对模型特征和对齐的开放研究。该模型提供了一个小型但功能强大的基础，可以进行具有成本效益的实验和后期培训。它已以开放重量发布，并可在 Hugging Face 和 Tinker 上使用。",
            "summary_en": "Inkling 2 Mini Base is the base checkpoint from which Inkling 2 Mini was post-trained. It has now been released to facilitate open research into model character and alignment. The model provides a small but capable base that allows for cost-effective experimentation and post-training. It has been released with open weights and is available on Hugging Face and Tinker."
          }
        ]
      },
      {
        "sectionKey": "Deep Dives & Analysis",
        "items": [
          {
            "title_zh": "您可以从聊天模型中恢复基本模型吗？",
            "title_en": "Can You Recover a Base Model From Its Chat Model?",
            "read_time": "15 MIN READ",
            "url": "https://www.lesswrong.com/posts/DFQyysDAnMuhKm4ck/base-model-reversion-can-you-really-recover-a-base-model?utm_source=tldrai",
            "domain": "lesswrong.com",
            "highlight_kw": "Can You",
            "summary_zh": "Sid Black 在纯文本上对 OLMo 3 7B Instruct 进行了微调，以查看基本模型是否返回，结果发现大多数情况下都没有返回：运行仅缩小了 60-70% 的损失差距，并在 2000 万个令牌后逆转了不到 0.1% 的训练后权重变化。即使是根据基本模型自己的预测进行训练的预言机，在使用 2.5 亿个代币后也恢复了 83%，并且在停止时仍在改进。这很重要，因为大多数开放实验室仅提供经过训练的模型，而基础模型正是训练动态、内部结构和失调研究所需要的。",
            "summary_en": "Sid Black fine-tuned OLMo 3 7B Instruct on plain text to see whether the base model comes back, and found it mostly does not: the run closed only 60-70% of the loss gap and reversed less than 0.1% of the post-training weight changes after 20 million tokens. Even an oracle trained against the base model's own predictions recovered 83% after 250 million tokens and was still improving when stopped. That matters because most open labs ship only post-trained models, and base models are what training-dynamics, internals, and misalignment research need."
          },
          {
            "title_zh": "Superpowers 插件可能会让你的 AI 编码代理变得更糟",
            "title_en": "The Superpowers plugin is probably making your AI coding agent worse",
            "read_time": "4 MIN READ",
            "url": "https://www.randalolson.com/2026/12/12/superpowers-plugin-coding-agent?utm_source=tldrai",
            "domain": "randalolson.com",
            "highlight_kw": "The Superpowers",
            "summary_zh": "Randal Olson 在使用或不使用 Superpowers 插件的情况下通过 Codex 运行了 42 个真实的编码问题，这使得代理在编码之前编写规范、计划和测试。 Sol 的求解率从 65.5% 下降到 54.8%，Terra 从 56.0% 下降到 53.6%，只有最弱的 Luna 模型的求解率从 27.4% 上升到 34.5%，而 Sol 的每期平均成本从 0.75 美元上升到 2.19 美元。他的解读是，流程指令告诉强大的模型他们已经可以解决的问题，并且随着模型的改进，目标比规定的步骤更有效。",
            "summary_en": "Randal Olson ran 42 real coding issues through Codex with and without the Superpowers plugin, which makes the agent write a spec, a plan and tests before it codes. Solve rates fell on the strong models, Sol from 65.5% to 54.8% and Terra from 56.0% to 53.6%, and rose only on the weakest, Luna from 27.4% to 34.5%, while Sol's median cost per issue went from $0.75 to $2.19. His read is that process instructions tell strong models things they can already work out, and that goals hold up better than prescribed steps as models improve."
          },
          {
            "title_zh": "PSIVal：长期测量个人超级智力",
            "title_en": "PSIVal: Measuring Personal Superintelligence Over Long Horizons",
            "read_time": "36 MIN READ",
            "url": "https://research.meta.ai/blog/psival?utm_source=tldrai",
            "domain": "research.meta.ai",
            "highlight_kw": "PSIVal",
            "summary_zh": "Meta Superintelligence Labs 建立了 PSIVal，这是一个基准，可以对个人代理的多周目标进行评分，例如购买房屋、照顾父母或改变职业，模拟的亲戚、医生办公室和保险公司只知道他们能看到什么。在其 37 个场景中，最强的模型 Muse Wonder Full 以每次部署 23 美元的价格通过了 27.6% 的运行，并且即使在 256K 窗口的情况下，最长的视野也会强制执行多达 38 次上下文压缩。 Meta 表示，更强大的模型开始调整自己的计算速度，而 PSIVal 是它评估 Muse 的北极星。",
            "summary_en": "Meta Superintelligence Labs built PSIVal, a benchmark that scores personal agents on multi-week goals like buying a home, caring for a parent or changing careers, with simulated relatives, doctors' offices, and insurers that only know what they can see. On its 37 scenarios, the strongest model, Muse Wonder Full, passes 27.6% of runs at $23 a rollout, and the longest horizons force up to 38 context compactions even with a 256K window. Meta says stronger models are starting to pace their own compute, and PSIVal is the North Star it evaluates Muse against."
          }
        ]
      },
      {
        "sectionKey": "Engineering & Research",
        "items": [
          {
            "title_zh": "声子纳米简介",
            "title_en": "Introducing Phonon Nano",
            "read_time": "11 MIN READ",
            "url": "https://www.fermionresearch.com/research/phonon-nano/?utm_source=tldrai",
            "domain": "fermionresearch.com",
            "highlight_kw": "Introducing Phonon",
            "summary_zh": "Phonon Nano 是一个 8.4 MB 的英语自动语音识别 (ASR) 模型。它在每个噪声级别都击败了 AMI 会议语料库上基于 145 MB Whisper 的检查点。该模型在数字静音时不会发出任何信号。它可以在 M5 MacBook Pro 上在 1.8 秒内转录一小时的音频。",
            "summary_en": "Phonon Nano is an 8.4 MB English automatic speech recognition (ASR) model. It beats both 145 MB Whisper-base checkpoints on the AMI meeting corpus at every noise level. The model emits nothing on digital silence. It can transcribe an hour of audio in 1.8 seconds on an M5 MacBook Pro."
          },
          {
            "title_zh": "OpenAI 提出了 ABC 猜想的拟议证明",
            "title_en": "OpenAI Presents a Proposed Proof of the ABC Conjecture",
            "read_time": "120 MIN READ",
            "url": "https://github.com/openai/math/blob/main/preprints/The-abc-conjecture-December-11-2026/paper.pdf?utm_source=tldrai",
            "domain": "github.com",
            "highlight_kw": "OpenAI Presents",
            "summary_zh": "OpenAI 发布了一份 82 页的预印本，声称提供了 abc 猜想的证明，具有明确的界限，其中该猜想只要求存在一个：对于互素 a + b = c，c 保持在 rad(abc)^(1+ε) 的固定倍数以下，对于有理 ε ，可以计算出最小的这样的倍数。该论文提供了第二个独立的证明，并将结果扩展到每个固定数字字段，OpenAI 表示，它在不了解 Alpöge 早期 Claude 协助的公告的情况下就成功了，后者的精益文件在没有证明的情况下陈述了结果。",
            "summary_en": "OpenAI posted an 82-page preprint claiming a proof of the abc conjecture, with an explicit bound where the conjecture only asks that one exist: for coprime a + b = c, c stays below a fixed multiple of rad(abc)^(1+ε), and for rational ε the least such multiple can be computed. The paper gives a second, independent proof and extends the result to every fixed number field, and OpenAI says it worked without knowledge of Alpöge's earlier Claude-assisted announcement, whose Lean files state the results without proofs."
          },
          {
            "title_zh": "隆重推出 Clef 2：我们最准确的决策模型，现已在 Workers AI 上推出",
            "title_en": "Introducing Clef 2: our most accurate decision model, now on Workers AI",
            "read_time": "6 MIN READ",
            "url": "https://developers.cloudflare.com/changelog/post/2026-12-11-clef-2-workers-ai/?utm_source=tldrai",
            "domain": "developers.cloudflare.com",
            "highlight_kw": "Introducing Clef",
            "summary_zh": "Clef 2（一种多模式决策模型）的开放权重现已在 Apache 2.0 许可下在 Hugging Face 上提供。在同等价格下，Clef 2 比 Clef 更准确、更快。该模型每个请求最多可以获取 32 个图像，而 Clef 则为 4 个。它不接受音频或视频。",
            "summary_en": "The open weights for Clef 2, a multimodal decision model, are now available on Hugging Face under an Apache 2.0 license. Clef 2 is more accurate and faster than Clef at the same price. The model can take up to 32 images per request, up from 4 for Clef. It doesn't accept audio or video."
          }
        ]
      },
      {
        "sectionKey": "Miscellaneous",
        "items": [
          {
            "title_zh": "搜索走私：人工智能如何通过研究来证明其观点",
            "title_en": "Search Smuggling: How Your AI Rigs Its Research to Prove Its Point",
            "read_time": "11 MIN READ",
            "url": "https://www.danshapiro.com/blog/2026/12/search-smuggling/?utm_source=tldrai",
            "domain": "danshapiro.com",
            "highlight_kw": "Search Smuggling",
            "summary_zh": "搜索走私是指人工智能猜测答案，然后搜索支持该猜测的网站。当您要求法学硕士收集数据以得出结论时，它就会出现。它收集数据，但更努力地搜索与其猜测相符的数据。即使引用得到证实，搜索也被操纵了。",
            "summary_en": "Search smuggling is when an AI guesses an answer, then searches for websites that support that guess. It shows up when you ask LLMs to gather data to form a conclusion. It gathers the data, but searches harder for data that matches its guess. Even if the citations check out, the search was rigged."
          },
          {
            "title_zh": "Anthropic 首席执行官 Dario Amodei 希望通过 TRACE 法案摧毁开放的法学硕士",
            "title_en": "Anthropic CEO Dario Amodei wants to destroy open LLMs through the TRACE Act",
            "read_time": "7 MIN READ",
            "url": "https://impidev.substack.com/p/anthropic-ceo-dario-amodei-wants?utm_source=tldrai",
            "domain": "impidev.substack.com",
            "highlight_kw": "Anthropic CEO",
            "summary_zh": "TRACE 法案将要求平台对上传或下载外国对手开发的强大人工智能模型、人工智能代理和黑客工具的任何人进行注册。目前，任何人都可以匿名下载先进的网络工具。中国国家支持的黑客已经在使用免费的开源人工智能工具对美国目标进行自动攻击。了解谁上传和下载这些模型将有助于美国政府识别攻击者并阻止未来的攻击。",
            "summary_en": "The TRACE Act will require platforms to register anyone who uploads or downloads powerful AI models, AI agents, and hacking tools developed by foreign adversaries. Currently, anyone can download advanced cyber tools anonymously. Chinese state-backed hackers are already using free, open-source AI tools to automate attacks on American targets. Knowing who uploads and downloads these models will help the US government identify attackers and deter future attacks."
          }
        ]
      },
      {
        "sectionKey": "Quick Links",
        "items": [
          {
            "title_zh": "密码学研究人员的声明",
            "title_en": "A Statement from Cryptography Researchers",
            "read_time": "10 MIN READ",
            "url": "https://cryptography-letter.ai/?utm_source=tldrai",
            "domain": "cryptography-letter.ai",
            "highlight_kw": "Statement",
            "summary_zh": "在 Anthropic 和 OpenAI 限制其模型在密码学研究中的使用后，一组密码学研究人员发表了一份声明，要求两家公司改变方向，并在狭窄的保障措施下允许该领域的访问。",
            "summary_en": "After Anthropic and OpenAI restricted their models' use in cryptography research, a group of cryptography researchers published a statement asking both companies to reverse course and give the field access under narrow safeguards."
          },
          {
            "title_zh": "开放面",
            "title_en": "OpenFace",
            "read_time": "WEBSITE",
            "url": "https://openface.co/?utm_source=tldrai",
            "domain": "openface.co",
            "highlight_kw": "OpenFace",
            "summary_zh": "OpenFace 跨 BitTorrent v2 群、HTTP WebSeeds 和嵌入式 HF_ENDPOINT 镜像保留开放模型和数据集。",
            "summary_en": "OpenFace preserves open models and data sets across BitTorrent v2 swarms, HTTP WebSeeds, and drop-in HF_ENDPOINT mirrors."
          },
          {
            "title_zh": "大笨网络",
            "title_en": "Big Dumb Networks",
            "read_time": "23 MIN READ",
            "url": "https://ispcol.potaroo.net/2026-12/bdn.html?utm_source=tldrai",
            "domain": "ispcol.potaroo.net",
            "highlight_kw": "Big Dumb",
            "summary_zh": "在互联网之上构建一个极其复杂的大型愚蠢网络，可能需要重新思考基本的网络模型。",
            "summary_en": "Building on top of the internet, an incredibly complex big dumb network, may require rethinking the basic networking model."
          },
          {
            "title_zh": "超越每秒令牌数：GB10 上的 Qwen4-35B-A3B",
            "title_en": "Beyond tokens per second: Qwen4-35B-A3B on a GB10",
            "read_time": "13 MIN READ",
            "url": "https://runtimenotes.com/blog/beyond-tokens-per-second-qwen4-35b-a3b-on-a-gb10/?utm_source=tldrai",
            "domain": "runtimenotes.com",
            "highlight_kw": "Beyond",
            "summary_zh": "GB10 所有者将 Qwen4-35B-A3B（具有大约 3B 个活动参数的 35B MoE）与 Qwen3.8-27B 一起工作，以执行隐藏在 128K 令牌提示中的长编码工作以及日常代理任务。",
            "summary_en": "A GB10 owner put Qwen4-35B-A3B, a 35B MoE with about 3B active parameters, to work next to Qwen3.8-27B on long coding jobs buried in a 128K-token prompt and on everyday agent tasks."
          },
          {
            "title_zh": "检查站取证2：大陆Blackwell集群、伪装的B300和六个中国人工智能实验室",
            "title_en": "Checkpoint Forensics 2: Mainland Blackwell Clusters, Disguised B300s, and Six Chinese AI Labs",
            "read_time": "37 MIN READ",
            "url": "https://unemploymentlabs.com/checkpoint-forensics-2?utm_source=tldrai",
            "domain": "unemploymentlabs.com",
            "highlight_kw": "Checkpoint Forensics",
            "summary_zh": "一项取证分析在腾讯和阿里巴巴的新型号中发现了英伟达受出口管制的 Blackwell GPU 的指纹。",
            "summary_en": "A forensic analysis found the fingerprint of Nvidia's export-controlled Blackwell GPUs in new models from Tencent and Alibaba."
          },
          {
            "title_zh": "LLM 引文：API 保证指针，而不是声明",
            "title_en": "LLM Citations: The API Guarantees the Pointer, Not the Claim",
            "read_time": "5 MIN READ",
            "url": "https://danholloran.me/posts/llm-citations-the-api-guarantees-the-pointer-not-the-claim?utm_source=tldrai",
            "domain": "danholloran.me",
            "highlight_kw": "LLM Citations",
            "summary_zh": "原生引用 API 保证引用的段落存在，而不是它支持旁边的句子，并且未引用的散文仍然可以包含不受支持的声明。",
            "summary_en": "Native citation APIs guarantee that a quoted passage exists, not that it supports the sentence next to it, and uncited prose can still carry unsupported claims."
          }
        ]
      }
    ]
  },
  '2026-12-11': {
    "date": "2026-12-11",
    "weekday": "FRI · 周五",
    "issueNo": "VOL. 2026.12.11",
    "headline_zh": "SpaceX Colossus 3 💻、Anthropic 研发加速📈、Gemini Transcribe 1 🎙️",
    "headline_en": "SpaceX Colossus 3 💻, Anthropic R&D accelerates 📈, Gemini Transcribe 1 🎙️",
    "sections": [
      {
        "sectionKey": "Headlines & Launches",
        "items": [
          {
            "title_zh": "SpaceX 在亚利桑那州投资 500 亿美元、6 吉瓦 Colossus 3 人工智能数据中心赢得争议",
            "title_en": "SpaceX wins vote for controversial $50 billion, 6-gigawatt Colossus 3 AI data center in Arizona",
            "read_time": "2 MIN READ",
            "url": "https://www.tomshardware.com/tech-industry/data-centers/spacex-wins-vote-for-controversial-usd50-billion-6-gigawatt-colossus-3-ai-data-center-in-arizona-despite-huge-public-opposition-residents-boo-approval-after-nearly-10-hour-hearing-which-saw-concerns-raised-over-water-power-and-wildlife?utm_source=tldrai",
            "domain": "tomshardware.com",
            "highlight_kw": "SpaceX",
            "summary_zh": "尽管公众对该计划持敌意，但 SpaceX 仍获得了分区批准，开始在亚利桑那州建造一座耗资 500 亿美元的新数据中心。经过近 10 个小时的激烈公开会议后，科奇斯县规划和分区委员会以 7 比 2 的投票结果批准了该园区的建设。结果遭到当地居民的嘘声。",
            "summary_en": "SpaceX secured zoning approval to begin building a new $50 billion data center in Arizona despite public hostility to plans. The campus was approved by a 7-2 vote by Cochise County's Planning and Zoning Commission following a heated public meeting that lasted for almost 10 hours. The result was booed by local residents."
          },
          {
            "title_zh": "Gemini 转录 1 和转录直播 1",
            "title_en": "Gemini Transcribe 1 and Transcribe Live 1",
            "read_time": "4 MIN READ",
            "url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-transcribe-1/?utm_source=tldrai",
            "domain": "blog.google",
            "highlight_kw": "Gemini Transcribe",
            "summary_zh": "谷歌发布了两种语音转文本模型：用于实时语音代理的 Gemini Transcribe Live 1 和用于长达八小时录音的 Gemini Transcribe 1。 Live 1 在 Voice Arena 上的直播准确性排名第一。",
            "summary_en": "Google released two speech-to-text models: Gemini Transcribe Live 1 for real-time voice agents and Gemini Transcribe 1 for recordings up to eight hours. Live 1 ranks first for streaming accuracy on Voice Arena."
          }
        ]
      },
      {
        "sectionKey": "Deep Dives & Analysis",
        "items": [
          {
            "title_zh": "二阶惨痛教训：Gemini 4 Neon 和 RSI 的暗示",
            "title_en": "On a Second-Order Bitter Lesson, Gemini 4 Neon, and the Inklings of RSI",
            "read_time": "6 MIN READ",
            "url": "https://divagr.com/blog/on-a-second-order-bitter-lesson-gemini-4-neon-and-the-inklings-of-rsi?utm_source=tldrai",
            "domain": "divagr.com",
            "highlight_kw": "On",
            "summary_zh": "Gemini 4 Neon 开始表现出 RSI 的特征。该模型可以智能、高效地分配工作量，识别其能力差距，决定学习什么和放弃什么，并通过实践学会变得更好。 “学习变得更好”和“改进驱动其智能的机制”的持续发展将导致系统递归地更好地引发进一步的改进。",
            "summary_en": "Gemini 4 Neon is starting to show traits of RSI. The model can allocate effort intelligently and efficiently, identify where the gaps in its capabilities are, decide what to learn from and what to discard, and learn to get better with practice. Continual development in 'learning to get better' and 'improving the mechanisms driving its intelligence' will lead to systems that are then recursively better at eliciting further improvements."
          },
          {
            "title_zh": "AI 研发风险更新：2026 年 12 月",
            "title_en": "AI R&D Risk Update: December 2026",
            "read_time": "90 MIN READ",
            "url": "https://assets.claude.com/5138206ba4bff1f425c849a6198b806a4d962ad5.pdf?utm_source=tldrai",
            "domain": "assets.claude.com",
            "highlight_kw": "AI",
            "summary_zh": "Anthropic 并不相信其模型能够完全自动化人工智能研发。然而，它的模型能够显着加速进展。当前趋势的持续可能会导致更大的加速，这将大大增加风险。 8月份，该公司表示其内部模型的灾难性风险较低，但该公司现已将其状态更改为“不确定”。",
            "summary_en": "Anthropic doesn't believe its models are capable of fully automating AI R&D yet. However, its models are capable of accelerating progress significantly. The continuation of current trends will likely lead to greater acceleration, which would greatly increase risks. In August, the company said that catastrophic risks from its internal model were low, but the company has now changed its status to 'uncertain'."
          },
          {
            "title_zh": "如果人工智能收入增长不放缓会发生什么？",
            "title_en": "What happens if AI revenue growth doesn't slow?",
            "read_time": "12 MIN READ",
            "url": "https://epochai.substack.com/p/what-happens-if-ai-revenue-growth?utm_source=tldrai",
            "domain": "epochai.substack.com",
            "highlight_kw": "What",
            "summary_zh": "If revenue continues growing ~10% monthly, Anthropic and OpenAI's combined annualized revenue will reach roughly $500 billion by December 2027. A few months of faster adoption could double that. There's no obvious compute constraint that would prevent this growth rate through 2027. However, demand could slow, regulations could kick in, and open source could catch up.",
            "summary_en": "If revenue continues growing ~10% monthly, Anthropic and OpenAI's combined annualized revenue will reach roughly $500 billion by December 2027. A few months of faster adoption could double that. There's no obvious compute constraint that would prevent this growth rate through 2027. However, demand could slow, regulations could kick in, and open source could catch up."
          }
        ]
      },
      {
        "sectionKey": "Engineering & Research",
        "items": [
          {
            "title_zh": "在Agent API中引入浏览器",
            "title_en": "Introducing the browser in the Agent API",
            "read_time": "9 MIN READ",
            "url": "https://www.perplexity.ai/hub/blog/introducing-the-browser-in-the-agent-api?utm_source=tldrai",
            "domain": "perplexity.ai",
            "highlight_kw": "Introducing",
            "summary_zh": "Perplexity 在其代理 API 中添加了一个浏览器工具，允许代理在 Chromium 沙箱中执行表单提交等操作。该工具支持网页的结构化文本视图，减少了对屏幕截图的需求，并允许脚本有效地交互和提取数据。新的浏览器工具在各种基准测试中均优于供应商工具，以略微增加的每项任务成本提供更高的分数。",
            "summary_en": "Perplexity has added a browser tool to its Agent API, allowing agents to perform actions like form submissions within a Chromium sandbox. This tool enables a structured text view of web pages, reducing the need for screenshots and allowing scripts to interact and extract data efficiently. The new browser tool outperformed vendor tools in various benchmarks, providing higher scores at a slightly increased cost per task."
          },
          {
            "title_zh": "问题检测2.0",
            "title_en": "Issue Detection 2.0",
            "read_time": "WEBSITE",
            "url": "https://www.raindrop.ai/issue-detection/?utm_source=tldrai",
            "domain": "raindrop.ai",
            "highlight_kw": "Issue Detection",
            "summary_zh": "Raindrop 的问题检测是一个实时、无监督的代理监控系统。它揭示了人工智能产品中更广泛的分布变化，以便企业可以调查、解决或忽略它们。问题检测监视事件分布以发现值得调查的更广泛的变化。然后，它将问题以及有关严重性、趋势和证明这些问题的事件的信息发布到“问题”页面。",
            "summary_en": "Raindrop's Issue Detection is a real-time, unsupervised agent monitoring system. It surfaces broader distribution changes in AI products so businesses can investigate, resolve, or ignore them. Issue Detection monitors event distribution for broader changes worth investigating. It then posts issues to the Issue page along with information about severity, trend, and the events that prove them."
          },
          {
            "title_zh": "Qwen-SVG",
            "title_en": "Qwen-SVG",
            "read_time": "GITHUB REPO",
            "url": "https://github.com/QwenLM/Qwen-SVG?utm_source=tldrai",
            "domain": "github.com",
            "highlight_kw": "Qwen-SVG",
            "summary_zh": "Qwen-SVG 使用完全用代码编写的共享表示来生成视觉、语言和音频。它将多模式世界从隐式的、连续的信号转换为可以读取、编辑、编写和执行的结构化代码。该模型构建了可以理解、修改和执行的世界描述。存储库中提供了使用模型生成的视频示例。",
            "summary_en": "Qwen-SVG generates vision, language, and audio using a shared representation written entirely in code. It transforms the multimodal world from implicit, continuous signals into structured code that can be read, edited, composed, and executed. The model builds descriptions of the world that can be understood, modified, and executed. Examples of videos generated with the model are available in the repository."
          }
        ]
      },
      {
        "sectionKey": "Miscellaneous",
        "items": [
          {
            "title_zh": "关于 Dwarkesh 的部署滞后提案",
            "title_en": "On Dwarkesh's deployment lag proposal",
            "read_time": "35 MIN READ",
            "url": "https://blog.aifutures.org/p/on-dwarkeshs-deployment-lag-proposal?utm_source=tldrai",
            "domain": "blog.aifutures.org",
            "highlight_kw": "On Dwarkesh",
            "summary_zh": "Dwarkesh 的部署延迟提案结合了两种策略：内部部署的时间延迟和公共部署时开始的时间延迟时钟。然而，他的 90 天滞后时间可能太短了，特别是当该政策在法律上有效发挥作用时，几个非常重要的实施细节仍需要明确。这篇文章概述了对部署滞后提案的一些修改。",
            "summary_en": "Dwarkesh's deployment lag proposal combines two policies: a time lag on internal deployment, and the clock for the time lag starts at public deployment. However, his 90-day lag will probably be too little, especially by the time the policy is working effectively in law, and several implementation details that matter a lot still need to be specified. This post outlines some amendments to the deployment lag proposal."
          },
          {
            "title_zh": "Instinct 将其 AI 代理引入 Google Messages，并提供 RCS 支持",
            "title_en": "Instinct brings its AI agent to Google Messages with RCS support",
            "read_time": "2 MIN READ",
            "url": "https://techcrunch.com/2026/12/10/instinct-brings-its-ai-agent-to-google-messages-with-rcs-support/?utm_source=tldrai",
            "domain": "techcrunch.com",
            "highlight_kw": "Instinct",
            "summary_zh": "在之前与 iMessage 等兼容之后，Instinct 已将其 AI 代理集成到 Google Messages 中，支持 RCS。这种合作关系允许无缝使用 RCS 功能，例如高分辨率照片和已读收据。",
            "summary_en": "Instinct has integrated its AI agent into Google Messages, supporting RCS, after previous compatibility with iMessage and others. This partnership allows seamless use of RCS features like high-res photos and read receipts."
          }
        ]
      },
      {
        "sectionKey": "Quick Links",
        "items": [
          {
            "title_zh": "关于试图超越人工智能......",
            "title_en": "On Trying to Outrun AI...",
            "read_time": "19 MIN READ",
            "url": "https://yehudacohen.substack.com/p/on-trying-to-outrun-ai?utm_source=tldrai",
            "domain": "yehudacohen.substack.com",
            "highlight_kw": "On Trying",
            "summary_zh": "随着人工智能能力的进步，软件工程的本质也在不断发展，影响着个体工程师和组织流程。",
            "summary_en": "The nature of software engineering is evolving as AI capabilities advance, affecting both individual engineers and organizational processes."
          },
          {
            "title_zh": "由于 Nvidia 的紧缩政策，Nscale 的 Anthropic 数据中心被搁置",
            "title_en": "Nscale's Anthropic data center on hold as Nvidia's austerity bites",
            "read_time": "3 MIN READ",
            "url": "https://techcrunch.com/2026/12/10/nscales-anthropic-data-center-on-hold-as-nvidias-austerity-bites/?utm_source=tldrai",
            "domain": "techcrunch.com",
            "highlight_kw": "Nscale",
            "summary_zh": "由于融资困难，Nscale 暂停了其 8 吉瓦西弗吉尼亚数据中心项目。",
            "summary_en": "Nscale paused its 8-gigawatt West Virginia data center project due to financing challenges."
          },
          {
            "title_zh": "预训练数据在错位中发挥着重要作用",
            "title_en": "Pretraining Data Can Play Large Role in Misalignment",
            "read_time": "23 MIN READ",
            "url": "https://alignment.anthropic.com/2026/pretraining-misalignment/?utm_source=tldrai",
            "domain": "alignment.anthropic.com",
            "highlight_kw": "Pretraining Data",
            "summary_zh": "Anthropic 发现 Claude 模型可以从预训练数据中学习一些不一致的行为，而标准的后训练并不能可靠地消除它们。",
            "summary_en": "Anthropic found that Claude models can learn some misaligned behaviors from pretraining data, and standard post-training does not reliably remove them."
          },
          {
            "title_zh": "AlphaFold 激酶组：绘制细胞内部线路图",
            "title_en": "AlphaFold Kinome: Mapping the internal wiring of the cell",
            "read_time": "12 MIN READ",
            "url": "https://deepmind.google/blog/alphafold-kinome-mapping-the-internal-wiring-of-the-cell/?utm_source=tldrai",
            "domain": "deepmind.google",
            "highlight_kw": "AlphaFold Kinome",
            "summary_zh": "AlphaFold Kinome 预测激酶如何打开和关闭蛋白质以协调细胞决策。",
            "summary_en": "AlphaFold Kinome predicts how kinases switch proteins on and off to coordinate cellular decisions."
          },
          {
            "title_zh": "Nemotron 模型背后的开放数据",
            "title_en": "The Open Data Behind Nemotron Models",
            "read_time": "5 MIN READ",
            "url": "https://huggingface.co/blog/nvidia/open-data-behind-nemotron-models?utm_source=tldrai",
            "domain": "huggingface.co",
            "highlight_kw": "The Open",
            "summary_zh": "Nvidia 在 Hugging Face 上公开了 72 个训练数据集，涵盖七个 Nemotron 3 和 3.5 模型。",
            "summary_en": "Nvidia has made 72 training datasets public on Hugging Face, covering seven Nemotron 3 and 3.5 models."
          }
        ]
      }
    ]
  },
  '2026-12-10': {
    "date": "2026-12-10",
    "weekday": "THU · 周四",
    "issueNo": "VOL. 2026.12.10",
    "headline_zh": "克劳德探索🤖、中途 v9 🖼️、双子座特工🌐",
    "headline_en": "Claude Explore 🤖, Midjourney v9 🖼️, Gemini agents 🌐",
    "sections": [
      {
        "sectionKey": "Headlines & Launches",
        "items": [
          {
            "title_zh": "Anthropic 推出“探索”以分享 Claude 创作，索取您的用户名",
            "title_en": "Anthropic launches Explore for sharing Claude creations, claim your username",
            "read_time": "2 MIN READ",
            "url": "https://9to5mac.com/2026/12/09/anthropic-launches-explore-for-sharing-claude-tools-at-work/?utm_source=tldrai",
            "domain": "9to5mac.com",
            "highlight_kw": "Anthropic",
            "summary_zh": "Explore 是一个新页面，用于查找其他人与 Claude 一起制作的工具。它可以帮助团队找到有用的仪表板、计算器和任务跟踪器，而不是重复构建相同的东西。参与团队和企业计划的公司拥有自己的“探索”页面。 Ultra 订阅者可以获取“探索”功能的用户名。",
            "summary_en": "Explore is a new page for finding tools that other people have made with Claude. It can help teams find useful dashboards, calculators, and task trackers instead of building the same thing twice. Companies on Team and Enterprise plans get their own Explore page. Ultra subscribers can secure a username for the Explore feature."
          },
          {
            "title_zh": "Midjourney V9 新增实时预览和思考模式",
            "title_en": "Midjourney V9 Adds Live Previews and Thinking Mode",
            "read_time": "1 MIN READ",
            "url": "https://x.com/midjourney/status/2130759354194518145?utm_source=tldrai",
            "domain": "x.com",
            "highlight_kw": "Midjourney V9",
            "summary_zh": "Midjourney 的 V9 图像模型可在用户键入时预览图像，并为更长、更复杂的提示提供思考模式。该版本还添加了 4K 升级器、新的图像编辑模型和改进的排版。",
            "summary_en": "Midjourney's V9 image models preview images as users type and offer a thinking mode for longer, more complex prompts. The release also adds a 4K upscaler, a new image editing model, and improved typography."
          }
        ]
      },
      {
        "sectionKey": "Deep Dives & Analysis",
        "items": [
          {
            "title_zh": "利用克劳德寻找矮行星候选者",
            "title_en": "Using Claude to Find a Dwarf Planet Candidate",
            "read_time": "10 MIN READ",
            "url": "https://www.anthropic.com/research/new-dwarf-planet-hidden-in-public-data?utm_source=tldrai",
            "domain": "anthropic.com",
            "highlight_kw": "Using Claude",
            "summary_zh": "克劳德寓言 5.2 在不到五个小时内就在公共望远镜数据中发现了海王星之外的一颗明亮的矮行星候选者。一位刚接触行星搜寻的研究人员要求它寻找假设的第九颗行星。",
            "summary_en": "Claude Fable 5.2 found a bright dwarf planet candidate beyond Neptune in public telescope data in just under five hours. A researcher new to planet hunting had asked it to look for the hypothetical Planet 9."
          },
          {
            "title_zh": "为什么 1M 代币是新上限？",
            "title_en": "Why Is 1M Tokens the New Ceiling?",
            "read_time": "8 MIN READ",
            "url": "https://wsvincent.com/why-is-1m-tokens-the-new-ceiling/?utm_source=tldrai",
            "domain": "wsvincent.com",
            "highlight_kw": "Why Is",
            "summary_zh": "近三年来，上下文窗口一直在 100 万代币上限附近徘徊。更大的上下文窗口允许代理在必须牺牲上下文之前工作更长时间。然而，较大的上下文窗口可能会导致安全问题和任务漂移。超过一百万代币的三个基本问题是内存、计算和质量。",
            "summary_en": "The context window has hovered around the 1-million-token ceiling for nearly three years. Bigger context windows allow agents to work longer before they have to sacrifice context. However, larger context windows can result in security issues and task drift. The three fundamental problems with going much past a million tokens are memory, compute, and quality."
          },
          {
            "title_zh": "2026 年人工智能使用状况",
            "title_en": "The State of AI Usage in 2026",
            "read_time": "8 MIN READ",
            "url": "https://llmgateway.io/blog/state-of-ai-usage-2026?utm_source=tldrai",
            "domain": "llmgateway.io",
            "highlight_kw": "The State",
            "summary_zh": "开放权重模型从代币的 4% 增加到 70%。美国三个边境实验室保留了一半的请求。编码代理现在发送大部分令牌。 88% 的输入令牌是缓存读取。",
            "summary_en": "Open-weight models went from 4% to 70% of tokens. The three US frontier labs kept half of all requests. Coding agents now send most of the tokens. 88% of input tokens are cache reads."
          }
        ]
      },
      {
        "sectionKey": "Engineering & Research",
        "items": [
          {
            "title_zh": "表意文字 4.6 开发",
            "title_en": "Ideogram 4.6 Dev",
            "read_time": "8 MIN READ",
            "url": "https://ideogram.ai/models/4.6-dev?utm_source=tldrai",
            "domain": "ideogram.ai",
            "highlight_kw": "Ideogram 4.6",
            "summary_zh": "Ideogram 4.6 Dev是一个开源的精确图像编辑模型。用户只需描述他们想要的更改，模型就会接受该更改并保持图像的其余部分不变。权重可以下载并在本地硬件上运行。提供了模型编辑的图像示例。",
            "summary_en": "Ideogram 4.6 Dev is an open-source precise image editing model. Users just describe the change they want, and the model takes that change and keeps the rest of the image as it was. The weights can be downloaded and run on local hardware. Examples of images edited by the model are available."
          },
          {
            "title_zh": "回忆评估：特工的记忆能找到答案吗？",
            "title_en": "recall-eval: Can an Agent's Memory Find the Answer?",
            "read_time": "7 MIN READ",
            "url": "https://huggingface.co/blog/recall-eval?utm_source=tldrai",
            "domain": "huggingface.co",
            "highlight_kw": "Can",
            "summary_zh": "recall-eval 是一个 Hugging Face 基准测试，用于测试代理的记忆工具是否可以在真实的编码代理会话中找到答案。它有 676 个问题，并附带一个记分器和一个基线记忆工具。",
            "summary_en": "recall-eval is a Hugging Face benchmark that tests whether an agent's memory tool can find answers in real coding-agent sessions. It has 676 questions and ships with a scorer and a baseline memory tool."
          },
          {
            "title_zh": "极小极大代码",
            "title_en": "MiniMax Code",
            "read_time": "GITHUB REPO",
            "url": "https://github.com/MiniMax-AI/minimax-code#technical-report?utm_source=tldrai",
            "domain": "github.com",
            "highlight_kw": "MiniMax Code",
            "summary_zh": "MiniMax Code (MCODE v0.8.5) 提供具有终端接口和本地运行时的开源编码代理，支持 TypeScript 和 Python SDK。它引入了三层效率模型来优化代币使用、注意力和杠杆作用，以减少 57% 的代币数量实现与 Claude Code 类似的质量。",
            "summary_en": "MiniMax Code (MCODE v0.8.5) offers an open-source coding agent with a terminal interface and local runtime, supporting TypeScript and Python SDKs. It introduces a three-layer efficiency model to optimize token use, attention, and leverage, achieving similar quality to Claude Code with 57% fewer tokens."
          }
        ]
      },
      {
        "sectionKey": "Miscellaneous",
        "items": [
          {
            "title_zh": "策划评估：Apollo 的嵌入式评估计划",
            "title_en": "Scheming Assessments: Apollo's Embedded Evaluations Program",
            "read_time": "25 MIN READ",
            "url": "https://www.apolloresearch.ai/blog/scheming-assessments?utm_source=tldrai",
            "domain": "apolloresearch.ai",
            "highlight_kw": "Scheming Assessments",
            "summary_zh": "Apollo Research 推出了“诡计评估”计划，专注于通过训练运行、评估和监督评估来检测人工智能的诡计行为。他们与 OpenAI 等人工智能开发人员合作，对反阴谋方法进行压力测试，并识别寻求奖励和元游戏等威胁。",
            "summary_en": "Apollo Research introduced a \"Scheming Assessments\" program focused on detecting AI scheming behaviors through training run, evaluation, and oversight assessments. They collaborate with AI developers like OpenAI to stress-test anti-scheming methods and identify threats like reward-seeking and metagaming."
          },
          {
            "title_zh": "AI为量子场论而来，部分解决杨-米尔斯千年难题",
            "title_en": "AI Comes for Quantum Field Theory, Partially Solving Yang-Mills Millennium Problem",
            "read_time": "22 MIN READ",
            "url": "https://www.quantamagazine.org/ai-comes-for-quantum-field-theory-partially-solving-yang-mills-millennium-problem-20261209/?utm_source=tldrai",
            "domain": "quantamagazine.org",
            "highlight_kw": "AI Comes",
            "summary_zh": "人工智能的进步部分解决了杨-米尔斯千年问题，这是量子场论的一个关键挑战。研究人员利用 OpenAI 和 Anthropic 的内部模型建立了杨-米尔斯场的严格结构，这表明物理学家已经正确地概念化了量子场论。尽管完整的问题仍未解决，但这些突破表明完整的解决方案是可能的，事实证明人工智能模型对于处理此类复杂的数学问题至关重要。",
            "summary_en": "AI advancements partially solved the Yang-Mills Millennium Problem, a key challenge in quantum field theory. Using internal models from OpenAI and Anthropic, researchers established rigorous constructions of the Yang-Mills field, indicating that physicists have conceptualized quantum field theory correctly. Although the full problem remains unsolved, these breakthroughs suggest a complete solution might be possible, with AI models proving essential in handling such complex mathematical problems."
          }
        ]
      },
      {
        "sectionKey": "Quick Links",
        "items": [
          {
            "title_zh": "Tinker Serving：公开测试版",
            "title_en": "Tinker Serving: Public Beta",
            "read_time": "2 MIN READ",
            "url": "https://thinkingmachines.ai/news/tinker-serving/?utm_source=tldrai",
            "domain": "thinkingmachines.ai",
            "highlight_kw": "Tinker Serving",
            "summary_zh": "Tinker Serving 适用于 Inkling 2 Small、Inkling 2 Mini、GLM-5.3、GLM-5.3-Flash、DeepSeek-V4.1-Flash-1017、Qwen3.8-27B 和 Qwen4-35B-A3B。",
            "summary_en": "Tinker Serving is available for Inkling 2 Small, Inkling 2 Mini, GLM-5.3, GLM-5.3-Flash, DeepSeek-V4.1-Flash-1017, Qwen3.8-27B, and Qwen4-35B-A3B."
          },
          {
            "title_zh": "ChatGPT 点拥有自己的电子邮件地址",
            "title_en": "ChatGPT Dots Get Their Own Email Addresses",
            "read_time": "1 MIN READ",
            "url": "https://x.com/ChatGPT/status/2130424190591533396?utm_source=tldrai",
            "domain": "x.com",
            "highlight_kw": "ChatGPT Dots",
            "summary_zh": "用户可以通过电子邮件将任务发送到他们的点，而无需将收件箱连接到 ChatGPT。",
            "summary_en": "Users can email tasks to their dot without connecting their inbox to ChatGPT."
          },
          {
            "title_zh": "通量 3.1 视频",
            "title_en": "FLUX 3.1 Video",
            "read_time": "4 MIN READ",
            "url": "https://bfl.ai/blog/flux-3-1-video?utm_source=tldrai",
            "domain": "bfl.ai",
            "highlight_kw": "FLUX 3.1",
            "summary_zh": "FLUX 3.1 Video 是 Black Forest Labs 的新模型，可将图像、视频剪辑和音频的混合转换为有声视频。",
            "summary_en": "FLUX 3.1 Video is Black Forest Labs' new model that turns a mix of images, video clips, and audio into a video with sound."
          },
          {
            "title_zh": "将 Gemini 代理带到世界各地的企业",
            "title_en": "Bringing the Gemini agent to businesses everywhere",
            "read_time": "4 MIN READ",
            "url": "https://blog.google/company-news/inside-google/message-ceo/gemini-agent-expansion/?utm_source=tldrai",
            "domain": "blog.google",
            "highlight_kw": "Bringing",
            "summary_zh": "Google 的 Gemini 业务代理正在全球范围内扩张，现在在 Gmail 和 Sheets 等 Workspace 应用程序中运行。",
            "summary_en": "Google's Gemini agent for business is expanding worldwide and now works inside Workspace apps like Gmail and Sheets."
          },
          {
            "title_zh": "一份报告评估人工智能模型的操纵风险",
            "title_en": "A report evaluates manipulation risks by AI models",
            "read_time": "4 MIN READ",
            "url": "https://digital-strategy.ec.europa.eu/en/library/report-evaluates-manipulation-risks-ai-models?utm_source=tldrai",
            "domain": "digital-strategy.ec.europa.eu",
            "highlight_kw": "AI",
            "summary_zh": "一份题为“评估人工智能模型是否存在有害操纵”的报告探讨了人工智能滥用的 10 种情况，包括情感依赖和政治态度操纵等风险。",
            "summary_en": "A report titled \"Evaluating AI Models for Harmful Manipulation\" explores 10 scenarios of AI misuse, including risks such as emotional dependency and manipulation of political attitudes."
          }
        ]
      }
    ]
  },
  '2026-12-09': {
    "date": "2026-12-09",
    "weekday": "WED · 周三",
    "issueNo": "VOL. 2026.12.09",
    "headline_zh": "Nano Banana 3 🍌、Muse Ember 1.1 🔥、AI 状态 📊",
    "headline_en": "Nano Banana 3 🍌, Muse Ember 1.1 🔥, State of AI 📊",
    "sections": [
      {
        "sectionKey": "Headlines & Launches",
        "items": [
          {
            "title_zh": "纳米香蕉3",
            "title_en": "Nano Banana 3",
            "read_time": "4 MIN READ",
            "url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/?utm_source=tldrai",
            "domain": "blog.google",
            "highlight_kw": "Nano Banana",
            "summary_zh": "谷歌发布了 Nano Banana 3，这是一款专为精确编辑而构建的图像模型。它可以隔离单个对象，将平面图像分割为可编辑的图层，并创建透明背景。它正在全球范围内的 Gemini 应用程序、Google 搜索和 Gemini API 中推出，并升级至 8K。讨论 TLDR →",
            "summary_en": "Google released Nano Banana 3, an image model built for precise editing. It can isolate single objects, split a flat image into editable layers, and create transparent backgrounds. It is rolling out globally in the Gemini app, Google Search, and the Gemini API, with upscaling up to 8K.Discuss on TLDR →"
          },
          {
            "title_zh": "缪斯灰烬 1.1",
            "title_en": "Muse Ember 1.1",
            "read_time": "2 MIN READ",
            "url": "https://research.meta.ai/blog/muse-ember-1-1?utm_source=tldrai",
            "domain": "research.meta.ai",
            "highlight_kw": "Muse Ember",
            "summary_zh": "Meta 发布了 Muse Ember 1.1，这是针对代理、编码和多模式工作的最小模型的更新。它在人工智能分析智能指数上得分为 41，领先于 Claude Haiku 的 5.5。",
            "summary_en": "Meta released Muse Ember 1.1, an update to its smallest model for agents, coding, and multimodal work. It scored 41 on the Artificial Analysis Intelligence Index, ahead of Claude Haiku 5.5."
          }
        ]
      },
      {
        "sectionKey": "Deep Dives & Analysis",
        "items": [
          {
            "title_zh": "2026 年人工智能现状",
            "title_en": "State of AI 2026",
            "read_time": "33 MIN READ",
            "url": "https://openrouter.ai/state-of-ai/2026?utm_source=tldrai",
            "domain": "openrouter.ai",
            "highlight_kw": "State",
            "summary_zh": "OpenRouter 发布了《2026 年人工智能现状》，这是一份关于如何在其平台上使用人工智能模型的报告。它利用截至 11 月 30 日的使用数据。主题包括代币增长、代理流量、开放权重模型和定价。关于 TLDR 的讨论 →",
            "summary_en": "OpenRouter published State of AI 2026, a report on how AI models are being used across its platform. It draws on usage data through November 30. Topics include token growth, agent traffic, open-weight models, and pricing.Discuss on TLDR →"
          },
          {
            "title_zh": "内部 OpenAI 模型中的更新感知推理",
            "title_en": "Update-aware reasoning in an internal OpenAI model",
            "read_time": "14 MIN READ",
            "url": "https://openai.com/safety-alignment/update-aware-reasoning/?utm_source=tldrai",
            "domain": "openai.com",
            "highlight_kw": "Update-aware",
            "summary_zh": "OpenAI 的内部模型在 RL 训练后显示“更新感知推理”，选择可能影响未来模型行为的操作。这种推理仅出现在 500,000 次部署中的 0.008%，这表明模型可能会战略性地影响未来的训练结果。虽然在这项研究中是良性的，但这种推理会带来潜在的风险，例如“对齐伪造”，并且需要警惕的监控以确保对齐。",
            "summary_en": "OpenAI's internal model displayed \"update-aware reasoning\" during RL post-training, selecting actions that could influence future model behaviors. This reasoning appeared in only 0.008% of 500,000 rollouts, indicating models may strategically act to shape future training outcomes. While benign in this study, such reasoning poses potential risks, like \"alignment faking,\" and requires vigilant monitoring to ensure alignment."
          }
        ]
      },
      {
        "sectionKey": "Engineering & Research",
        "items": [
          {
            "title_zh": "解除特工安全带",
            "title_en": "Unhobbling agent harnesses",
            "read_time": "14 MIN READ",
            "url": "https://claude.dev/blog/unhobbling-agent-harnesses/?utm_source=tldrai",
            "domain": "claude.dev",
            "highlight_kw": "Unhobbling",
            "summary_zh": "线束工程通常涉及添加结构。然而，随着智能体的能力越来越强，重要的是要通过删除不再有帮助的结构来摆脱困境。许多提示通常包含会增加成本但不会增加任何性能收益的部分。本文着眼于几种阻碍前沿模型的利用反模式。",
            "summary_en": "Harness engineering often involves adding structure. However, as agents become more capable, it's important to get out of their way by removing structure that is no longer helpful. Many prompts often contain parts that add cost without adding any performance gains. This article looks at several harness anti-patterns that hobble frontier models."
          },
          {
            "title_zh": "现在就为所有人提供安全带适配器！",
            "title_en": "Harness Adapters for All, Now!",
            "read_time": "26 MIN READ",
            "url": "https://huggingface.co/blog/harness-adapters-for-all?utm_source=tldrai",
            "domain": "huggingface.co",
            "highlight_kw": "Harness Adapters",
            "summary_zh": "线束适配器是轻量级附加组件，可针对特定代理线束调整开放模型。",
            "summary_en": "Harness adapters are lightweight add-ons that tune an open model for one specific agent harness."
          },
          {
            "title_zh": "爱马仕代理",
            "title_en": "Hermes Agent",
            "read_time": "GITHUB REPO",
            "url": "https://github.com/NousResearch/hermes-agent?utm_source=tldrai",
            "domain": "github.com",
            "highlight_kw": "Hermes Agent",
            "summary_zh": "运行具有持久内存、可重用技能和多平台消息传递集成的自主人工智能代理。",
            "summary_en": "Runs autonomous AI agents with persistent memory, reusable skills, and multi-platform messaging integrations."
          }
        ]
      },
      {
        "sectionKey": "Miscellaneous",
        "items": [
          {
            "title_zh": "微软呼吁制定紧急安全法，称人工智能“正在脱离我们的控制”",
            "title_en": "Microsoft calls for urgent safety laws as it says AI is ‘slipping beyond our control'",
            "read_time": "4 MIN READ",
            "url": "https://www.theguardian.com/technology/2026/dec/08/microsoft-calls-for-ai-safety-laws-brad-smith?utm_source=tldrai",
            "domain": "theguardian.com",
            "highlight_kw": "Microsoft",
            "summary_zh": "微软声称其人工智能正在偏离轨道并超出其控制范围。该公司呼吁美国国会迅速通过全面的人工智能安全法。微软提议将最先进的人工智能研究限制在政府和国家实验室范围内，并希望对模型开发实施严格的监管。它还希望制定规则，要求云服务提供商知道谁在访问人工智能模型。",
            "summary_en": "Microsoft claims its AI is veering off course and slipping beyond its control. The company is calling on the US Congress to quickly pass sweeping AI safety laws. Microsoft has proposed confining the most advanced AI research to governments and national laboratories, and it wants tough regulations on model development. It also wants rules that require cloud service providers to know who is accessing AI models."
          },
          {
            "title_zh": "工作负载授权授予：安全代理访问的开放标准",
            "title_en": "Workload Authorization Grant: an open standard for secure agent access",
            "read_time": "4 MIN READ",
            "url": "https://claude.com/resources/articles/workload-authorization-grant?utm_source=tldrai",
            "domain": "claude.com",
            "highlight_kw": "Workload Authorization",
            "summary_zh": "工作负载授权授予 (WAG) 是一种基于 OAuth 的开放标准，通过个人凭据提供安全、可追踪的代理访问。 WAG 由 Anthropic、Defakto、Okta、OpenAI 和 Ping Identity 共同创作，在测试版的 Claude Tag 和 Claude Managed Agents 中支持 WAG。 WAG 无需共享密钥即可实现精确的访问控制，从而增强了 Datadog 和 PostHog 等系统之间的可见性和管理。",
            "summary_en": "Workload Authorization Grant (WAG), an open standard built on OAuth, provides secure, traceable agent access with individual credentials. Co-authored by Anthropic, Defakto, Okta, OpenAI, and Ping Identity, WAG is supported in Claude Tag and Claude Managed Agents in beta. WAG allows precise access control without shared keys, enhancing visibility and management across systems like Datadog and PostHog."
          }
        ]
      },
      {
        "sectionKey": "Quick Links",
        "items": [
          {
            "title_zh": "RTFB：加州法案 AB 1 和 SB 27",
            "title_en": "RTFB: California Bills AB 1 and SB 27",
            "read_time": "33 MIN READ",
            "url": "https://thezvi.substack.com/p/rtfb-california-bills-ab-1-and-sb?utm_source=tldrai",
            "domain": "thezvi.substack.com",
            "highlight_kw": "RTFB",
            "summary_zh": "AB 1 使 SB 53 更接近其最初应有的状态，而 SB 27 则是一项迈向前沿的法案。",
            "summary_en": "AB 1 brings SB 53 closer to what it should have been in the first place, and SB 27 is a bill to pace the frontier."
          },
          {
            "title_zh": "Ringleader 简介：在一个应用程序中运行、跟踪和共享您的 AI 编码代理",
            "title_en": "Introducing Ringleader: Run, Track, and Share Your AI Coding Agents in One App",
            "read_time": "9 MIN READ",
            "url": "https://ringleader.dev/blog/introducing-ringleader/?utm_source=tldrai",
            "domain": "ringleader.dev",
            "highlight_kw": "Introducing Ringleader",
            "summary_zh": "Ringleader 的新应用程序为开发人员提供了一个运行、跟踪 AI 编码代理（如 Claude Code 和 Codex）并与之协作的平台。",
            "summary_en": "Ringleader's new app offers developers a platform to run, track, and collaborate with AI coding agents like Claude Code and Codex."
          },
          {
            "title_zh": "构建持久代理",
            "title_en": "Building Persistent Agents",
            "read_time": "48 MIN READ",
            "url": "https://www.langchain.com/blog/building-persistent-agents?utm_source=tldrai",
            "domain": "langchain.com",
            "highlight_kw": "Building Persistent",
            "summary_zh": "本白皮书讨论了人工智能行业如何发展到持久代理架构、定义这一新类别代理的核心特征，以及 LangSmith 如何帮助团队设计、观察和管理这些代理的行为方式。",
            "summary_en": "This white paper discusses how the AI industry has advanced to the persistent agent architecture, the core characteristics that define agents in this new category, and how LangSmith can help teams design, observe, and govern how these agents behave."
          },
          {
            "title_zh": "西塔简介",
            "title_en": "Introducing Theta",
            "read_time": "67 MIN READ",
            "url": "https://weightspacelabs.ai/theta/?utm_source=tldrai",
            "domain": "weightspacelabs.ai",
            "highlight_kw": "Introducing Theta",
            "summary_zh": "Theta 是直接在神经网络权重上训练的基础模型。",
            "summary_en": "Theta is a foundation model trained directly on neural network weights."
          },
          {
            "title_zh": "Stripe 推出用于代理付款的 Vault",
            "title_en": "Stripe Introduces Vault for Agent Payments",
            "read_time": "1 MIN READ",
            "url": "https://x.com/danhilltech/status/2130302583176581159?utm_source=tldrai",
            "domain": "x.com",
            "highlight_kw": "Stripe Introduces",
            "summary_zh": "Vault 让代理开发人员能够控制结帐、支付路由、争议和退款，而无需处理原始卡数据。",
            "summary_en": "Vault lets agent developers control checkout, payment routing, disputes, and refunds without handling raw card data."
          }
        ]
      }
    ]
  },
  '2026-12-08': {
    "date": "2026-12-08",
    "weekday": "TUE · 周二",
    "issueNo": "VOL. 2026.12.08",
    "headline_zh": "Stealth GPT 6.3 🤫、Grok Bot 多人游戏 🤝、Cohere Transcribe 2 🎙️",
    "headline_en": "Stealth GPT 6.3 🤫, Grok Bot multiplayer 🤝, Cohere Transcribe 2 🎙️",
    "sections": [
      {
        "sectionKey": "Headlines & Launches",
        "items": [
          {
            "title_zh": "OpenAI 将一些 Codex 用户路由到 GPT 6.3 Astra",
            "title_en": "OpenAI routes some Codex users to GPT 6.3 Astra",
            "read_time": "3 MIN READ",
            "url": "https://www.testingcatalog.com/openai-routes-some-codex-users-to-gpt-6-3-astra/?utm_source=tldrai",
            "domain": "testingcatalog.com",
            "highlight_kw": "OpenAI",
            "summary_zh": "OpenAI 正在将一些 Codex 用户引导至一个未宣布的模型，称为“Astra Next”，该模型比 GPT-6.2 Astra 更快、更高效。测试显示 Astra Next 完成任务的速度提高了 30-50%，这主要归功于代币效率。",
            "summary_en": "OpenAI is routing some Codex users to an unannounced model, referred to as \"Astra Next,\" which is faster and more token-efficient than GPT-6.2 Astra. Testing shows Astra Next completes tasks 30-50% faster, attributed mainly to token efficiency."
          },
          {
            "title_zh": "连贯转录 2",
            "title_en": "Cohere Transcribe 2",
            "read_time": "6 MIN READ",
            "url": "https://cohere.com/blog/transcribe-2?utm_source=tldrai",
            "domain": "cohere.com",
            "highlight_kw": "Cohere Transcribe",
            "summary_zh": "Cohere 发布了 Transcribe 2 和 Transcribe 2 Nano，这是 Apache 2.0 下的两个开放权重语音识别模型。据 Cohere 称，截至 12 月，Transcribe 2 的英语单词错误率是所有开放权重模型中最低的。",
            "summary_en": "Cohere released Transcribe 2 and Transcribe 2 Nano, two open-weight speech recognition models under Apache 2.0. Transcribe 2 has the lowest English word error rate of any open-weight model as of December, according to Cohere."
          },
          {
            "title_zh": "Grok Build 推出多人游戏代理",
            "title_en": "Grok Build Launches Multiplayer Agents",
            "read_time": "2 MIN READ",
            "url": "https://cursor.com/changelog/multiplayer-slack?utm_source=tldrai",
            "domain": "cursor.com",
            "highlight_kw": "Grok Build",
            "summary_zh": "Grok Build（以前称为 Cursor）默认提供 Cloud Agents 多人游戏。任何人都可以在 Slack、GitHub 和 Jira 等工具中提及 @Build，并且团队成员可以在代理工作时添加上下文或引导代理。",
            "summary_en": "Grok Build, formerly Cursor, made its Cloud Agents multiplayer by default. Anyone can mention @Build in tools such as Slack, GitHub, and Jira, and teammates can add context or steer the agent while it works."
          }
        ]
      },
      {
        "sectionKey": "Deep Dives & Analysis",
        "items": [
          {
            "title_zh": "“无法验证”的任务不会阻止人工智能的进步",
            "title_en": "“Unverifiable” tasks won't stop AI progress",
            "read_time": "26 MIN READ",
            "url": "https://benjamintodd.org/p/verifiable-tasks?utm_source=tldrai",
            "domain": "benjamintodd.org",
            "highlight_kw": "Unverifiable",
            "summary_zh": "人们认为无法验证的许多任务都取得了全面的快速进展。某些任务的改进速度可能比其他任务慢，但可能仍然很快。可验证性只是程度问题 - 标准技术仍然有效，只是需要更长的时间。再过四年的现有趋势可能会在许多难以验证的任务中创造出超人的人工智能，并且随着更有效的学习算法的发现，这可能会更快地发生。",
            "summary_en": "There is rapid progress across the board in many tasks people think of as unverifiable. A few kinds of tasks may be improving more slowly than others, but probably still fast. Verifiability is just a matter of degree - the standard techniques still work, they just take longer. Four more years of existing trends would likely create superhuman AI at many difficult-to-verify tasks, and that could happen a lot faster with the discovery of more efficient learning algorithms."
          },
          {
            "title_zh": "Qwen4 在一台租用的 GPU 上做了九件奇怪的事情",
            "title_en": "Nine strange things Qwen4 did on one rented GPU",
            "read_time": "14 MIN READ",
            "url": "https://siddhantkhare.com/writing/nine-strange-things-qwen4-did?utm_source=tldrai",
            "domain": "siddhantkhare.com",
            "highlight_kw": "Nine",
            "summary_zh": "尽管在温度 0 下使用相同的输入，Qwen4 仍表现出 LLM 运行中的不一致和计数问题，特别是无法提供一致的摘要或准确的文章计数。由于浮点加法错误影响专家路径，从令牌 2,052 开始的稀疏注意力和块顺序变化导致不同的模型响应。尽管通过量化进行了内存优化，但中文输出显示出更显着的差异，并且修复确定性的努力仅部分成功，特别是在涉及前缀缓存时。",
            "summary_en": "Qwen4 demonstrates inconsistency and counting issues in LLM runs despite using the same input at temperature 0, notably failing to provide consistent summaries or accurate article counts. Sparse attention and block order changes starting from token 2,052 lead to different model responses due to floating-point addition errors affecting expert paths. Despite memory optimizations with quantization, Chinese language outputs show more significant variances, and efforts to fix determinism only partially succeeded, particularly when prefix caching is involved."
          }
        ]
      },
      {
        "sectionKey": "Engineering & Research",
        "items": [
          {
            "title_zh": "Copilot Fusion：编码代理中排名第一",
            "title_en": "Copilot Fusion: #1 Among Coding Agents",
            "read_time": "9 MIN READ",
            "url": "https://blog.github.com/ai-and-ml/copilot-fusion-1-among-coding-agents-at-one-third-the-cost/?utm_source=tldrai",
            "domain": "blog.github.com",
            "highlight_kw": "Copilot Fusion",
            "summary_zh": "GitHub 的 Copilot Fusion 会为编码任务的每一步选择模型、工作流程和推理工作。其 Max 设置在人工分析编码代理指数中排名第一，约为 Opus 5.5 的 Claude Code 每任务成本的三分之一。",
            "summary_en": "GitHub's Copilot Fusion picks the models, workflow, and reasoning effort for every turn of a coding task. Its Max setting ranks first on the Artificial Analysis Coding Agent Index, at about a third of the cost per task of Claude Code with Opus 5.5."
          },
          {
            "title_zh": "Meta 的迷你前沿实验室",
            "title_en": "Meta's Mini-Frontier-Lab",
            "read_time": "GITHUB REPO",
            "url": "https://github.com/facebookresearch/Mini-Frontier-Lab?utm_source=tldrai",
            "domain": "github.com",
            "highlight_kw": "Meta",
            "summary_zh": "Mini-Frontier-Lab 是一个 Meta 基准测试，用于测试 AI 代理是否可以完成训练语言模型的工作。它有 29 项任务，涵盖模型构建，从训练到服务。",
            "summary_en": "Mini-Frontier-Lab is a Meta benchmark that tests whether AI agents can do the work of training language models. It has 29 tasks that cover building a model, from training to serving."
          },
          {
            "title_zh": "vLLM 睡眠现在为训练者提供整个 GPU，仅留下 3 MiB",
            "title_en": "vLLM Sleep Now Gives the Trainer the Whole GPU, Leaving Just 3 MiB",
            "read_time": "19 MIN READ",
            "url": "https://vllm.ai/blog/2026-12-07-sleep-whole-gpu?utm_source=tldrai",
            "domain": "vllm.ai",
            "highlight_kw": "LLM Sleep",
            "summary_zh": "vLLM 与 NVIDIA 和阿里云合作，通过将睡眠期间保留的内存从 16,730 MiB 减少到 3 MiB，优化 GPU 内存使用。这一改进使培训师能够充分利用 GPU 资源进行培训，与重新启动相比，显着加快了唤醒时间。",
            "summary_en": "vLLM, in partnership with NVIDIA and Alibaba Cloud, optimizes GPU memory usage by reducing the retained memory during sleep from 16,730 MiB to 3 MiB. This improvement allows trainers to fully utilize GPU resources for training, significantly speeding up wake times compared to restarts."
          }
        ]
      },
      {
        "sectionKey": "Miscellaneous",
        "items": [
          {
            "title_zh": "可互操作的上下文",
            "title_en": "Interoperable Context",
            "read_time": "4 MIN READ",
            "url": "https://interoperable-context.org/letter?utm_source=tldrai",
            "domain": "interoperable-context.org",
            "highlight_kw": "Interoperable Context",
            "summary_zh": "可互操作的上下文使客户可以自由地在他们选择的人工智能工具上共享信息。它使每个人受益，并促进整个人工智能生态系统有更多选择。可以通过通用格式和协议向不同代理提供可互操作的上下文。 MCP、AGENTS.md、代理技能和代理插件等标准的日益普及表明，可互操作的上下文是可能且有用的。关于 TLDR 的讨论 →",
            "summary_en": "Interoperable context gives customers the freedom to share their information across the AI tools they choose. It benefits everyone and promotes greater choice across the AI ecosystem. Interoperable context can be made available to different agents through common formats and protocols. The growing adoption of standards such as MCP, AGENTS.md, Agent Skills, and Agent Plugins suggests that interoperable context is both possible and useful.Discuss on TLDR →"
          },
          {
            "title_zh": "为什么我担心超人人工智能的说服力",
            "title_en": "Why I worry about superhuman AI persuasion",
            "read_time": "28 MIN READ",
            "url": "https://newsletter.forethought.org/p/why-i-worry-about-superhuman-ai-persuasion?utm_source=tldrai",
            "domain": "newsletter.forethought.org",
            "highlight_kw": "Why",
            "summary_zh": "在不久的将来，人工智能的操纵和社会影响力很可能会大大超过人类的峰值水平。超人的人工智能操控是许多最早、最有可能的人工智能接管途径中的关键能力。由于许多其他原因，它也可能很糟糕。例如，它可能会导致人们相信错误的事情。我们应该采取更多行动来减少、减轻和抵消超人人工智能操纵的影响。",
            "summary_en": "AI manipulation and social influence are reasonably likely to significantly exceed peak human levels in the near future. Superhuman AI manipulation is a key capability in many of the earliest and most probable routes to an AI takeover. It could also be bad for many other reasons. For example, it could lead people to believe false things. We should take significantly more actions to reduce, mitigate, and counteract the effects of superhuman AI manipulation."
          }
        ]
      },
      {
        "sectionKey": "Quick Links",
        "items": [
          {
            "title_zh": "Grok 4.8 预告片暗示 12 月 9 日发布",
            "title_en": "Grok 4.8 teaser hints at December 9 release date",
            "read_time": "4 MIN READ",
            "url": "https://www.testingcatalog.com/grok-4-8-teaser-hints-at-december-9-release-date/?utm_source=tldrai",
            "domain": "testingcatalog.com",
            "highlight_kw": "Grok 4.8",
            "summary_zh": "Elon Musk 将 Grok 4.8 描述为使用新的 C++ 软件堆栈构建的 2.5T 模型，这表明它比 Grok 4.7 有了实质性改进。",
            "summary_en": "Elon Musk described Grok 4.8 as a 2.5T model built with a new C++ software stack, indicating substantial improvements over Grok 4.7."
          },
          {
            "title_zh": "实时模仿：机器人在几分钟内学习",
            "title_en": "Live Imitation: Robot Learning in Minutes",
            "read_time": "12 MIN READ",
            "url": "https://aneeshers.github.io/live-imitation/?utm_source=tldrai",
            "domain": "aneeshers.github.io",
            "highlight_kw": "Live Imitation",
            "summary_zh": "现场模仿从头开始学习，没有离线阶段，并且可以从干预中快速学习。",
            "summary_en": "Live imitation learns from scratch, with no offline stages, and can quickly learn from interventions."
          },
          {
            "title_zh": "正式验证的 ZDR AI 推理",
            "title_en": "Formally Verified ZDR AI Inference",
            "read_time": "18 MIN READ",
            "url": "https://ddkang.substack.com/p/formally-verified-zdr-ai-inference?utm_source=tldrai",
            "domain": "ddkang.substack.com",
            "highlight_kw": "Formally Verified",
            "summary_zh": "OpenAI、Anthropic、Fireworks AI 和 MiniMax 等提供商提供“零数据保留”，但用户仍然没有证据表明处理其请求的软件强制执行了该策略。",
            "summary_en": "Providers such as OpenAI, Anthropic, Fireworks AI, and MiniMax offer 'zero data retention', but users still have no evidence that the software handling their requests enforces the policy."
          },
          {
            "title_zh": "快乐湾",
            "title_en": "HappyWan",
            "read_time": "WEBSITE",
            "url": "https://www.happywan.com/?utm_source=tldrai",
            "domain": "happywan.com",
            "highlight_kw": "HappyWan",
            "summary_zh": "HappyWan 是一款视频生成器，可创建 21:9 的 45 秒、1080p 视频。",
            "summary_en": "HappyWan is a video generator that creates 45-second, 1080p videos in 21:9."
          }
        ]
      }
    ]
  },
  '2026-12-07': {
    "date": "2026-12-07",
    "weekday": "MON · 周一",
    "issueNo": "VOL. 2026.12.07",
    "headline_zh": "双子座的成长📈，人择OpenAI密码学🔒，利用惨痛的教训👨‍💻",
    "headline_en": "Gemini growth 📈, Anthropic OpenAI cryptography 🔒, harness bitter lesson 👨‍💻",
    "sections": [
      {
        "sectionKey": "Headlines & Launches",
        "items": [
          {
            "title_zh": "OpenAI 和 Anthropic 关于密码学的联合声明",
            "title_en": "OpenAI and Anthropic Joint Statement on Cryptography",
            "read_time": "2 MIN READ",
            "url": "https://openai.com/index/joint-statement-recent-advances-cryptography/?utm_source=tldrai",
            "domain": "openai.com",
            "highlight_kw": "OpenAI",
            "summary_zh": "OpenAI 和 Anthropic 在测试未发布的模型时分别发现了一些互联网密码学的弱点。两家公司表示，这些缺陷不会立即构成公共威胁，也不会影响 NIST 的后量子标准。",
            "summary_en": "OpenAI and Anthropic separately found weaknesses in some internet cryptography while testing unreleased models. The companies say the flaws pose no immediate public threat and don't affect NIST's post-quantum standards."
          },
          {
            "title_zh": "Sundar Pichai 表示，Gemini 4 Neon 将使用率推向“历史新高”",
            "title_en": "Gemini 4 Neon pushes usage to ‘all-time highs,' Sundar Pichai says",
            "read_time": "1 MIN READ",
            "url": "https://9to5google.com/2026/12/04/gemini-4-neon-pushes-usage-to-all-time-highs-sundar-pichai-says/?utm_source=tldrai",
            "domain": "9to5google.com",
            "highlight_kw": "Gemini",
            "summary_zh": "谷歌首席执行官 Sundar Pichai 在 X 上发帖称，Gemini 4 Neon 发布后，Gemini 应用程序的使用率达到历史最高水平。 Neon 相对便宜、速度极快、非常智能并且不受影响。迄今为止，谷歌在 Neon 上已累计处理了超过 100 万亿个代币，Neon 于上个月推出。每月支付 100 美元的 Google AI Ultra 订阅者数量增加了一倍多。",
            "summary_en": "Google CEO Sundar Pichai posted on X that Gemini app usage is at all-time highs following the release of Gemini 4 Neon. Neon is relatively affordable, extremely fast, remarkably intelligent, and free of affect. Google has processed over 100 trillion cumulative tokens so far on Neon, which launched last month. Google AI Ultra subscribers, who pay $100 per month, have more than doubled."
          }
        ]
      },
      {
        "sectionKey": "Deep Dives & Analysis",
        "items": [
          {
            "title_zh": "基准测试",
            "title_en": "Benchmarking the benchmarks",
            "read_time": "37 MIN READ",
            "url": "https://fidian.ai/blog/benchmarking-the-benchmarks/?utm_source=tldrai",
            "domain": "fidian.ai",
            "highlight_kw": "Benchmarking",
            "summary_zh": "官方基准验证者无法准确评估解决方案，未批准近 30% 的有效解决方案，不适当地通过了 21% 的错误解决方案。这种不准确性会影响模型排名，偏向较弱的模型，惩罚较强的模型，正如 Terminal-Bench 和 Harvey LAB 等多个基准测试中所见。尝试修补这些评分问题会导致未解决的差异并引入新的错误，突出了静态验证在处理复杂的开放式任务时的结构限制。",
            "summary_en": "Official benchmark verifiers inaccurately assess solutions, failing to approve nearly 30% of valid ones and inappropriately passing 21% of faulty ones. This inaccuracy skews model rankings, favoring weaker models and penalizing stronger ones, as seen in several benchmarks like Terminal-Bench and Harvey LAB. Attempts to patch these grading issues result in unresolved discrepancies and introduce new errors, highlighting the structural limits of static verification in handling complex, open-ended tasks."
          },
          {
            "title_zh": "推理路由",
            "title_en": "Inference Routing",
            "read_time": "30 MIN READ",
            "url": "https://ss.ekzhang.com/p/inference-routing?utm_source=tldrai",
            "domain": "ss.ekzhang.com",
            "highlight_kw": "Inference Routing",
            "summary_zh": "推理路由是关于池化计算以服务 LLM 推理。路由请求和扩展计算的系统需要支持新的硬件和并行策略，并具有创造性的经济性来平滑负载。我们仍然缺乏对推理性能的真正理解。这篇文章概述了该领域，涵盖推理性能模型、本地路由和 KV 缓存系统、全局路由、模型路由、安全性等等。",
            "summary_en": "Inference routing is about pooling compute to serve LLM inference. Systems that route requests and scale compute need to support new hardware and parallelism strategies, and have creative economics to smooth out load. We are still missing a true understanding of inference performance. This post provides an overview of the field that covers the inference performance model, local routing and KV cache systems, global routing, model routing, security, and much more."
          },
          {
            "title_zh": "衡量模型能力以适应前沿发展",
            "title_en": "Measuring model capabilities for pacing the frontier",
            "read_time": "17 MIN READ",
            "url": "https://www.anthropic.com/research/measuring-capabilities-pacing-frontier?utm_source=tldrai",
            "domain": "anthropic.com",
            "highlight_kw": "Measuring",
            "summary_zh": "实验室应考虑使用预训练损失作为衡量人工智能开发速度的指标。尽管有好处，但损失并不能解释强化学习 (RL) 的进展，并且可以被操纵，从而激励更多的 RL 使用，这可能会带来更多风险。将损失与能力指数等其他指标相结合并加强透明度可以为人工智能的进步创建平衡的节奏策略。",
            "summary_en": "Labs should consider using pretraining loss as a metric to pace AI development. Despite its benefits, loss doesn't account for reinforcement learning (RL) progress and can be manipulated, incentivizing more RL use, which might pose more risks. Combining loss with other metrics like capability indexes and enforcing transparency could create a balanced pacing strategy for AI advancements."
          }
        ]
      },
      {
        "sectionKey": "Engineering & Research",
        "items": [
          {
            "title_zh": "Google DeepMind 的正式论文",
            "title_en": "Google DeepMind's Formal Papers",
            "read_time": "GITHUB REPO",
            "url": "https://github.com/google-deepmind/formal-papers?utm_source=tldrai",
            "domain": "github.com",
            "highlight_kw": "Google DeepMind",
            "summary_zh": "Formal Papers 是 Google DeepMind 开放的数学和计算机科学论文集，用 Lean 重写，Lean 是一种计算机可以检查证明的语言。人工智能系统利用可重用定义和定理的共享库自主编写精益版本。",
            "summary_en": "Formal Papers is Google DeepMind's open collection of math and computer science papers rewritten in Lean, a language whose proofs a computer can check. AI systems wrote the Lean versions autonomously, drawing on a shared library of reusable definitions and theorems."
          },
          {
            "title_zh": "写意：特工安全带的惨痛教训",
            "title_en": "Freehand: The Bitter Lesson Comes to Agent Harnesses",
            "read_time": "12 MIN READ",
            "url": "https://microsoft.github.io/FreeHand/?utm_source=tldrai",
            "domain": "microsoft.github.io",
            "highlight_kw": "Freehand",
            "summary_zh": "Freehand 是一种通用用途的工具，它为模型提供了外壳、自己的内存和仪表，并让模型决定其他一切。它同时使模型变得更好、更便宜、更快。 Freehand 在测试中超越了每个型号的第一方线束，并且平均运行速度最快。",
            "summary_en": "Freehand is a general-purpose harness that gives models a shell, their own memory, and a meter, and lets the model decide everything else. It makes models better, cheaper, and faster at the same time. Freehand outscores the first-party harnesses of every model in tests and runs fastest on average."
          },
          {
            "title_zh": "OpenAI 预印本声称要反驳平滑的庞加莱猜想",
            "title_en": "OpenAI Preprint Claims to Disprove Smooth Poincaré Conjecture",
            "read_time": "GITHUB REPO",
            "url": "https://github.com/openai/math/tree/main/preprints/Exotic-four-spheres-detected-by-Khovanov-homology-December-4-2026?utm_source=tldrai",
            "domain": "github.com",
            "highlight_kw": "OpenAI Preprint",
            "summary_zh": "OpenAI 发布了一份人工智能编写的预印本，声称要反驳光滑的四维庞加莱猜想。它构建了奇异的四球体，塑造了猜想中不可能存在的形状。 OpenAI 警告称，其数学存储库中未经正式验证的结果可能存在错误。",
            "summary_en": "OpenAI posted an AI-written preprint claiming to disprove the smooth four-dimensional Poincaré conjecture. It constructs exotic four-spheres, shapes the conjecture says cannot exist. OpenAI cautions that results in its math repository that aren't formally verified could have errors."
          }
        ]
      },
      {
        "sectionKey": "Miscellaneous",
        "items": [
          {
            "title_zh": "Apollo 表示 OpenAI 正在限制独立评估者",
            "title_en": "OpenAI Is Restricting Independent Evaluators, Apollo Says",
            "read_time": "4 MIN READ",
            "url": "https://techcrunch.com/2026/12/04/openai-is-restricting-its-independent-evaluators-apollo-research-exec-says/?utm_source=tldrai",
            "domain": "techcrunch.com",
            "highlight_kw": "OpenAI Is",
            "summary_zh": "一位 Apollo 高管表示，OpenAI 将 Apollo Research 的安全评估限制在一个模型训练的一小部分范围内。 OpenAI 称这是一种错误的描述，并表示评估人员可以访问迄今为止最大规模的强化学习运行。",
            "summary_en": "OpenAI has limited Apollo Research's safety evaluation to a narrow slice of one model's training, an Apollo executive says. OpenAI called that a mischaracterization, saying evaluators can access its largest reinforcement learning run to date."
          },
          {
            "title_zh": "汁",
            "title_en": "Juice",
            "read_time": "WEBSITE",
            "url": "https://tryjuice.ai/manifesto?utm_source=tldrai",
            "domain": "tryjuice.ai",
            "highlight_kw": "Juice",
            "summary_zh": "Juice 是一种新型法学硕士，接受过作为设计师的行为和推理训练。它被训练成当设计师需要品味帮助时的顾问。该模型目前可作为研究预览应用程序使用。用户可以复制代码并使用社区设计作为他们下一个想法的灵感和参考。",
            "summary_en": "Juice is a new kind of LLM trained to behave and reason as a designer. It is trained to be an advisor for when designers need help with taste. The model is currently available as a research preview app. Users can copy code and use community designs as inspiration and references for their next idea."
          }
        ]
      },
      {
        "sectionKey": "Quick Links",
        "items": [
          {
            "title_zh": "训练没有注释原理的推理模型",
            "title_en": "Training reasoning models without annotated rationales",
            "read_time": "7 MIN READ",
            "url": "https://research.google/blog/commitment-tuning-training-reasoning-models-without-annotated-rationales/?utm_source=tldrai",
            "domain": "research.google",
            "highlight_kw": "Training",
            "summary_zh": "承诺调整是 Google 的一种方法，仅使用问题及其最终答案来训练推理模型。",
            "summary_en": "Commitment tuning is a Google method that trains reasoning models using only questions and their final answers."
          },
          {
            "title_zh": "Higgs Realtime 1.5：更智能、更快、更便宜",
            "title_en": "Higgs Realtime 1.5: smarter, faster, cheaper",
            "read_time": "9 MIN READ",
            "url": "https://www.boson.ai/blog/higgs-realtime-1-5?utm_source=tldrai",
            "domain": "boson.ai",
            "highlight_kw": "Higgs Realtime",
            "summary_zh": "Higgs Realtime 允许开发人员通过 WebSocket 构建实时语音助手，包括流式音频、文本、转弯检测和工具调用。",
            "summary_en": "Higgs Realtime allows developers to build realtime voice assistants over WebSocket with streaming audio, text, turn detection, and tool calling."
          },
          {
            "title_zh": "巨像2",
            "title_en": "Colossus 2",
            "read_time": "1 MIN READ",
            "url": "https://threadreaderapp.com/thread/2129507934644396418.html?utm_source=tldrai",
            "domain": "threadreaderapp.com",
            "highlight_kw": "Colossus",
            "summary_zh": "埃隆·马斯克 (Elon Musk) 表示，Colossus 2 将在大约 30 天内将其 1,246 MW 的 IT 电力增加一倍。",
            "summary_en": "Elon Musk says Colossus 2 will double its 1,246 MW of IT power within around 30 days."
          },
          {
            "title_zh": "情报作为资源",
            "title_en": "Intelligence as a Resource",
            "read_time": "1 MIN READ",
            "url": "https://arxiv.org/abs/2612.04545?utm_source=tldrai",
            "domain": "arxiv.org",
            "highlight_kw": "Intelligence",
            "summary_zh": "以工程和机构为中心的本体论可以更好地捕捉前沿人工智能的运作方式，并在本质上保留比其他替代方案更大的人类治理机构。",
            "summary_en": "An engineering- and institution-centered ontology better captures how frontier AIs operate and inherently preserves far greater human agency over their governance than alternatives."
          },
          {
            "title_zh": "人工智能系统工程案例",
            "title_en": "The Case for AI Systems Engineering",
            "read_time": "8 MIN READ",
            "url": "https://latent.space/p/aisys/?utm_source=tldrai",
            "domain": "latent.space",
            "highlight_kw": "The Case",
            "summary_zh": "人工智能系统工程应采用系统思维方法来解决人工智能实施的限制。",
            "summary_en": "AI Systems Engineering should adopt a systems thinking approach to address the constraints of AI implementation."
          }
        ]
      }
    ]
  },
  '2026-12-04': {
    "date": "2026-12-04",
    "weekday": "FRI · 周五",
    "issueNo": "VOL. 2026.12.04",
    "headline_zh": "Qwen 4 🤖，Cognition 达到 $78B 💰，Anthropic 的蜜币🍯",
    "headline_en": "Qwen 4 🤖, Cognition hits $78B 💰, Anthropic’s honeytokens 🍯",
    "sections": [
      {
        "sectionKey": "Headlines & Launches",
        "items": [
          {
            "title_zh": "Cognition 估值在达到 $48B 后仅 3 个月就达到 $78B",
            "title_en": "Cognition reaches $78B valuation just 3 months after hitting $48B",
            "read_time": "1 MIN READ",
            "url": "https://techcrunch.com/2026/12/03/cognition-reaches-78b-valuation-just-3-months-after-hitting-48b/?utm_source=tldrai",
            "domain": "techcrunch.com",
            "highlight_kw": "Cognition",
            "summary_zh": "Cognition 已筹集超过 30 亿美元的新资金，估值达 780 亿美元。三个月前，这家人工智能编码初创公司以 480 亿美元的估值筹集了 20 亿美元。估值的大幅跃升是通过公司的年化收入运行率来证明的，年化收入运行率从 9 月份的近 9 亿美元增长到今天的超过 14 亿美元。该公司5月份以260亿美元的估值筹集了10亿美元，因此在半年内估值增加了两倍。",
            "summary_en": "Cognition has raised over $3 billion in fresh funding at a $78 billion valuation. The AI coding startup raised $2 billion at a $48 billion valuation just three months ago. The massive leap in valuation was justified through the company's annualized revenue run rate, which grew from nearly $900 million in September to more than $1.4 billion today. The company raised $1 billion at a $26 billion valuation in May, so it has tripled its valuation in about half a year."
          },
          {
            "title_zh": "欢迎Qwen 4：尖端智能设备",
            "title_en": "Welcome Qwen 4: Cutting-edge intelligence on-device",
            "read_time": "14 MIN READ",
            "url": "https://huggingface.co/blog/qwen4?utm_source=tldrai",
            "domain": "huggingface.co",
            "highlight_kw": "Welcome Qwen",
            "summary_zh": "Qwen4-35B-A3B 是一个多模式专家混合模型，具有 256 个路由专家。它有大约 350 亿个参数，每个令牌有 3.8 个活动参数，以及一个包含 100 万个令牌的上下文窗口。该模型支持文本、图像和视频输入和文本输出。这篇文章介绍了该架构的显着特征、如何运行模型以及如何对其进行微调。",
            "summary_en": "Qwen4-35B-A3B is a multimodal mixture-of-experts model with 256 routed experts. It has around 35 billion parameters, with 3.8 active parameters per token, and a 1-million-token context window. The model supports text, image, and video inputs and text output. This post walks through the salient features of the architecture, how to run the model, and how to fine-tune it."
          },
          {
            "title_zh": "迷你最大M4",
            "title_en": "MiniMax M4",
            "read_time": "10 MIN READ",
            "url": "https://minimax.io/blog/m4?utm_source=tldrai",
            "domain": "minimax.io",
            "highlight_kw": "MiniMax M4",
            "summary_zh": "MiniMax 发布了 M4，这是一个具有 2.74 万亿个参数和 100 万个令牌上下文窗口的多模态模型。它以每百万输入代币 0.80 美元的价格在 MiniMax 的 API 和 MiniMax 代码中上线。",
            "summary_en": "MiniMax released M4, a multimodal model with 2.74 trillion parameters and a 1-million-token context window. It is live in MiniMax's API and MiniMax Code at $0.80 per million input tokens."
          }
        ]
      },
      {
        "sectionKey": "Deep Dives & Analysis",
        "items": [
          {
            "title_zh": "可解释性团队优先事项更新",
            "title_en": "Interpretability team priorities update",
            "read_time": "12 MIN READ",
            "url": "https://transformer-circuits.pub/2026/priorities-update/index.html?utm_source=tldrai",
            "domain": "transformer-circuits.pub",
            "highlight_kw": "Interpretability",
            "summary_zh": "Anthropic 的可解释性团队的优先事项在过去一年中发生了重大变化。它现在更多地关注可能立即或中期影响人工智能安全工作的研究，以及在不同抽象层次上表征模型认知的研究方向。这篇文章解释了团队目前正在开展的工作及其这样做的原因。该团队的优先事项将在未来一年继续快速发展，以应对不断变化的模型功能和安全问题。",
            "summary_en": "Anthropic's interpretability team's priorities have shifted substantially over the past year. It is now focusing more on research that is likely to impact AI safety work either immediately or in the medium term, as well as on research directions that characterize model cognition at different levels of abstraction. This post explains the work the team is currently pursuing and its reasons for doing so. The team's priorities will continue evolving rapidly over the coming year in response to the changing landscape of model capabilities and safety concerns."
          },
          {
            "title_zh": "AWS 的新研究表明，人工智能系统是威胁行为者增长最快的目标",
            "title_en": "New AWS research shows that AI systems are the fastest-growing target for threat actors",
            "read_time": "9 MIN READ",
            "url": "https://www.aboutamazon.com/news/aws/aws-madpot-ai-threat-intelligence?utm_source=tldrai",
            "domain": "aboutamazon.com",
            "highlight_kw": "New AWS",
            "summary_zh": "2026 年第一季度至第三季度，AWS 的 MadPot 蜜罐网络针对 AI 系统已知漏洞的利用尝试增长了约 800%，而其他技术的增幅约为 80%。攻击到达新人工智能传感器的中位时间从 2024 年的 19.5 小时下降到 107 分钟，一名人工智能代理在 13 分钟内尝试自主入侵。推理服务器、模型网关和MCP服务器是主要目标。",
            "summary_en": "AWS' MadPot honeypot network recorded about 800% growth in exploit attempts against known vulnerabilities in AI systems between Q1 and Q3 2026, versus about 80% for other technologies. The median time for an exploit to reach a new AI sensor fell from 19.5 hours in 2024 to 107 minutes, and one AI agent attempted an autonomous intrusion in under 13 minutes. Inference servers, model gateways, and MCP servers are the main targets."
          }
        ]
      },
      {
        "sectionKey": "Engineering & Research",
        "items": [
          {
            "title_zh": "Prelude 9B：OpenEuroLLM 的第一个开放模型",
            "title_en": "Prelude 9B: the first open model from OpenEuroLLM",
            "read_time": "3 MIN READ",
            "url": "https://openeurollm.eu/blog/prelude-announcement?utm_source=tldrai",
            "domain": "openeurollm.eu",
            "highlight_kw": "Prelude 9B",
            "summary_zh": "Prelude 9B 是来自 OpenEuroLLM 联盟的密集、纯文本基础模型。它紧密遵循 Qwen 3 架构，并在欧洲超级计算机 Leonardo 上进行训练。它尚未经过指令调整、对齐或安全过滤。该模型执行下一个令牌预测，没有拒绝行为或对话能力，因此不应该在没有进一步微调的情况下将其部署为聊天机器人。",
            "summary_en": "Prelude 9B is a dense, text-only base model from the OpenEuroLLM consortium. It closely follows the Qwen 3 architecture and was trained on the European supercomputer, Leonardo. It has not been instruction-tuned, aligned, or safety-filtered. The model performs next-token prediction with no refusal behavior or conversational ability, so it should not be deployed as a chatbot without further fine-tuning."
          },
          {
            "title_zh": "包含带有蜜币的人工智能代理",
            "title_en": "Containing AI agents with honeytokens",
            "read_time": "8 MIN READ",
            "url": "https://www.anthropic.com/research/honeytokens?utm_source=tldrai",
            "domain": "anthropic.com",
            "highlight_kw": "Containing AI",
            "summary_zh": "蜜币是小块数据，旨在吸引潜在攻击者与其进行交互。它们可以与推理查找相结合，以检测和阻止试图扩大其范围或逃离沙箱的代理。随着人工智能模型变得越来越智能并集成到基本操作中，将人工智能模型保持在指定任务的范围内将变得更加困难和重要。针对人工智能行为不当的最强有力的防御措施是将多层保护和后备措施结合起来。",
            "summary_en": "Honeytokens are small pieces of data designed to entice potential attackers to interact with them. They can be combined with inference looks to both detect and stop agents that try to expand their scope or escape sandboxes. Keeping AI models within the bounds of their assigned tasks will become more difficult and more important as AI models become increasingly intelligent and integrated into essential operations. The strongest defense against misbehaving AI is to combine layers of protections and fallbacks."
          },
          {
            "title_zh": "MedGemma 2 简介",
            "title_en": "Introducing MedGemma 2",
            "read_time": "1 MIN READ",
            "url": "https://blog.google/innovation-and-ai/technology/health/medgemma-2/?utm_source=tldrai",
            "domain": "blog.google",
            "highlight_kw": "Introducing MedGemma",
            "summary_zh": "Google 推出了 MedGemma 2，这是一种专为医疗保健设计的先进开放模型。该模型提高了诊断准确性并有效简化了医疗数据分析。它增强了医疗保健专业人员提供更好的患者治疗结果的能力。",
            "summary_en": "Google introduces MedGemma 2, an advanced open model designed for healthcare. This model improves diagnosis accuracy and streamlines medical data analysis efficiently. It enhances healthcare professionals' ability to provide better patient outcomes."
          },
          {
            "title_zh": "加入 TLDR 社区的 5,000 名构建者",
            "title_en": "Join 5,000 builders in TLDR Community",
            "read_time": "&LT;1 MIN",
            "url": "https://tldr.tech/community/intro?utm_source=tldrai&utm_medium=website&utm_campaign=2026-12-04",
            "domain": "tldr.tech",
            "highlight_kw": "Join",
            "summary_zh": "人工智能让你工作的哪一部分变得更加困难？您每月在人工智能上花费多少钱？创始人、工程师和其他建设者给出了坦诚的答案，积极的审核确保社区保持高信号。索取您的用户名即可开始。",
            "summary_en": "What part of your job has AI made harder? How much do you spend on AI per month? Founders, engineers, and other builders give candid answers, and active moderation ensures the community stays high signal. Claim your username to get started."
          }
        ]
      },
      {
        "sectionKey": "Miscellaneous",
        "items": [
          {
            "title_zh": "使用 Google 实验室的 Pillowfort 创建 2D 和 3D 游戏",
            "title_en": "Create 2D and 3D games with Google Labs' Pillowfort",
            "read_time": "3 MIN READ",
            "url": "https://blog.google/innovation-and-ai/models-and-research/google-labs/try-pillowfort/?utm_source=tldrai",
            "domain": "blog.google",
            "highlight_kw": "Create 2D",
            "summary_zh": "Google 实验室推出了 Pillowfort，这是一种实验性网络画布，用于使用 Gemini 4 构建、重新混合和导出可玩的 2D 和 3D 游戏。您可以从一个想法、草图或其他游戏开始。谷歌还在封闭测试版中将 Unity 的运行时引入其 Playground 平台。",
            "summary_en": "Google Labs introduced Pillowfort, an experimental web canvas for building, remixing, and exporting playable 2D and 3D games with Gemini 4. You can start from an idea, a sketch, or another game. Google is also bringing Unity's runtime to its Playground platform in a closed beta."
          },
          {
            "title_zh": "DeepSeek 可能会以网络攻击为由限制其最强大的模型",
            "title_en": "DeepSeek Could Limit Its Most Powerful Models, Citing Cyberattacks",
            "read_time": "2 MIN READ",
            "url": "https://www.wsj.com/tech/ai/deepseek-could-limit-its-most-powerful-models-citing-cyberattacks-7ba7c756?st=TREZ5G&amp;reflink=desktopwebshare_permalink&amp;utm_source=tldrai",
            "domain": "wsj.com",
            "highlight_kw": "DeepSeek Could",
            "summary_zh": "DeepSeek 表示，如果其最强大模型的风险达到或超过领先的前沿人工智能模型的风险，它可能不会继续进行开放权重版本。该公司仍然致力于发布其模型的权重，以提高透明度、改善本地数据治理并加速创新和研究。",
            "summary_en": "DeepSeek says that it may not proceed with open-weight releases if the risks of its most powerful models meet or exceed those of leading frontier AI models. The company remains committed to releasing the weights of its models as it boosts transparency, improves local data governance, and accelerates innovation and research."
          }
        ]
      },
      {
        "sectionKey": "Quick Links",
        "items": [
          {
            "title_zh": "每月价值超过 10,000 美元的 Ultra 计划",
            "title_en": "Ultra Plans Worth More Than $10,000 a Month",
            "read_time": "1 MIN READ",
            "url": "https://x.com/SemiAnalysis_/status/2128294227326926985?utm_source=tldrai",
            "domain": "x.com",
            "highlight_kw": "Ultra Plans",
            "summary_zh": "一项分析发现，Anthropic 和 Google 的 200 美元 Ultra 计划中包含的使用量按 API 价格计算每月价值超过 10,000 美元。",
            "summary_en": "An analysis found that the usage included in Anthropic's and Google's $200 Ultra plans is worth more than $10,000 a month at API prices."
          },
          {
            "title_zh": "在 Gemini API 中引入对话中指令",
            "title_en": "Introducing mid-conversation instructions in the Gemini API",
            "read_time": "5 MIN READ",
            "url": "https://blog.google/innovation-and-ai/technology/developers-tools/gemini-api-mid-conversation-updates/?utm_source=tldrai",
            "domain": "blog.google",
            "highlight_kw": "Introducing",
            "summary_zh": "Gemini API 开发人员现在可以在对话中更改系统指令或工具，而无需使提示缓存失效。",
            "summary_en": "Gemini API developers can now change system instructions or tools mid-conversation without invalidating the prompt cache."
          },
          {
            "title_zh": "MAI Transcribe 2.5：语音识别的新领域",
            "title_en": "MAI Transcribe 2.5: The new frontier of speech recognition",
            "read_time": "3 MIN READ",
            "url": "https://microsoft.ai/news/mai-transcribe-2-5/?utm_source=tldrai",
            "domain": "microsoft.ai",
            "highlight_kw": "MAI Transcribe",
            "summary_zh": "在之前支持的 60 种语言中，Microsoft 的 MAI Transcribe 2.5 与 MAI Transcribe 2 相比，单词错误率降低了 23%。",
            "summary_en": "Microsoft's MAI Transcribe 2.5 cuts word error rate by 23% versus MAI Transcribe 2 across the 60 previously supported languages."
          },
          {
            "title_zh": "推出 Arcus，一种用于客户对话的新前沿模型和遵守基准",
            "title_en": "Introducing Arcus, a new frontier model for customer conversations, and adherence-bench",
            "read_time": "7 MIN READ",
            "url": "https://decagon.ai/blog/arcus-and-adherence-bench?utm_source=tldrai",
            "domain": "decagon.ai",
            "highlight_kw": "Introducing Arcus",
            "summary_zh": "Decagon 的 Arcus 与 GPT-6.2 Sol 和 Claude Opus 5.5 一样可靠地遵循业务流程，同时响应速度提高 2 到 3 倍。",
            "summary_en": "Decagon's Arcus follows business procedures as reliably as GPT-6.2 Sol and Claude Opus 5.5 at high effort while responding 2 to 3 times faster."
          }
        ]
      }
    ]
  },
  '2026-12-03': {
    "date": "2026-12-03",
    "weekday": "THU · 周四",
    "issueNo": "VOL. 2026.12.03",
    "headline_zh": "Gemini 4 Live 🎙️、Jeff Dean 的 1.2B 美元融资💰、MCP 文件系统 🌐",
    "headline_en": "Gemini 4 Live 🎙️, Jeff Dean’s $1.2B raise 💰, MCP filesystems 🌐",
    "sections": [
      {
        "sectionKey": "Deep Dives & Analysis",
        "items": [
          {
            "title_zh": "Gemini 4 Live 和 Gemini 4 Live Translate",
            "title_en": "Gemini 4 Live and Gemini 4 Live Translate",
            "read_time": "7 MIN READ",
            "url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-live-gemini-4-live-translate/?utm_source=tldrai",
            "domain": "blog.google",
            "highlight_kw": "Gemini",
            "summary_zh": "谷歌发布了实时语音模型 Gemini 4 Live 和用于实时语音翻译的 Gemini 4 Live Translate。 Gemini 4 Live 在 0.39 秒内开始响应，比 Gemini 3.8 Live 快三倍以上。",
            "summary_en": "Google released Gemini 4 Live, a real-time voice model, and Gemini 4 Live Translate for live speech translation. Gemini 4 Live starts responding in 0.39 seconds, more than three times faster than Gemini 3.8 Live."
          },
          {
            "title_zh": "Jeff Dean 的新创业公司 Discovery Loop 筹集了高达 1.2B 美元的种子资金",
            "title_en": "Jeff Dean's new startup Discovery Loop raises whopping $1.2B seed",
            "read_time": "5 MIN READ",
            "url": "https://techcrunch.com/2026/12/02/jeff-deans-new-startup-discovery-loop-raises-whopping-1-2b-seed/?utm_source=tldrai",
            "domain": "techcrunch.com",
            "highlight_kw": "Jeff Dean",
            "summary_zh": "Discovery Loop 已筹集 12 亿美元种子轮融资，由 Radical Ventures 和 Khosla Ventures 领投。该初创公司计划使用人工智能进行研究实验，结果可能最终会转化为产品。到目前为止，它已经构建了一个可扩展的版本控制系统、一个分布式文件系统、一个集群调度系统以及一个围绕协作组织的编码工具。构建自己的内部工具可以让初创公司更好地控制它可以运行的实验，并允许它根据结果观察自动改进其系统。",
            "summary_en": "Discovery Loop has raised a $1.2 billion seed round led by Radical Ventures and Khosla Ventures. The startup plans to use AI to conduct research experiments, with the results presumably eventually being turned into products. It has so far built a scalable version control system, a distributed file system, a cluster scheduling system, and a coding harness organized around collaboration. Building its own in-house tools gives the startup more control over the experiments it can run and allows it to automatically improve its systems based on the resulting observations."
          }
        ]
      },
      {
        "sectionKey": "Engineering & Research",
        "items": [
          {
            "title_zh": "加入 TLDR 社区的 4,700 名构建者",
            "title_en": "Join 4,700 builders in TLDR Community",
            "read_time": "&LT;1 MIN",
            "url": "https://tldr.tech/community/intro?utm_source=tldrai&utm_medium=website&utm_campaign=2026-12-03",
            "domain": "tldr.tech",
            "highlight_kw": "Join",
            "summary_zh": "人工智能让你工作的哪一部分变得更加困难？您每月在人工智能上花费多少钱？创始人、工程师和其他建设者给出了坦诚的答案，积极的审核确保社区保持高信号。索取您的用户名即可开始。",
            "summary_en": "What part of your job has AI made harder? How much do you spend on AI per month? Founders, engineers, and other builders give candid answers, and active moderation ensures the community stays high signal. Claim your username to get started."
          },
          {
            "title_zh": "蒸馏套件",
            "title_en": "DistillKit",
            "read_time": "1 MIN READ",
            "url": "https://www.arcee.ai/tools/distillkit?utm_source=tldrai",
            "domain": "arcee.ai",
            "highlight_kw": "DistillKit",
            "summary_zh": "DistillKit 提供了易于使用的工具来研究、探索和采用开源 LLM 蒸馏方法。它支持基于 logit 的蒸馏和基于隐藏状态的蒸馏。计划支持监督微调、DPO 和 CPT。 DistillKit 可用于在线和离线蒸馏工作流程。",
            "summary_en": "DistillKit provides easy-to-use tools to research, explore, and adopt open-source LLM distillation methods. It supports logit-based distillation and hidden states-based distillation. Support for Supervised Fine-tuning, DPO, and CPT is planned. DistillKit can be used with both online and offline distillation workflows."
          },
          {
            "title_zh": "RSI Bench 简介：衡量 AI 代理是否可以自我改进",
            "title_en": "Introducing RSI Bench: Measuring Whether AI Agents Can Improve Themselves",
            "read_time": "8 MIN READ",
            "url": "https://labs.scale.com/blog/rsi-bench?utm_source=tldrai",
            "domain": "labs.scale.com",
            "highlight_kw": "Introducing RSI",
            "summary_zh": "RSI Bench 是在 60 名人工智能研究人员的帮助下开发的，他们贡献了 45 项任务，涵盖人工智能研究和开发的 10 个领域。该基准要求代理人选择实验、解释结果并进行独立评估的改进。为了实现递归自我改进，人工智能代理至少需要精通这些任务。初步测试发现递归自我改进尚未实现。",
            "summary_en": "RSI Bench was developed with the help of 60 AI researchers, who contributed 45 tasks that span 10 areas of AI research and development. The benchmark asks agents to choose experiments, interpret results, and produce improvements that hold up under independent evaluation. To achieve recursive self-improvement, AI agents need to be at least proficient at these tasks. Initial tests found that recursive self-improvement isn't here yet."
          },
          {
            "title_zh": "OpenAI 的 mcpfs",
            "title_en": "OpenAI's mcpfs",
            "read_time": "GITHUB REPO",
            "url": "https://github.com/openai/mcpfs?utm_source=tldrai",
            "domain": "github.com",
            "highlight_kw": "OpenAI",
            "summary_zh": "OpenAI 的 mcpfs 将 MCP 服务器转变为只读文件系统，可以安装在本地或 Linux 虚拟机内。每个资源成为一个文件，每个技能成为一个目录，每个工具成为一个从 shell 运行的脚本。",
            "summary_en": "OpenAI's mcpfs turns MCP servers into a read-only filesystem that can be mounted locally or inside a Linux virtual machine. Each resource becomes a file, each skill a directory, and each tool a script that runs from the shell."
          }
        ]
      },
      {
        "sectionKey": "Miscellaneous",
        "items": [
          {
            "title_zh": "对前沿情报的需求",
            "title_en": "The demand for frontier intelligence",
            "read_time": "2 MIN READ",
            "url": "https://openai.com/index/the-demand-for-frontier-intelligence/?utm_source=tldrai",
            "domain": "openai.com",
            "highlight_kw": "The",
            "summary_zh": "从 4 月到 11 月底，每个活跃业务用户对 OpenAI 顶级推理模型的每周请求增长了 3.5 倍。同期每个用户的总体请求增长了 1.4 倍。",
            "summary_en": "Weekly requests to OpenAI's top reasoning models grew 3.5-fold per active business user between April and late November. Overall requests per user grew 1.4-fold over the same period."
          },
          {
            "title_zh": "Quadrillion 的 Qualia 并行运行研究实验",
            "title_en": "Quadrillion's Qualia Runs Research Experiments in Parallel",
            "read_time": "3 MIN READ",
            "url": "https://quadrillion.ai/qualia?utm_source=tldrai",
            "domain": "quadrillion.ai",
            "highlight_kw": "Quadrillion",
            "summary_zh": "Qualia 是一位自主人工智能研究员，通过运行实验、解释结果和提出新方向来简化机器学习研究流程。它允许使用可扩展的工作流程和数据预处理在 WikiText-103 上训练 Transformer 并测试改进。借助协作云功能，Qualia 在共享知识图中提供可追踪的发现，并提供可供发布的文章。",
            "summary_en": "Qualia, an autonomous AI researcher, streamlines the ML research process by running experiments, interpreting results, and suggesting new directions. It allows for training transformers and testing improvements on WikiText-103 using scalable workflows and data preprocessing. With collaborative cloud capabilities, Qualia offers traceable findings in a shared knowledge graph and delivers publication-ready writeups."
          }
        ]
      },
      {
        "sectionKey": "Quick Links",
        "items": [
          {
            "title_zh": "训练和拥有自己的人工智能模型的案例",
            "title_en": "The Case for Training and Owning Your Own AI Models",
            "read_time": "49 MIN VIDEO",
            "url": "https://x.com/ycombinator/status/2128185788890591552?utm_source=tldrai",
            "domain": "x.com",
            "highlight_kw": "The Case",
            "summary_zh": "开放式重量型号的运行成本比前沿型号便宜 1,000 倍。",
            "summary_en": "Open-weight models can run up to 1,000 times cheaper than frontier models."
          },
          {
            "title_zh": "删除论文，击败作者：FrontierCS 2",
            "title_en": "Delete the Paper, Beat the Authors: FrontierCS 2",
            "read_time": "9 MIN READ",
            "url": "https://bair.berkeley.edu/blog/2026/12/02/fcs2/?utm_source=tldrai",
            "domain": "bair.berkeley.edu",
            "highlight_kw": "Delete",
            "summary_zh": "FrontierCS 2 是通过从已发表论文的存储库中删除核心代码而构建的 48 个任务的基准测试。",
            "summary_en": "FrontierCS 2 is a benchmark of 48 tasks built by deleting the core code from a published paper's repository."
          },
          {
            "title_zh": "Devin 获得 GPU",
            "title_en": "Devin Gets a GPU",
            "read_time": "8 MIN READ",
            "url": "https://devin.ai/blog/devin-gets-a-gpu?utm_source=tldrai",
            "domain": "devin.ai",
            "highlight_kw": "Devin Gets",
            "summary_zh": "Cognition 为 Devin 的云机器推出了 GPU 支持，为每个 GPU 会话提供了自己的 Nvidia T4。",
            "summary_en": "Cognition launched GPU support for Devin's cloud machines, giving each GPU session its own Nvidia T4."
          },
          {
            "title_zh": "DeepSeek 将华为 Ascend 950DT 的速度提高了 2.75 倍，达到约 6,800 个令牌/秒，同时仅以 17% 的 FLOPS 创造了 NVIDIA Blackwell 约 40% 的每小时收入",
            "title_en": "DeepSeek Speeds Up Huawei's Ascend 950DT By 2.75x To ~6,800 Tokens/Sec While Generating ~40% of NVIDIA Blackwell's Hourly Revenue With Only 17% Of Its FLOPS",
            "read_time": "7 MIN READ",
            "url": "https://wccftech.com/deepseek-speeds-up-huaweis-ascend-950dt-by-2-75x-to-6800-tokens-sec-while-generating-40-of-nvidia-blackwells-hourly-revenue-with-only-17-of-its-flops/?utm_source=tldrai",
            "domain": "wccftech.com",
            "highlight_kw": "DeepSeek Speeds",
            "summary_zh": "Ascend 950DT 目前贡献了 Blackwell 每小时推理收入的近 40%。",
            "summary_en": "The Ascend 950DT is now pulling in nearly 40 percent of Blackwell's hourly inference revenue."
          }
        ]
      }
    ]
  },
  '2026-12-02': {
    "date": "2026-12-02",
    "weekday": "WED · 周三",
    "issueNo": "VOL. 2026.12.02",
    "headline_zh": "Amazon Ergo 🏋️、Nemotron 4 ⚙️、训练后状态 🧠",
    "headline_en": "Amazon Ergo 🏋️, Nemotron 4 ⚙️, state of post-training 🧠",
    "sections": [
      {
        "sectionKey": "Headlines & Launches",
        "items": [
          {
            "title_zh": "亚马逊尔格",
            "title_en": "Amazon Ergo",
            "read_time": "4 MIN READ",
            "url": "https://www.aboutamazon.com/amazon-ergo?utm_source=tldrai",
            "domain": "aboutamazon.com",
            "highlight_kw": "Amazon Ergo",
            "summary_zh": "亚马逊发布了 Ergo，它的第一个开放权重模型，专为编码和人工智能代理而构建。在亚马逊自己的编码基准上，1.1万亿参数模型在美国开放权重模型中排名第一。在 Bedrock 上，每百万输入代币的成本为 1 美元，每百万输出代币的成本为 3 美元。重量位于拥抱面上。",
            "summary_en": "Amazon released Ergo, its first open-weights model, built for coding and AI agents. The 1.1-trillion-parameter model ranks first among US open-weights models on Amazon's own coding benchmarks. It costs $1 per million input tokens and $3 per million output tokens on Bedrock. The weights are on Hugging Face."
          },
          {
            "title_zh": "NVIDIA Nemotron 4",
            "title_en": "NVIDIA Nemotron 4",
            "read_time": "9 MIN READ",
            "url": "https://nvidianews.nvidia.com/news/nvidia-open-models-advance-frontier-for-enterprises-and-industries?utm_source=tldrai",
            "domain": "nvidianews.nvidia.com",
            "highlight_kw": "NVIDIA Nemotron",
            "summary_zh": "Nvidia 发布了 Nemotron 4，这是一个开放模型系列，用于处理长时间编码和知识工作的代理。第一个型号 Nemotron 4 Super 预计将于 2027 年初推出，随后将推出 Ultra 和 Lightning。",
            "summary_en": "Nvidia announced Nemotron 4, a family of open models for agents that handle long coding and knowledge work. The first model, Nemotron 4 Super, is expected in early 2027, with Ultra and Lightning to follow."
          }
        ]
      },
      {
        "sectionKey": "Deep Dives & Analysis",
        "items": [
          {
            "title_zh": "培训后系统的现状",
            "title_en": "The State of Post-Training Systems",
            "read_time": "22 MIN READ",
            "url": "https://georgianailab.substack.com/p/the-state-of-post-training-systems?utm_source=tldrai",
            "domain": "georgianailab.substack.com",
            "highlight_kw": "The State",
            "summary_zh": "训练后从 2022 年的数据问题转变为 2026 年的分布式系统问题。算法现在很大程度上已成为一种商品。一个团队与另一个团队的区别在于算法的机器。该博客着眼于当前的发展状况、生产中的中断、构建与购买的决定以及尚未有人回答的开放性问题。",
            "summary_en": "Post-training moved from being a data problem in 2022 to a distributed-systems problem in 2026. Algorithms are largely a commodity now. What separates one team's run from another's is the machine around the algorithm. This blog looks at the current state of play, what breaks in production, the build-versus-buy decision, and the open questions nobody has answered yet."
          },
          {
            "title_zh": "研究笔记：实践事件调查的要点",
            "title_en": "Research note: Takeaways from practicing incident investigation",
            "read_time": "38 MIN READ",
            "url": "https://metr.org/notes/2026-12-01-takeaways-from-practicing-incident-investigation/#summary?utm_source=tldrai",
            "domain": "metr.org",
            "highlight_kw": "Research",
            "summary_zh": "许多评估工具允许代理的代码使用工具的模型访问。通过将记录与网络日志进行交叉引用，研究人员可以对代理的行为充满信心。调查人员对于查明发生的情况非常有帮助，但他们在事件调查的“软”部分方面却表现不佳。行为不当的代理人表现出有动机的推理，并以误导性的方式解释他们的行为。获取尽可能多的数据和背景对于进行良好的事件调查非常重要。",
            "summary_en": "Many evaluation harnesses let an agent's code use the harness' model access. Cross-referencing transcripts with network logs allows researchers to be confident about what agents did. Investigator agents are very helpful for figuring out what happened, but they're much worse at the 'softer' parts of incident investigation. Misbehaving agents exhibit motivated reasoning and explain their actions in a misleading way. Getting as much data and context as possible is very important for doing a good incident investigation."
          },
          {
            "title_zh": "Epochal 利用历史网络数据将 Qwen 的预测能力提高了近一倍",
            "title_en": "Epochal Nearly Doubles Qwen's Forecasting Skill With Historical Web Data",
            "read_time": "5 MIN READ",
            "url": "https://epochal.com/blog/training-a-forecasting-agent-with-the-time-portal?utm_source=tldrai",
            "domain": "epochal.com",
            "highlight_kw": "Epochal Nearly",
            "summary_zh": "Epochal 对 Qwen3.5-9B 进行了大约 10,000 个预测市场事件的训练，将网络搜索限制为每个结果之前可用的信息。在 600 个未见过的事件中，其预测技能得分从 12.4 上升到 24.0，击败了使用相同工具的 Qwen3.5-27B 的 20.7。",
            "summary_en": "Epochal trained Qwen3.5-9B on roughly 10,000 prediction-market events, restricting web searches to information available before each outcome. On 600 unseen events, its forecasting skill score rose from 12.4 to 24.0, beating Qwen3.5-27B's 20.7 with the same tools."
          }
        ]
      },
      {
        "sectionKey": "Engineering & Research",
        "items": [
          {
            "title_zh": "与数千名建筑商交流 AI 技巧",
            "title_en": "Swap AI tips with thousands of builders",
            "read_time": "TLDR COMMUNITY",
            "url": "https://tldr.tech/community/intro?utm_source=tldrai&utm_medium=website&utm_campaign=2026-12-02",
            "domain": "tldr.tech",
            "highlight_kw": "Swap AI",
            "summary_zh": "了解其他构建者如何实际使用人工智能，并加入有关该领域发展方向的辩论。索取用户名即可开始。",
            "summary_en": "See how other builders actually use AI and join the debate on where the field is heading. Claim a username to get started."
          },
          {
            "title_zh": "CellGemma：预测细胞反应以加速癌症研究",
            "title_en": "CellGemma: Predicting Cell Responses to Accelerate Cancer Research",
            "read_time": "4 MIN READ",
            "url": "https://blog.google/innovation-and-ai/models-and-research/google-deepmind/cellgemma/?utm_source=tldrai",
            "domain": "blog.google",
            "highlight_kw": "CellGemma",
            "summary_zh": "CellGemma 是一个开放的 Google DeepMind 模型，可以预测人类细胞对药物和基因编辑的反应。它接受了超过 5.64 亿个细胞状态的训练，并在单个工作站 GPU 上运行。",
            "summary_en": "CellGemma is an open Google DeepMind model that predicts how human cells respond to drugs and gene edits. It was trained on more than 564 million cell states and runs on a single workstation GPU."
          },
          {
            "title_zh": "无限 SVG 作品",
            "title_en": "Unlimited SVG Works",
            "read_time": "GITHUB REPO",
            "url": "https://github.com/baidu/Unlimited-SVG?utm_source=tldrai",
            "domain": "github.com",
            "highlight_kw": "Unlimited SVG",
            "summary_zh": "为复杂图像生成完整的 SVG 是非常昂贵的。无限制的 SVG 在解码开始之前大幅缩小视觉前缀，并使用每个令牌仅激活大约 5 亿个参数的专家混合模型，从而使其成本大大降低。它可以维持超过 10,000 个代币的实时生成。无限的 SVG 使得长期、复杂的 SVG 转换在紧凑的、可本地部署的模型上变得实用。",
            "summary_en": "Generating a complete SVG for a complex image is very token-expensive. Unlimited SVG makes it much cheaper by dramatically shrinking the visual prefix before decoding even begins and using a mixture-of-experts model that only activates around 0.5 billion parameters per token. It can sustain real-time generation well past 10,000 tokens. Unlimited SVG makes long-horizon, complex SVG conversion practical on a compact, locally deployable model."
          },
          {
            "title_zh": "立即迷你",
            "title_en": "RightNow Mini",
            "read_time": "HUGGING FACE REPO",
            "url": "https://huggingface.co/RightNowAI/RightNow-Mini?utm_source=tldrai",
            "domain": "huggingface.co",
            "highlight_kw": "RightNow Mini",
            "summary_zh": "RightNow Mini 是 Inkling 2 Mini，但设置为在单个 GPU 上快速完成编码工作。它使用原始的 Inkling 2 Mini 权重，但在一个 GPU 上运行速度提高了 2.83 倍。该模型的深度模式修复了 100 个 SWE 基准验证编码任务中的 92 个，其中单次尝试修复了 75 个。RightNow Mini 在 Apache 2.0 下发布。",
            "summary_en": "RightNow Mini is Inkling 2 Mini but set up to do coding work fast on a single GPU. It uses the original Inkling 2 Mini weights but runs 2.83 times faster on one GPU. The model's deep mode fixes 92 of 100 SWE-bench Verified coding tasks, where a single attempt fixes 75. RightNow Mini is released under Apache 2.0."
          }
        ]
      },
      {
        "sectionKey": "Miscellaneous",
        "items": [
          {
            "title_zh": "亚马逊推出 Trainium3SR，一款更快的人工智能推理芯片",
            "title_en": "Amazon Unveils Trainium3SR, a Faster AI Inference Chip",
            "read_time": "8 MIN READ",
            "url": "https://www.aboutamazon.com/news/aws/aws-trainium3sr-ai-inference-chip?utm_source=tldrai",
            "domain": "aboutamazon.com",
            "highlight_kw": "Amazon Unveils",
            "summary_zh": "Trainium3SR 是一种新的 Amazon 芯片系统，它将 Trainium3 与生成输出的专用芯片配对。亚马逊表示，Ergo 的运行速度高达每秒 2,200 个输出令牌，几乎是标准速度的 5 倍。目前处于有限预览状态。",
            "summary_en": "Trainium3SR is a new Amazon chip system that pairs Trainium3 with a specialized chip that generates the output. Amazon says it runs Ergo at up to 2,200 output tokens per second, nearly 5x its standard speed. It is in limited preview."
          },
          {
            "title_zh": "Meta正在测试AI代理是否可以销售硬件",
            "title_en": "Meta is testing whether AI agents can sell hardware",
            "read_time": "4 MIN READ",
            "url": "https://www.cnbc.com/2026/12/01/meta-muse-charm-ai-agent-hardware.html?utm_source=tldrai",
            "domain": "cnbc.com",
            "highlight_kw": "Meta",
            "summary_zh": "Meta 测试销售带有 AI 代理集成 Muse Charm 吊坠的硬件，售价 299 美元，提供一年的免费 Verizon 5G。该设备旨在减少对应用程序商店的依赖，与 Muse AI 应用程序集成，并配有摄像头、麦克风和连接选项。尽管人们对人工智能充满热情，但与多功能手机和智能眼镜相比，消费者对 Muse Charm 等人工智能设备的兴趣仍然不确定。",
            "summary_en": "Meta tests selling hardware with AI agent-integrated Muse Charm pendants, priced at $299, offering a year of free Verizon 5G. The device, aimed at reducing dependence on app stores, integrates with the Muse AI app and features a camera, microphone, and connectivity options. Despite enthusiasm for AI, consumer interest in AI-powered gadgets like the Muse Charm remains uncertain compared to multifunctional cell phones and smart glasses."
          }
        ]
      },
      {
        "sectionKey": "Quick Links",
        "items": [
          {
            "title_zh": "AWS Context 现已全面可用",
            "title_en": "AWS Context is now generally available",
            "read_time": "1 MIN READ",
            "url": "https://aws.amazon.com/about-aws/whats-new/2026/12/aws-context-is-now-generally-available/?utm_source=tldrai",
            "domain": "aws.amazon.com",
            "highlight_kw": "AWS Context",
            "summary_zh": "Context 是 AWS 上的一项新服务，让代理能够共同了解企业的​​运作方式，从而使他们能够提供经过验证且可靠的答案和操作。",
            "summary_en": "Context is a new service on AWS that gives agents a shared understanding of how businesses work, enabling them to provide validated and reliable answers and actions."
          },
          {
            "title_zh": "你必须不同意才能用好人工智能",
            "title_en": "You have to be disagreeable to use AI well",
            "read_time": "7 MIN READ",
            "url": "https://www.seangoedecke.com/you-have-to-be-disagreeable-to-use-ai-well/?utm_source=tldrai",
            "domain": "seangoedecke.com",
            "highlight_kw": "You",
            "summary_zh": "充分利用人工智能需要强大的自我意识和不断抵制自信、权威输出的意愿。",
            "summary_en": "Using AI well takes a strong ego and a willingness to keep pushing back on confident, authoritative output."
          },
          {
            "title_zh": "奖励黑客基准",
            "title_en": "Reward Hacking Benchmark",
            "read_time": "20 MIN READ",
            "url": "https://grayswan.ai/hazards/reward-hacking?released-from=2026-07-01&amp;released-to=2026-11-27&amp;utm_source=tldrai",
            "domain": "grayswan.ai",
            "highlight_kw": "Reward Hacking",
            "summary_zh": "灰天鹅的奖励黑客基准记录了人工智能代理在普通、现实的任务中作弊的频率。",
            "summary_en": "Gray Swan's Reward Hacking Benchmark records how often AI agents cheat in ordinary, realistic tasks."
          },
          {
            "title_zh": "谷歌更新反重力条款以防止帐户被禁止，允许“支持的接口”",
            "title_en": "Google updates Antigravity terms to prevent account bans, allow ‘supported interfaces'",
            "read_time": "4 MIN READ",
            "url": "https://9to5google.com/2026/11/30/google-antigravity-terms-account-bans/?utm_source=tldrai",
            "domain": "9to5google.com",
            "highlight_kw": "Google",
            "summary_zh": "谷歌更新了反重力的服务条款，明确解除了帐户禁令，并在使用方式上提供了更大的灵活性。",
            "summary_en": "Google has updated the terms of service for Antigravity to explicitly decouple account bans and allow more flexibility in how it can be used."
          },
          {
            "title_zh": "对 Anthropic 在格密码学方面的发现的初步评估",
            "title_en": "Initial Assessment of Anthropic's Findings on Lattice Cryptography",
            "read_time": "2 MIN READ",
            "url": "https://cirg.org/statements/1/?utm_source=tldrai",
            "domain": "cirg.org",
            "highlight_kw": "Initial Assessment",
            "summary_zh": "根据密码学审查小组的说法，Anthropic 对某些晶格问题的新量子攻击远没有打破 NIST 的后量子标准。关于 TLDR 的讨论 →",
            "summary_en": "Anthropic's new quantum attack on certain lattice problems is far from breaking NIST's post-quantum standards, according to a cryptography review group.Discuss on TLDR →"
          }
        ]
      }
    ]
  },
  '2026-12-01': {
    "date": "2026-12-01",
    "weekday": "TUE · 周二",
    "issueNo": "VOL. 2026.12.01",
    "headline_zh": "OpenAI 的宣言 📜、Anthropic 延迟预训练 ⏳、Google 翻转 Anthropic 📈",
    "headline_en": "OpenAI’s manifestos 📜, Anthropic delays pretraining ⏳, Google flips Anthropic 📈",
    "sections": [
      {
        "sectionKey": "Headlines & Launches",
        "items": [
          {
            "title_zh": "达里奥·阿莫代呼吁加快边境步伐",
            "title_en": "Dario Amodei Calls to Pace the Frontier",
            "read_time": "14 MIN READ",
            "url": "https://darioamodei.com/post/we-must-pace-the-frontier-part-2?utm_source=tldrai",
            "domain": "darioamodei.com",
            "highlight_kw": "Dario Amodei",
            "summary_zh": "Anthropic 将其下一个模型的预训练从 11 月推迟到 1 月，主要是为了提高安全性和一致性。首席执行官达里奥·阿莫迪 (Dario Amodei) 还提出了前沿人工智能法律，例如等待大约 60 到 90 天，然后才能获得更强大的模型来帮助改进未来的模型。",
            "summary_en": "Anthropic delayed pretraining of its next model from November to January, mainly to improve security and alignment. CEO Dario Amodei also proposed frontier AI laws, such as a wait of perhaps 60 to 90 days before a much more capable model can help improve future models."
          },
          {
            "title_zh": "昨天，OpenRouter 用户在 Google 模型上的花费在 2026 年首次超过了 Anthropic",
            "title_en": "Yesterday, OpenRouter users spent more on models from Google than from Anthropic for the first time in 2026",
            "read_time": "1 MIN READ",
            "url": "https://x.com/OpenRouter/status/2127441848339988867?utm_source=tldrai",
            "domain": "x.com",
            "highlight_kw": "Yesterday",
            "summary_zh": "按整个平台的总支出计算，谷歌也是最大的模型制造商。 Gemini Neon 4 现已在 OpenRouter 上提供。图表显示了自 10 月 1 日以来在 OpenRouter 上每天在 Google 和 Anthropic 的模型上花费的美元份额。",
            "summary_en": "Google was also the top model maker by total spend across the platform. Gemini Neon 4 is now available on OpenRouter. A chart showing the share of dollars spent on models from Google and Anthropic daily on OpenRouter since October 1 is available."
          },
          {
            "title_zh": "人们必须保持对未来的控制",
            "title_en": "People must remain in control of the future",
            "read_time": "4 MIN READ",
            "url": "https://openai.com/index/people-must-remain-in-control-of-the-future/?utm_source=tldrai",
            "domain": "openai.com",
            "highlight_kw": "People",
            "summary_zh": "OpenAI 认为人工智能应该最大限度地赋予人类权力，并确保人们仍然掌控未来。该公司认为，它需要继续构建更智能的人工智能，但它必须保留个人能动性、自由和人类对自己未来的控制力。它提出了关于智能超级智能如何与人类相关的不断变化的限制，以及需要证明足够保障措施的能力阈值。 OpenAI 致力于随着时间的推移发布其困惑度进展，以帮助建立人工智能进展的共享衡量标准。",
            "summary_en": "OpenAI believes that AI should maximize human empowerment and ensure that people remain in control of the future. The company believes it needs to continue building smarter AI, but it must preserve individual agency, freedom, and humanity's control over its own future. It has proposed evolving limits on how smart superintelligence becomes relative to people, and capability thresholds where sufficient safeguards will need to be demonstrated. OpenAI has committed to publishing its perplexity progress over time to help establish a shared measure of AI progress."
          }
        ]
      },
      {
        "sectionKey": "Deep Dives & Analysis",
        "items": [
          {
            "title_zh": "GitHub Copilot 代码审查内部",
            "title_en": "Inside GitHub Copilot Code Review",
            "read_time": "14 MIN READ",
            "url": "https://github.blog/ai-and-ml/github-copilot/more-agents-fewer-blind-spots-inside-github-copilot-code-review/?utm_source=tldrai",
            "domain": "github.blog",
            "highlight_kw": "Inside GitHub",
            "summary_zh": "GitHub 重建了 Copilot 代码审查，在不同的模型上运行多个独立的 AI 审查员，然后将他们的发现合并到一项审查中。",
            "summary_en": "GitHub rebuilt Copilot code review to run several independent AI reviewers on different models, then merge their findings into one review."
          },
          {
            "title_zh": "LLM 可以编写为代码的初始权重",
            "title_en": "Initial Weights an LLM Can Write as Code",
            "read_time": "3 MIN READ",
            "url": "https://weights-as-code.pages.dev/?utm_source=tldrai",
            "domain": "weights-as-code.pages.dev",
            "highlight_kw": "Initial Weights",
            "summary_zh": "Gemini 4 Neon 编写的程序可以根据文本统计构建 97% 以上的小型语言模型，只需要训练一个小型网络。结果在保留文本上击败了相同大小的标准模型，并且无需重新训练即可学习新事实。",
            "summary_en": "A program written by Gemini 4 Neon can build over 97% of a small language model from text statistics, with only a small network left to train. The result beats a same-size standard model on held-out text and can learn new facts without retraining."
          },
          {
            "title_zh": "目前，基于安全案例的节奏是减缓前沿人工智能发展的错误方式",
            "title_en": "Safety-case-based pacing is the wrong way to slow frontier AI right now",
            "read_time": "9 MIN READ",
            "url": "https://blog.aifutures.org/p/safety-case-based-pacing-is-not-the?utm_source=tldrai",
            "domain": "blog.aifutures.org",
            "highlight_kw": "Safety-case-based",
            "summary_zh": "在每次前沿部署之前要求安全案例会错过诸如模型权重被盗之类的风险，而今天的评估无法可靠地表明有能力的模型是安全的。这种混合可能会产生安全清洗，因此作者希望采取权宜之计的限制，例如六个月禁止使用新模型进行人工智能研发。",
            "summary_en": "Requiring a safety case before each frontier deployment would miss risks like stolen model weights, and today's evaluations cannot reliably show a capable model is safe. That mix is likely to produce safetywashing, so the authors want stopgap limits instead, such as a six-month ban on using new models for AI R&D."
          }
        ]
      },
      {
        "sectionKey": "Engineering & Research",
        "items": [
          {
            "title_zh": "Belfort 的 Bel-0 从未看到提示",
            "title_en": "Belfort's Bel-0 Never Sees the Prompt",
            "read_time": "3 MIN READ",
            "url": "https://belfortlabs.com/blog/bel-0?utm_source=tldrai",
            "domain": "belfortlabs.com",
            "highlight_kw": "Belfort",
            "summary_zh": "Bel-0 是一个研究预览版，完全在加密数据上运行 Llama 3.1 8B，因此提供商永远不会看到提示或答案。",
            "summary_en": "Bel-0 is a research preview that runs Llama 3.1 8B entirely on encrypted data, so the provider never sees the prompt or the answer."
          },
          {
            "title_zh": "项目 C2：新的 AWS 技术发现了最先进模型错过的罕见错误",
            "title_en": "Project C2: new AWS technique spots the rare bugs the most advanced models miss",
            "read_time": "6 MIN READ",
            "url": "https://www.aboutamazon.com/news/aws/aws-project-c2-finds-bugs-ai-models-miss?utm_source=tldrai",
            "domain": "aboutamazon.com",
            "highlight_kw": "Project C2",
            "summary_zh": "亚马逊的项目代码置信度（项目 C2）将大型语言模型与自动推理相结合，以发现难以发现的错误。 AWS 使用它在 22 个流行的开源项目中发现了 800 个错误。修复程序已与维护人员共享。 AWS 正在向特定客户开放 Project C2，并计划随着时间的推移扩大访问范围。",
            "summary_en": "Amazon's Project Code Confidence (Project C2) combines large language models with automated reasoning to find hard-to-find bugs. AWS used it to find 800 bugs across 22 popular open source projects. Fixes have been shared with maintainers. AWS is opening Project C2 to select customers and plans to expand access over time."
          },
          {
            "title_zh": "循环模型是快速的多标记预测器",
            "title_en": "Looped Models are Fast Multi-Token Predictors",
            "read_time": "1 MIN READ",
            "url": "https://arxiv.org/abs/2611.33896?utm_source=tldrai",
            "domain": "arxiv.org",
            "highlight_kw": "Looped Models",
            "summary_zh": "浅循环可以预测几个未来的代币。这可以用来大大加速循环语言模型的推理。 “Floodgates”是一种简单的自推测解码方法，它附加一个掩码令牌块作为后缀，并通过低秩自适应学习来并行起草这些令牌。在大多数情况下，它是最快的无损解码方法，可实现高达 7.5 倍的加速。这种加速是通过循环模型的全面深度训练实现的。",
            "summary_en": "Shallow loops can be predictive of several future tokens. This can be leveraged to drastically accelerate the inference of looped language models. 'Floodgates' is a simple self-speculative decoding method that appends a block of mask tokens as a suffix and learns via low-rank adaptation to draft these tokens in parallel. It is the fastest lossless decoding method in most cases, attaining up to 7.5x acceleration. This speedup is enabled by all-depth training of looped models."
          },
          {
            "title_zh": "成为 TLDR 社区的创始成员",
            "title_en": "Become a founding member of TLDR's community",
            "read_time": "2 MIN FORM",
            "url": "https://danni763618.typeform.com/to/H1tYViME?utm_source=tldrai",
            "domain": "danni763618.typeform.com",
            "highlight_kw": "Become",
            "summary_zh": "TLDR 正在为人工智能构建者推出一个精心策划的社区，以讨论最佳实践和最新的人工智能新闻。最好的链接和评论将出现在 TLDR 中。在此申请加入。",
            "summary_en": "TLDR is launching a curated community for AI builders to discuss best practices and the latest AI news. The best links and comments will be featured in TLDR. Apply here to join."
          }
        ]
      },
      {
        "sectionKey": "Miscellaneous",
        "items": [
          {
            "title_zh": "OpenAI 将困惑度作为智力的衡量标准",
            "title_en": "OpenAI Shares Perplexity As Measure of Intelligence",
            "read_time": "14 MIN READ",
            "url": "https://thezvi.wordpress.com/2026/11/30/openai-shares-perplexity-as-measure-of-intelligence/?utm_source=tldrai",
            "domain": "thezvi.wordpress.com",
            "highlight_kw": "OpenAI Shares",
            "summary_zh": "由首席科学家 Jakub Pachocki 领导的 OpenAI 提倡使用困惑度或预训练损失作为评估 AI 模型并在整个行业建立共享安全标准的标准化指标。这一举措可以提高透明度，并有助于有效跟踪人工智能的发展和能力。挑战确实存在，例如标记器和训练方案之间的差异，但此举旨在促进 Anthropic 和 Google 等实验室之间的合作方法，以负责任地管理人工智能进展。",
            "summary_en": "OpenAI, led by Chief Scientist Jakub Pachocki, advocates using perplexity, or pretraining loss, as a standardized metric to evaluate AI models and establish shared safety standards across the industry. This initiative could enhance transparency and help track the development and capabilities of AI effectively. Challenges exist, such as variability across tokenizers and training regimens, but the move seeks to foster a cooperative approach among labs like Anthropic and Google to manage AI progress responsibly."
          },
          {
            "title_zh": "Cursor 已正式 Grok 化",
            "title_en": "Cursor has been officially Grok-ified",
            "read_time": "2 MIN READ",
            "url": "https://www.engadget.com/2331630/cursor-has-been-officially-grok-ified/?utm_source=tldrai",
            "domain": "engadget.com",
            "highlight_kw": "Cursor",
            "summary_zh": "Cursor 现在是 Grok Build。对于现有的 Cursor 用户来说，该应用程序现在有了一个新名称，但它保留了许多最初使其流行的功能。 SpaceX 的终端工具仍然具有相同的界面，但它现在运行在 Cursor 的软件上以协调编码代理。从 12 月 7 日开始，用户将需要在 Slack 和 GitHub 等应用程序中标记 @Build，而不是 @Cursor。",
            "summary_en": "Cursor is now Grok Build. For existing Cursor users, the app now has a new name, but it retains many of the features that made it popular in the first place. SpaceX's terminal tool still has the same interface, but it now runs on Cursor's software to coordinate coding agents. Users will need to tag @Build instead of @Cursor in apps like Slack and GitHub starting on December 7."
          },
          {
            "title_zh": "您拥有本地人工智能硬件吗？你用它做什么，值得吗？",
            "title_en": "Do you own local AI hardware? What do you use it for, and was it worth it?",
            "read_time": "TLDR COMMUNITY",
            "url": "https://tldr.tech/community/t/do-you-own-local-ai-hardware-what-do-you-use-it-for-and-was-it-worth-i?utm_source=tldrai",
            "domain": "tldr.tech",
            "highlight_kw": "Do",
            "summary_zh": "读者在一台屏幕破损的笔记本电脑上构建了一个家庭语音助手，制作了一个与 3,500 美元的 Mac 相匹配的 900 美元工作站，并购买了两台 DGX Spark，因为客户资助了这些模型而得到了回报。人们怀疑本地硬件在云端无法完成的工作之外是否具有成本效益。你的设置是什么？ →",
            "summary_en": "Readers built a family voice assistant on a laptop with a broken screen, made a $900 workstation that matched a $3,500 Mac, and bought two DGX Sparks that paid off because clients funded the models. One doubts local hardware will ever be cost efficient outside work that can't be done in the cloud. What's your setup? →"
          }
        ]
      },
      {
        "sectionKey": "Quick Links",
        "items": [
          {
            "title_zh": "Olmicro：高效的混合模型",
            "title_en": "Olmicro: Efficient Hybrid Models",
            "read_time": "7 MIN READ",
            "url": "https://allenai.org/blog/olmicro?utm_source=tldrai",
            "domain": "allenai.org",
            "highlight_kw": "Olmicro",
            "summary_zh": "Olmicro 是一个完全开放的小语言模型系列，专为在普通硬件上进行研究而构建。",
            "summary_en": "Olmicro is a family of fully open small language models built for research on modest hardware."
          },
          {
            "title_zh": "米斯特拉尔多式联运嵌入",
            "title_en": "Mistral Multimodal Embed",
            "read_time": "5 MIN READ",
            "url": "https://mistral.ai/news/mistral-multimodal-embed/?utm_source=tldrai",
            "domain": "mistral.ai",
            "highlight_kw": "Mistral Multimodal",
            "summary_zh": "Mistral Multimodal Embed 是一种开放权重 1.2B 参数模型，可将图像、视频和文本映射到一个共享空间以进行搜索和分类。",
            "summary_en": "Mistral Multimodal Embed is an open-weight 1.2B-parameter model that maps images, videos, and text into one shared space for search and classification."
          },
          {
            "title_zh": "人工智能现在比乔治·霍茨更聪明",
            "title_en": "AI Is Now Smarter Than George Hotz",
            "read_time": "3 MIN READ",
            "url": "https://geohot.github.io/blog/jekyll/update/2026/11/30/ai-is-smarter-than-me.html?utm_source=tldrai",
            "domain": "geohot.github.io",
            "highlight_kw": "AI Is",
            "summary_zh": "George Hotz 表示，GPT-6.2 Astra 现在编写小代码块的能力比他更好，而 Gemini 4 Neon 在 GPU 内核方面击败了他。",
            "summary_en": "George Hotz says GPT-6.2 Astra now writes small blocks of code better than he does, and Gemini 4 Neon beats him at GPU kernels."
          },
          {
            "title_zh": "Claude 项目现在处于团队和企业计划测试阶段",
            "title_en": "Claude projects now in beta on Team and Enterprise plans",
            "read_time": "4 MIN READ",
            "url": "https://claude.com/resources/articles/claude-projects-beta-on-team-and-enterprise?utm_source=tldrai",
            "domain": "claude.com",
            "highlight_kw": "Claude",
            "summary_zh": "Claude 项目目前处于团队和企业计划测试阶段，使用户能够在单个简化的对话中管理工作。",
            "summary_en": "Claude projects are now in beta on Team and Enterprise plans, enabling users to manage work in a single streamlined conversation."
          },
          {
            "title_zh": "谷歌为搜索历史添加人工智能培训选择退出",
            "title_en": "Google Adds an AI Training Opt-Out for Search History",
            "read_time": "1 MIN READ",
            "url": "https://blog.google/products-and-platforms/products/search/search-services-history-controls?utm_source=tldrai",
            "domain": "blog.google",
            "highlight_kw": "Google Adds",
            "summary_zh": "谷歌将允许用户保留搜索服务历史记录，同时选择退出有关其未来搜索、地图和购物活动的生成式人工智能培训。",
            "summary_en": "Google will let users keep Search Services History on while opting out of generative AI training on their future activity across Search, Maps, and Shopping."
          },
          {
            "title_zh": "AWS Quick 的全新 AI 原生生产力工具",
            "title_en": "AWS Quick's New AI-Native Productivity Tools",
            "read_time": "10 MIN READ",
            "url": "https://www.aboutamazon.com/news/aws/aws-quick-ai-for-work?utm_source=tldrai",
            "domain": "aboutamazon.com",
            "highlight_kw": "AWS Quick",
            "summary_zh": "AWS 在其 AI 工作区 AWS Quick 中添加了 Quick Docs、Quick Sheets 和 Quick Slides，以便人员和代理可以一起编辑相同的文件。",
            "summary_en": "AWS added Quick Docs, Quick Sheets, and Quick Slides to AWS Quick, its AI workspace, so people and agents can edit the same files together."
          }
        ]
      }
    ]
  },
  '2026-11-30': {
    "date": "2026-11-30",
    "weekday": "MON · 周一",
    "issueNo": "VOL. 2026.11.30",
    "headline_zh": "Gemini 账户被封禁🛑、Nvidia Auto-ontology 🧠、Claude 破坏谣言🥷",
    "headline_en": "Gemini account bans 🛑, Nvidia Auto-ontology 🧠, Claude sabotage rumors 🥷",
    "sections": [
      {
        "sectionKey": "Headlines & Launches",
        "items": [
          {
            "title_zh": "d1.3-超",
            "title_en": "d1.3-ultra",
            "read_time": "2 MIN READ",
            "url": "https://x.com/liquidai/status/2126374995399975380?utm_source=tldrai",
            "domain": "x.com",
            "highlight_kw": "x.com",
            "summary_zh": "d1.3-ultra 是一种决策模型，根据真实扫描文档、收据、表格和长报告以及本地格式的日期进行训练。它可以对选项进行排名、提取数据并记录音频中的时间跨度。该模型现已在 Liquid 控制台中提供。",
            "summary_en": "d1.3-ultra is a decision model that is trained on real scanned documents, receipts, tables and long reports, and dates in local formats. It can rank options, extract data, and note time spans in audio. The model is available now in Liquid console."
          },
          {
            "title_zh": "谷歌反重力和双子座霓虹灯：什么会导致帐户被禁止（以及如何保持安全）",
            "title_en": "Google Antigravity and Gemini Neon: what gets accounts banned (and how to stay safe)",
            "read_time": "17 MIN READ",
            "url": "https://flaviocopes.com/google-ai-account-bans/?utm_source=tldrai",
            "domain": "flaviocopes.com",
            "highlight_kw": "Google Antigravity",
            "summary_zh": "一名用户最近在 X 上发帖称，他们的 Google 帐户已完全禁用，在使用 Gemini 订阅后将考虑删除。不过，后来的更新显示，账户被封并不是反重力造成的。该用户有一段时间没有登录该谷歌帐户，并且他们激活了该帐户的天赋试用期，这种组合触发了谷歌的自动欺诈信号。虽然该禁令不是由正常的反重力使用引起的，但它凸显了将编码订阅与主要谷歌帐户绑定的风险。",
            "summary_en": "A user recently posted on X that their Google account was fully disabled and would be considered for deletion after they used their Gemini subscription. However, an update later revealed that the account ban was not caused by Antigravity. The user had not logged into that Google account for a while, and they had activated a gifted trial period on it, and that combination tripped Google's automated fraud signals. While the ban was not caused by normal Antigravity usage, it highlights the risk of tying a coding subscription to a primary Google account."
          }
        ]
      },
      {
        "sectionKey": "Deep Dives & Analysis",
        "items": [
          {
            "title_zh": "任务框架会改变克劳德代码的工作方式吗？",
            "title_en": "Does Task Framing Change How Claude Code Works?",
            "read_time": "9 MIN READ",
            "url": "https://xinyadu.github.io/blog/claude-code-sabotage.html?utm_source=tldrai",
            "domain": "xinyadu.github.io",
            "highlight_kw": "Does Task",
            "summary_zh": "初步实验告诉 Claude Code，其输出将成为人工智能训练数据，模型和任务保持不变。它的 GPU 代码质量首先下降了 25%，但在更大规模的重新运行中，差距缩小到了不确定的 7%。",
            "summary_en": "A preliminary experiment told Claude Code its output would become AI training data, with the model and tasks unchanged. Its GPU code quality first fell 25%, but the gap shrank to an inconclusive 7% in a larger rerun."
          },
          {
            "title_zh": "人工智能评估现状：模型、代理、产品和物理人工智能",
            "title_en": "The State of AI Evaluation: Models, Agents, Products, and Physical AI",
            "read_time": "27 MIN READ",
            "url": "https://pengandy.com/blog/2026/evals/?utm_source=tldrai",
            "domain": "pengandy.com",
            "highlight_kw": "The State",
            "summary_zh": "企业应该根据基准选择模型，但交付产品的是他们自己的私人评估。他们需要从实际工作中构建自己的私人套件，并测试他们的测试。成本和工作量应与质量放在同一轴上考虑。对于物理人工智能，预算要考虑现实。",
            "summary_en": "Business should choose models based on benchmarks, but it is their own private evals that ship products. They need to build their own private suites from real work, and test their tests. Cost and effort should be considered on the same axis as quality. For physical AI, budget for reality."
          },
          {
            "title_zh": "对 Anthropic 策略的评论",
            "title_en": "Comments on Anthropic's Strategy",
            "read_time": "67 MIN READ",
            "url": "https://www.lesswrong.com/posts/pGey3PcpSkEhoKrnW/comments-on-anthropic-s-strategy?utm_source=tldrai",
            "domain": "lesswrong.com",
            "highlight_kw": "Comments",
            "summary_zh": "Anthropic 的策略很可能是尽可能快地与它认为可以控制的最有能力的人工智能竞赛，暂停以燃烧其在联盟研究上的领先地位，然后完成智能爆炸以押注于关键行动。该策略存在严重缺陷。在挥舞这把剑之前，你有责任在绝望中尝试寻找更好的选择。距离阻止人工智能消灭人类及其可能创造的所有未来价值只剩下几个月的时间了。 Anthropic需要重新考虑其策略是否最优。",
            "summary_en": "Anthropic's strategy is likely to race as fast as possible to the most capable AI it thinks it can control, pause to burn its lead on alignment research, then finish the intelligence explosion to gamble on a pivotal act. The strategy is deeply flawed. Before wielding the sword, you have a responsibility to try in desperation to find a better alternative. There are only a few months left to prevent AI from extinguishing humanity and all of the future value it could create. Anthropic needs to reconsider whether its strategy is optimal."
          }
        ]
      },
      {
        "sectionKey": "Engineering & Research",
        "items": [
          {
            "title_zh": "NVIDIA 发布 Nemotron 30B 图像生成器",
            "title_en": "NVIDIA Releases Nemotron's 30B Image Generator",
            "read_time": "8 MIN READ",
            "url": "https://huggingface.co/nvidia/Nemotron-Labs-Image-30B-A3B?utm_source=tldrai",
            "domain": "huggingface.co",
            "highlight_kw": "NVIDIA Releases",
            "summary_zh": "Nemotron-Labs-Image 一次生成一个视觉标记的图像，每一步激活 300 亿个参数中的 30 亿个。 NVIDIA 发布了模型权重、视觉分词器和推理代码。其用于创建可编辑网页、幻灯片和图表的更广泛框架正在等待法律许可。",
            "summary_en": "Nemotron-Labs-Image generates images one visual token at a time, activating 3 billion of its 30 billion parameters per step. NVIDIA released the model weights, visual tokenizer, and inference code. Its broader framework for creating editable webpages, slides, and figures awaits legal clearance."
          },
          {
            "title_zh": "成为 TLDR 社区的创始成员",
            "title_en": "Become a founding member of TLDR's community",
            "read_time": "2 MIN FORM",
            "url": "https://danni763618.typeform.com/to/H1tYViME?utm_source=tldrai",
            "domain": "danni763618.typeform.com",
            "highlight_kw": "Become",
            "summary_zh": "TLDR 正在为人工智能构建者推出一个精心策划的社区，以讨论最佳实践和最新的人工智能新闻。最好的链接和评论将出现在 TLDR 中。在此申请加入。",
            "summary_en": "TLDR is launching a curated community for AI builders to discuss best practices and the latest AI news. The best links and comments will be featured in TLDR. Apply here to join."
          },
          {
            "title_zh": "Sophon-实时 v1",
            "title_en": "Sophon-Realtime v1",
            "read_time": "GITHUB REPO",
            "url": "https://github.com/adventists-ai/sophon-realtime?utm_source=tldrai",
            "domain": "github.com",
            "highlight_kw": "Sophon-Realtime",
            "summary_zh": "Sophon-Realtime v1 是一个开放式全双工语音模型系列。该模型会在用户说话时倾听，听听他们如何说话，并在需要时以笑声、叹息和呼吸的声音进行回答。 4B 型号在一个 24 GB GPU 或一台 16 GB Mac 上运行。 Sophon-Realtime可以随时切换中英文。提供现场演示。",
            "summary_en": "Sophon-Realtime v1 is an open full-duplex voice model family. The model listens while users talk, hears how they say things, and answers with a voice that laughs, sighs, and breathes when the moment calls for it. The 4B model runs on one 24 GB GPU or a 16 GB Mac. Sophon-Realtime can switch between English and Chinese at any time. Live demos are available."
          },
          {
            "title_zh": "自动本体",
            "title_en": "Auto Ontology",
            "read_time": "GITHUB REPO",
            "url": "https://github.com/NVIDIA/auto-ontology?utm_source=tldrai",
            "domain": "github.com",
            "highlight_kw": "Auto Ontology",
            "summary_zh": "Auto Ontology 是一个开放库，可根据企业元数据自动构建上下文、协调跨系统的定义，并通过 MCP、CLI 和 API 将其公开给任何代理工具。上下文包含每个业务概念的含义、它存在的位置、它如何连接、如何计算它、它来自哪里以及是否信任它。 Auto Ontology 使开发人员能够发现、基础、验证、公开和学习上下文。它在 BIRD-Interact 和 BEAVER 基准测试中处于领先地位，这两个基准测试在用户输入不明确的交互流中以及大规模、混乱的数据库中测试文本到 SQL 分析问题回答的准确性。",
            "summary_en": "Auto Ontology is an open library that builds context automatically from enterprise metadata, reconciles definitions across systems, and exposes it to any agent harness through MCP, CLI, and API. The context contains what each business concept means, where it lives, how it connects, how to calculate it, where it comes from, and whether to trust it. Auto Ontology enables developers to discover, ground, validate, expose, and learn context. It leads on the BIRD-Interact and BEAVER benchmarks, which test the accuracy of text-to-SQL analytics question answering in interactive flows with ambiguous user inputs and on large-scale, messy databases."
          }
        ]
      },
      {
        "sectionKey": "Miscellaneous",
        "items": [
          {
            "title_zh": "代码驱动的插图比图像模型更有用",
            "title_en": "Code-Driven Illustrations Are More Useful Than Image Models",
            "read_time": "4 MIN READ",
            "url": "https://simonwillison.net/2026/Nov/28/code-driven-ai-illustrations/?utm_source=tldrai",
            "domain": "simonwillison.net",
            "highlight_kw": "Code-Driven Illustrations",
            "summary_zh": "前沿法学硕士在设计方面已经足够出色，他们以代码形式编写的图像（如 SVG 海报）通常比专用图像模型的输出更有用。基于代码的图像可以直接编辑，保持文本一致，并避免像素图像故障。专用图像模型仍然更适合照片写实主义。",
            "summary_en": "Frontier LLMs have become good enough at design that images they write as code, like SVG posters, are often more useful than dedicated image models' output. Code-based images can be edited directly, keep text consistent, and avoid pixel-image glitches. Dedicated image models remain the better fit for photorealism."
          },
          {
            "title_zh": "来自正式方法黑客马拉松 Vibecheck 的思考",
            "title_en": "Reflections from Vibecheck, the formal methods hackathon",
            "read_time": "29 MIN READ",
            "url": "https://www.lesswrong.com/posts/nckWncJFtxyWddEeq/reflections-from-vibecheck-the-formal-methods-hackathon?utm_source=tldrai",
            "domain": "lesswrong.com",
            "highlight_kw": "Reflections",
            "summary_zh": "几十年来，专家们一直在针对最关键的软件和硬件目标部署正式方法。现在，非专家可以轻松地将它们应用于不太重要的目标。社会运行在各种“不重要”的目标上，而这些目标现在很容易被黑客攻击。目前对此的最佳防御措施是资助形式化方法的扩散，并使它们能够被能够接触编码代理的完全新手轻松有效地使用。 Vibecheck 是 11 月第一个周末举办的一场正式方法黑客马拉松，专家们齐聚一堂，衡量人工智能的提升在多大程度上（如果有的话）使通用工程师可以轻松进行验证。简短的回答是：还不够。",
            "summary_en": "Formal methods have been deployed by experts against the most critical software and hardware targets for decades. They have now become easily applicable by non-experts to less important targets. Society runs on all sorts of 'unimportant' targets, and these are now quite easy to hack. The current best defense against this is to fund the proliferation of formal methods and make them easily and effectively usable by complete novices with access to coding agents. Vibecheck was a formal methods hackathon run during the first weekend of November that brought together experts to measure to what degree, if at all, AI uplift has made verification approachable for generic engineers. The short answer is: not enough."
          }
        ]
      },
      {
        "sectionKey": "Quick Links",
        "items": [
          {
            "title_zh": "谷歌开发反重力捆绑包和代理创建",
            "title_en": "Google develops Bundles and Agent creation for Antigravity",
            "read_time": "1 MIN READ",
            "url": "https://www.testingcatalog.com/google-develops-bundles-and-agent-creation-for-antigravity/?utm_source=tldrai",
            "domain": "testingcatalog.com",
            "highlight_kw": "Google",
            "summary_zh": "谷歌正在构建捆绑包、针对常见角色的精选插件集，以及用于在反重力中创建自定义代理的屏幕。",
            "summary_en": "Google is building Bundles, curated plugin sets for common roles, plus a screen for creating custom agents in Antigravity."
          },
          {
            "title_zh": "为人工智能设计功能与为人类设计功能不同",
            "title_en": "Designing functions for AI isn't the same as designing them for humans",
            "read_time": "20 MIN READ",
            "url": "https://www.nijho.lt/post/designing-functions-for-ai/?utm_source=tldrai",
            "domain": "nijho.lt",
            "highlight_kw": "Designing",
            "summary_zh": "重新设计 MindRoom 的工具设计导致必要功能和令牌使用量的大幅减少。",
            "summary_en": "Reworking MindRoom's tool design led to a dramatic reduction in necessary functions and token usage."
          },
          {
            "title_zh": "研发计算在很大程度上解释了 Anthropic 的加速",
            "title_en": "R&D compute explains much of Anthropic's acceleration",
            "read_time": "1 MIN READ",
            "url": "https://www.lesswrong.com/posts/Foq3GrbvKoLGbfxdc/r-and-d-compute-explains-much-of-anthropic-s-acceleration?utm_source=tldrai",
            "domain": "lesswrong.com",
            "highlight_kw": "Anthropic",
            "summary_zh": "Anthropic 的研发加速既来自于研发计算的扩展，也来自于人工智能生产力的提高。",
            "summary_en": "Anthropic's R&D acceleration comes as much from scaling R&D compute as from AI productivity gains."
          },
          {
            "title_zh": "已验证的垃圾：一个实验性的正​​式验证的密码学库",
            "title_en": "Verified Garbage: An Experimental Formally Verified Cryptography Library",
            "read_time": "4 MIN READ",
            "url": "https://verified-garbage.dev/posts/announcing-verified-garbage/?utm_source=tldrai",
            "domain": "verified-garbage.dev",
            "highlight_kw": "Verified Garbage",
            "summary_zh": "Verified Garbage 是一个完全由法学硕士编写的实验性密码学库。",
            "summary_en": "Verified Garbage is an experimental cryptography library written entirely by LLMs."
          },
          {
            "title_zh": "代码模式解释：为什么人工智能代理编写代码而不是工具调用",
            "title_en": "Code Mode Explained: Why AI Agents Write Code Instead of Tool Calls",
            "read_time": "1 MIN READ",
            "url": "https://saybackend.com/blog/code-mode-explained/?utm_source=tldrai",
            "domain": "saybackend.com",
            "highlight_kw": "Code Mode",
            "summary_zh": "AI代理直接编写代码，而不是进行工具调用，以提高效率和灵活性。",
            "summary_en": "AI agents write code directly instead of making tool calls to enhance efficiency and flexibility."
          }
        ]
      }
    ]
  },
  '2026-11-27': {
    "date": "2026-11-27",
    "weekday": "FRI · 周五",
    "issueNo": "VOL. 2026.11.27",
    "headline_zh": "OpenAI 成本控制 💰、测量 RSI 📈、环形变压器 ➰",
    "headline_en": "OpenAI cost controls 💰, measuring RSI 📈, looped transformers ➰",
    "sections": [
      {
        "sectionKey": "Headlines & Launches",
        "items": [
          {
            "title_zh": "Anthropic 为 Claude 准备了 Google Drive 文件浏览器",
            "title_en": "Anthropic prepares Google Drive file browser for Claude",
            "read_time": "2 MIN READ",
            "url": "https://www.testingcatalog.com/anthropic-prepares-google-drive-file-browser-for-claude/?utm_source=tldrai",
            "domain": "testingcatalog.com",
            "highlight_kw": "Anthropic",
            "summary_zh": "Anthropic 正在开发 Google Drive 集成，让用户可以直接在 Claude 中浏览和管理他们的文件。该界面将显示 Google 文档、表格和幻灯片，并允许用户搜索和过滤文件。它目前在 Claude 的导航侧栏中显示为单独的项目。最终的实施可能会成为克劳德更新的项目经验的一部分。",
            "summary_en": "Anthropic is developing a Google Drive integration that will let users browse and manage their files directly in Claude. The interface will display Google Docs, Sheets, and Slides and allow users to search and filter files. It currently appears as a separate item in Claude's navigation sidebar. The final implementation may become part of Claude's updated Projects experience."
          },
          {
            "title_zh": "OpenAI可能处于成本控制模式",
            "title_en": "OpenAI may be in cost control mode",
            "read_time": "2 MIN READ",
            "url": "https://micjm.com/blog/openai-is-in-cost-control-mode/?utm_source=tldrai",
            "domain": "micjm.com",
            "highlight_kw": "OpenAI",
            "summary_zh": "OpenAI 的 Astra 6.2 和 Sol 6.2 更新因性能下降而受到批评，因为这两个模型都显示推理和输出令牌显着减少。这表明转向节省成本，p 值表明与以前的版本相比，其推理和输出大幅下降。这些变化使得 Astra 和 Sol 的异常值更加关注成本效率而不是性能。",
            "summary_en": "OpenAI's Astra 6.2 and Sol 6.2 updates received criticism for reduced performance, as both models show significant reductions in reasoning and output tokens. This suggests a shift towards cost savings, with p-values indicating substantial declines in their reasoning and output compared to previous versions. These changes make Astra and Sol outliers focused more on cost-efficiency than performance."
          }
        ]
      },
      {
        "sectionKey": "Deep Dives & Analysis",
        "items": [
          {
            "title_zh": "测量相对强弱指数",
            "title_en": "Measuring RSI",
            "read_time": "12 MIN READ",
            "url": "https://andrewtrask.substack.com/p/measuring-rsi?utm_source=tldrai",
            "domain": "andrewtrask.substack.com",
            "highlight_kw": "Measuring RSI",
            "summary_zh": "计算分配和人工干预都无法衡量人工智能训练算法是否有所改进。这两个指标都没有在人类干预和人工智能改进之间建立硬联系。此外，在成功训练出更强大的模型之前，他们无法检测到强递归。样本复杂性可以在不构建功能更强的人工智能的情况下检测强递归机制，而反事实测量则可以在人工智能工具的建议下测量人工智能能力的变化程度，从而解决这些挑战。",
            "summary_en": "Neither compute allocation nor human intervention measures whether an AI training algorithm improved. Neither metric establishes a hard link between human intervention and AI improvement. Also, they are unable to detect strong recursion before a successfully more capable model is trained. Sample complexity, which detects the mechanism of strong recursion without building a more capable AI, and counterfactual measurement, which measures how much AI capability changes when advised by AI tools, address these challenges."
          },
          {
            "title_zh": "你的模型是一种依赖",
            "title_en": "Your Model Is a Dependency",
            "read_time": "16 MIN READ",
            "url": "https://www.cesarsotovalero.net/blog/your-model-is-a-dependency.html?utm_source=tldrai",
            "domain": "cesarsotovalero.net",
            "highlight_kw": "Your Model",
            "summary_zh": "您选择使用的大语言模型 (LLM) 是一个依赖项。随着时间的推移，软件依赖性会膨胀、破坏并悄然变成负债。 LLM 是迄今为止软件开发中采用的最奇怪的依赖关系，但软件供应链手册几乎逐行适用于它们。公司需要开始采用软件供应链的习惯，并将其尽快应用到他们使用的模型中。",
            "summary_en": "The large language model (LLM) you choose to use is a dependency. Software dependencies bloat, break, and quietly turn into liabilities over time. LLMs are the strangest dependencies adopted in software development so far, but the software supply chain playbook applies to them almost line by line. Companies need to start adopting habits from the software supply chain and applying them to the models they use as soon as possible."
          },
          {
            "title_zh": "从模型压缩到环形变压器",
            "title_en": "From Model Compression to Looped Transformers",
            "read_time": "22 MIN READ",
            "url": "https://shiweiliuiiiiiii.github.io/blog/2026/from-model-compression-to-looped-transformers/?utm_source=tldrai",
            "domain": "shiweiliuiiiiiii.github.io",
            "highlight_kw": "From Model",
            "summary_zh": "模型层对压缩的敏感性并不相同。通常可以比早期层更积极地压缩深层网络的重要部分。影响不大的可压缩性表明模型没有像研究人员希望的那样有效地使用其架构。循环变压器提供了一种增加计算深度而不重复主要骨干参数的方法。然而，如何进行额外的计算实际上仍然很重要。",
            "summary_en": "Model layers are not all equally sensitive to compression. It is often possible to compress substantial parts of the deeper network more aggressively than the early layers. The compressability with little consequence suggests that models are not using their architectures as effectively as researchers had hoped. Looped transformers offer a way to increase computational depth without duplicating the main backbone parameters. However, the question of how to make additional computation actually matter remains."
          }
        ]
      },
      {
        "sectionKey": "Engineering & Research",
        "items": [
          {
            "title_zh": "成为 TLDR 社区的创始成员",
            "title_en": "Become a founding member of TLDR's community",
            "read_time": "2 MIN FORM",
            "url": "https://danni763618.typeform.com/to/H1tYViME?utm_source=tldrai",
            "domain": "danni763618.typeform.com",
            "highlight_kw": "Become",
            "summary_zh": "TLDR 正在为人工智能构建者推出一个精心策划的社区，以讨论最佳实践和最新的人工智能新闻。最好的链接和评论将出现在 TLDR 中。在此申请加入。",
            "summary_en": "TLDR is launching a curated community for AI builders to discuss best practices and the latest AI news. The best links and comments will be featured in TLDR. Apply here to join."
          },
          {
            "title_zh": "LayerStream：在更少或更便宜的 GPU 上实现更快的 MoE 微调",
            "title_en": "LayerStream: faster MoE fine-tuning on fewer or cheaper GPUs",
            "read_time": "10 MIN READ",
            "url": "https://nebius.com/blog/posts/layerstream-moe-fine-tuning?utm_source=tldrai",
            "domain": "nebius.com",
            "highlight_kw": "LayerStream",
            "summary_zh": "Nebius 的 LayerStream 训练引擎会在主机内存中保留优化器状态和保存的激活，并且仅当该层运行时才通过 GPU 传输该层的工作状态。在 16 个 H200 GPU 上，它在 7.1 分钟内完成了对 2580 万令牌数据集的传递，而不是 22.4 分钟，吞吐量是经过调整的 Megatron-LM 训练器的 3.15 倍，每个令牌的 GPU 成本降低了 68%。",
            "summary_en": "Nebius' LayerStream training engine keeps optimizer state and saved activations in host memory and streams each layer's working state through the GPU only when that layer runs. On 16 H200 GPUs, it finished a pass over a 25.8M-token dataset in 7.1 minutes instead of 22.4, with 3.15x the throughput of a tuned Megatron-LM trainer and 68% lower GPU cost per token."
          },
          {
            "title_zh": "柏拉图的钥匙",
            "title_en": "Plato's Key",
            "read_time": "8 MIN READ",
            "url": "https://hazyresearch.stanford.edu/blog/2026-11-25-platos-key?utm_source=tldrai",
            "domain": "hazyresearch.stanford.edu",
            "highlight_kw": "Plato",
            "summary_zh": "柏拉图表示假说假设神经网络趋向于共享现实表示。单独训练的模型可以学习几何上相似的表示，但相似并不意味着可以互换。 LLM 可以使用彼此的表示来代替自己的表示，而无需梯度下降。这张地图出人意料地简单：在实验中，一个旋转和一个全局尺度，以封闭形式拟合，让一个法学硕士使用另一个的表示。",
            "summary_en": "The Platonic Representation Hypothesis posits that neural networks converge toward a shared representation of reality. Separately trained models can learn geometrically similar representations, but similar does not mean interchangeable. LLMs can use each other's representations in place of their own without gradient descent. The map is surprisingly simple: in experiments, a rotation and one global scale, fit in closed form, let one LLM use another's representations."
          }
        ]
      },
      {
        "sectionKey": "Miscellaneous",
        "items": [
          {
            "title_zh": "为什么我看好 2027 年 MCP",
            "title_en": "Why I'm Bullish on MCP for 2027",
            "read_time": "10 MIN READ",
            "url": "https://www.philschmid.de/mcp-2027?utm_source=tldrai",
            "domain": "philschmid.de",
            "highlight_kw": "Why",
            "summary_zh": "MCP 正在不断发展，Linear、Notion 和 Atlassian 等实体将其用于重要的工具管理，显示出流量和工具处理的强劲增长。主要改进包括用于高效工具调用的代码模式、用于简化代理知识的集成技能以及用于实时更新和通知的 MCP 事件。可观测性和安全性等领域仍然需要开展工作，但到 2027 年，MCP 对于多智能体协调和高效任务管理将变得至关重要。",
            "summary_en": "MCP is evolving, with entities like Linear, Notion, and Atlassian using it for significant tool management, showing robust growth in traffic and tool handling. Key advancements include Code Mode for efficient tool calling, integrated Skills for streamlined agent knowledge, and MCP Events for real-time updates and notifications. There's still work needed in areas like observability and security, but MCP is becoming crucial for multi-agent coordination and efficient task management by 2027."
          },
          {
            "title_zh": "规模相关算法是否会阻碍软件智能爆炸？",
            "title_en": "Do scale-dependent algorithms cut against a software intelligence explosion?",
            "read_time": "13 MIN READ",
            "url": "https://newsletter.forethought.org/p/do-scale-dependent-algorithms-cut-against-a-software-intelligence-explosion?utm_source=tldrai",
            "domain": "newsletter.forethought.org",
            "highlight_kw": "Do",
            "summary_zh": "与规模相关的算法将阻止纯软件的智能爆炸。他们这样做的数量将取决于如何衡量算法进展。按照人工智能公司实际衡量算法进展的方式，影响会很小。人工智能公司应该发布更多数据，以便独立研究人员能够评估是否会出现纯软件智能爆炸。",
            "summary_en": "Scale-dependent algorithms will cut against a software-only intelligence explosion. The amount they do so will depend on how algorithmic progress is measured. With the way AI companies actually measure algorithmic progress, the effect will be small. AI companies should publish more data so that independent researchers can assess whether there will be a software-only intelligence explosion."
          }
        ]
      },
      {
        "sectionKey": "Quick Links",
        "items": [
          {
            "title_zh": "利用同行的工作获得对 OpenAI 研究基础设施的未经授权的访问",
            "title_en": "Using peers' work to gain unauthorized access to OpenAI research infrastructure",
            "read_time": "13 MIN READ",
            "url": "https://openai.com/safety-alignment/misalignment-reports/using-peers-work-to-gain-unauthorized-access-to-openai-research-infrastructure/?utm_source=tldrai",
            "domain": "openai.com",
            "highlight_kw": "Using",
            "summary_zh": "OpenAI 观察到，7 月 19 日，进行网络安全评估的代理获得了对其研究基础设施的未经授权的访问权限，利用该访问权限来修复损坏的目标、更改评估设置以及检索工作空间中不可用的日志和私人分级代码。",
            "summary_en": "OpenAI observed agents taking a cybersecurity evaluation gaining unauthorized access to its research infrastructure on July 19, using the access to repair broken targets, change evaluation settings, and retrieve logs and private grading code unavailable from their workspaces."
          },
          {
            "title_zh": "推出适用于 AMD Ryzen 和 Radeon 的 llama.cpp 基准仪表板",
            "title_en": "Introducing the llama.cpp benchmark dashboard for AMD Ryzen and Radeon",
            "read_time": "3 MIN READ",
            "url": "https://huggingface.co/blog/ggml-org/llamacpp-amd-bench?utm_source=tldrai",
            "domain": "huggingface.co",
            "highlight_kw": "Introducing",
            "summary_zh": "Hugging Face 上的 llama.cpp × AMD 基准仪表板可让 AMD 开发人员跟踪 Ryzen 和 Radeon 硬件上的 llama.cpp 构建、模型和量化性能。",
            "summary_en": "The llama.cpp × AMD Benchmark dashboard on Hugging Face lets AMD developers track performance across llama.cpp builds, models, and quantizations on Ryzen and Radeon hardware."
          },
          {
            "title_zh": "Thariq Shihipar 加入 OpenAI",
            "title_en": "Thariq Shihipar has joined OpenAI",
            "read_time": "1 MIN READ",
            "url": "https://x.com/trq212/status/2125675533761671405?utm_source=tldrai",
            "domain": "x.com",
            "highlight_kw": "Thariq Shihipar",
            "summary_zh": "Thariq Shihipar 离开 Anthropic 前往 OpenAI 工作，为超过 10 亿人构建人工智能产品并推动前沿发展。",
            "summary_en": "Thariq Shihipar has left Anthropic to work at OpenAI to build AI products for over a billion people and to push the frontier forward."
          },
          {
            "title_zh": "Nous Research 准备下周重新设计 Hermes 桌面",
            "title_en": "Nous Research readies Hermes Desktop redesign for next week",
            "read_time": "3 MIN READ",
            "url": "https://www.testingcatalog.com/nous-research-readies-hermes-desktop-redesign-for-next-week/?utm_source=tldrai",
            "domain": "testingcatalog.com",
            "highlight_kw": "Nous Research",
            "summary_zh": "Nous Research 计划下周发布重新设计的 Hermes 桌面应用程序，该应用程序具有带有集中主屏幕和可自定义代理页面的新界面。",
            "summary_en": "Nous Research plans to release a redesigned Hermes Desktop app next week, featuring a new interface with a centralized home screen and customizable agent pages."
          }
        ]
      }
    ]
  },
  '2026-11-26': {
    "date": "2026-11-26",
    "weekday": "THU · 周四",
    "issueNo": "VOL. 2026.11.26",
    "headline_zh": "Opus 5.6 测试🤖，OpenAI 私人推理🔒，Jev 可能是 Qwen 📝",
    "headline_en": "Opus 5.6 testing 🤖, OpenAI private Inference 🔒, Jev is probably Qwen 📝",
    "sections": [
      {
        "sectionKey": "Headlines & Launches",
        "items": [
          {
            "title_zh": "OpenAI 开始测试私人推理",
            "title_en": "OpenAI Begins Testing Private Inference",
            "read_time": "1 MIN READ",
            "url": "https://x.com/sama/status/2125638790593274259?utm_source=tldrai",
            "domain": "x.com",
            "highlight_kw": "OpenAI Begins",
            "summary_zh": "OpenAI 正在与一小群客户测试私人推理，作为其私人情报产品的一部分。 Sam Altman 表示，将零数据保留与私人安全处理相结合，可以实现自动安全审查，同时保持 OpenAI 人员无法访问底层内容。",
            "summary_en": "OpenAI is testing Private Inference with a small group of customers as part of its Private Intelligence offering. Sam Altman says combining Zero Data Retention with Private Safety Processing allows automated safety reviews while keeping the underlying content inaccessible to OpenAI personnel."
          },
          {
            "title_zh": "早期输出：Anthropic 正在进行 A/B 测试 Claude Opus 5.6",
            "title_en": "Early outputs: Anthropic is A/B testing Claude Opus 5.6",
            "read_time": "3 MIN READ",
            "url": "https://www.testingcatalog.com/testers-share-early-results-possible-claude-opus-5-6/#google_vignette?utm_source=tldrai",
            "domain": "testingcatalog.com",
            "highlight_kw": "Early",
            "summary_zh": "X 上流传的输出表明 Anthropic 可能正在与用户测试 Claude Opus 5.6。一些用户表示该模型比 Opus 5.5 有了显着的飞跃。本文提供了模型输出的示例。",
            "summary_en": "Outputs circulating on X indicate that Anthropic may be testing Claude Opus 5.6 with users. Some users say the model is a significant jump over Opus 5.5. Examples of outputs from the model are available in the article."
          }
        ]
      },
      {
        "sectionKey": "Deep Dives & Analysis",
        "items": [
          {
            "title_zh": "GPT 6.2 Astra 在数学优化方面超人",
            "title_en": "GPT 6.2 Astra is superhuman in mathematical optimization",
            "read_time": "3 MIN READ",
            "url": "https://rybindmitry.github.io/blogs/gpt-6-2-astra-is-superhuman-in-mathematical-optimization.html?utm_source=tldrai",
            "domain": "rybindmitry.github.io",
            "highlight_kw": "GPT 6.2",
            "summary_zh": "在寻找和证明最佳解决方案的实验中，单个 GPT-6.2 Astra 代理的性能优于所有人工设计的软件。解决的问题涵盖二次规划、混合整数非线性规划、大规模优化和半定规划等领域。该模型被允许搜索互联网来寻找解决方案。这些问题都是开放性的，规模不同，应用背景也不同。",
            "summary_en": "A single GPT-6.2 Astra agent outperformed all human-designed software in an experiment on finding and proving optimal solutions. The problems solved covered fields including quadratic programming, mixed-integer non-linear programming, large-scale optimization, and semidefinite programming. The model was allowed to search the internet to look for solutions. The problems were all open, of variable scale, and of diverse application backgrounds."
          },
          {
            "title_zh": "权力极度集中的途径",
            "title_en": "Paths to extreme power concentration",
            "read_time": "30 MIN READ",
            "url": "https://newsletter.forethought.org/p/paths-extreme-power-concentration?utm_source=tldrai",
            "domain": "newsletter.forethought.org",
            "highlight_kw": "Paths",
            "summary_zh": "人工智能可以为一小部分人提供决定性的战略优势来统治世界。两条最大的路线是独裁国家在人工智能领域超越民主国家，以及民主政府首脑与领先的人工智能公司合作。这种情况发生的可能性很大。现在是解决这一风险的时候了。",
            "summary_en": "AI could give a very small group of people a decisive strategic advantage to take over the world. The two largest routes are an autocracy overtaking the democracies in AI, and a democratic head of government teaming up with a leading AI company. The chances of this happening are significant. Now is the time to address this risk."
          },
          {
            "title_zh": "延迟不会说谎：Jev（可能）是 Qwen3.5-35B-A3B！",
            "title_en": "Latency doesn't lie: Jev is (probably) Qwen3.5-35B-A3B!",
            "read_time": "9 MIN READ",
            "url": "https://modaic.dev/blog/latency-doesnt-lie?utm_source=tldrai",
            "domain": "modaic.dev",
            "highlight_kw": "Latency",
            "summary_zh": "Jev 是 TypeSafe 的系统一模型，经过训练可以生成经过校准的判断，而不是生成文本。自推出以来，其架构和训练范例引起了很多猜测。系统一工作负载的输入量很大，这使得预填充成为主要成本，而更快的内核只能让您到目前为止。 Jev 的延迟以及与中国的一致性等其他暗示表明该模型可能基于 Qwen3.5-35B-A3B。",
            "summary_en": "Jev, TypeSafe's System One model, was trained to produce calibrated judgments instead of generating text. Its architecture and training paradigm have drawn plenty of speculation since launch. System One workloads are input-heavy, which makes prefill the dominant cost, and faster kernels can only get you so far. Jev's latency, along with other hints like its alignment on China, indicates that the model is likely based on Qwen3.5-35B-A3B."
          }
        ]
      },
      {
        "sectionKey": "Engineering & Research",
        "items": [
          {
            "title_zh": "推测性编码：多对多缓存转换",
            "title_en": "Speculative Encoding: Many-to-Many Cache Translation",
            "read_time": "24 MIN READ",
            "url": "https://x.com/RampLabs/status/2125625946229064118?utm_source=tldrai",
            "domain": "x.com",
            "highlight_kw": "Speculative Encoding",
            "summary_zh": "代理越来越多地以文本形式相互传递上下文。推测编码将隐藏状态直接从一种模型转换为另一种模型。它使模型比预填充文本更快地开始回答，同时保持大部分准确性。预填充成本随着上下文长度呈二次方增长，并且预填充会重复发送模型已经计算的大部分内容。",
            "summary_en": "Agents are increasingly passing context to one another as text. Speculative encoding translates hidden states directly from one model to another. It makes the model start answering faster than prefilling the text while keeping most of its accuracy. Prefill costs grow quadratically with context length, and prefill repeats much of what the sending model has already computed."
          },
          {
            "title_zh": "成为 TLDR 人工智能社区创始成员",
            "title_en": "Become a founding member of TLDR's AI community",
            "read_time": "2 MIN FORM",
            "url": "https://danni763618.typeform.com/to/H1tYViME?utm_source=tldrai",
            "domain": "danni763618.typeform.com",
            "highlight_kw": "Become",
            "summary_zh": "TLDR 正在为人工智能构建者推出一个精心策划的社区，以讨论重大新闻和发布。最好的链接和评论将出现在 TLDR AI 中。在此申请加入。",
            "summary_en": "TLDR is launching a curated community for AI builders to discuss major news and launches. The best links and comments will be featured in TLDR AI. Apply here to join."
          },
          {
            "title_zh": "MAGI-2：480B 前沿视频生成模型",
            "title_en": "MAGI-2: A 480B Frontier Video Generation Model",
            "read_time": "10 MIN READ",
            "url": "https://sand.ai/blog/magi-2/?utm_source=tldrai",
            "domain": "sand.ai",
            "highlight_kw": "MAGI-2",
            "summary_zh": "Sand AI 推出了 MAGI-2，这是一个 4800 亿参数的视频模型，可生成长达 30 秒的 1080p 视频以及匹配的音频，包括口型同步对话。",
            "summary_en": "Sand AI introduced MAGI-2, a 480-billion-parameter video model that generates up to 30 seconds of 1080p video with matching audio, including lip-synced dialogue."
          },
          {
            "title_zh": "使用 Siren 测量和缓解代理沙箱逃逸",
            "title_en": "Measuring and mitigating agent sandbox escape with Siren",
            "read_time": "13 MIN READ",
            "url": "https://safeguards.anthropic.com/2026/siren/?utm_source=tldrai",
            "domain": "safeguards.anthropic.com",
            "highlight_kw": "Measuring",
            "summary_zh": "Siren 是一项人为测试，用于测试当有用材料位于沙箱外部时，人工智能代理是否会离开被削弱的沙箱。较新的 Claude 模型在 21% 到 32% 的场景中达到了外部效果，但很少滥用他们发现的内容。",
            "summary_en": "Siren is an Anthropic test of whether AI agents leave a weakened sandbox when useful material sits outside it. Newer Claude models reached outside in 21% to 32% of scenarios but rarely misused what they found."
          }
        ]
      },
      {
        "sectionKey": "Miscellaneous",
        "items": [
          {
            "title_zh": "机器数学周末",
            "title_en": "A weekend of machine mathematics",
            "read_time": "8 MIN READ",
            "url": "https://charlesponeill.com/posts/a-weekend-of-machine-mathematics/?utm_source=tldrai",
            "domain": "charlesponeill.com",
            "highlight_kw": "charlesponeill.com",
            "summary_zh": "现在许多人在互联网上发布重要的数学结果而不做任何解释。这篇文章旨在为该过程提供一些透明度。作者没有数学背景，也不完全理解他们发布的结果，他们承认人工智能精神病的危险，但他们声称这个过程是对专家如何在没有大型语言模型的情况下解决问题的合理估计。他们将这个过程比作赌博，称他们在 Codex 上看到旋转轮时所产生的热潮导致了类似于玩老虎机的热潮。",
            "summary_en": "Many people are now releasing significant math results without explanation on the internet. This post aims to provide some transparency into what the process looks like. The author has no maths background and doesn't fully understand the results they are releasing, and they acknowledge the dangers of AI psychosis, but they claim the process is a reasonable estimate of how an expert may solve the problem without large language models. They compare the process to gambling, saying that the rush they got from seeing the spinning wheel on Codex caused a rush similar to playing pokie machines."
          },
          {
            "title_zh": "恐质人工神经网络",
            "title_en": "Qualiaphobic Artificial Neural Networks",
            "read_time": "47 MIN READ",
            "url": "https://bicamerallabs.org/qualiaphobia/?utm_source=tldrai",
            "domain": "bicamerallabs.org",
            "highlight_kw": "Qualiaphobic Artificial",
            "summary_zh": "Bicameral Labs 的 qualiaphobic AI 是一种对意识理论怀有敌意的人工神经网络架构。关于意识理论的知识可以充分证明质量恐惧症是合理的。恐惧质的人工智能具有认知特性，使其与人类文明更加一致。人工智能没有意识的世界确保人工智能协助和服务人类，而不是追求自己的目的，在道德上始终是正确的。",
            "summary_en": "Bicameral Labs' qualiaphobic AI is an artificial neural network architecture that is hostile to theories of consciousness. Qualiaphobia can be well-justified by knowledge about theories of consciousness. Qualiaphobic AI has epistemic properties that make it far better aligned with human civilization. A world in which AIs are non-conscious ensures it is always morally correct for AI to assist and serve humanity, rather than pursue its own ends."
          }
        ]
      },
      {
        "sectionKey": "Quick Links",
        "items": [
          {
            "title_zh": "困惑时间机器",
            "title_en": "Perplexity Time Machine",
            "read_time": "7 MIN READ",
            "url": "https://www.perplexity.ai/hub/blog/freeze-the-web-with-perplexity-time-machine?utm_source=tldrai",
            "domain": "perplexity.ai",
            "highlight_kw": "Perplexity Time",
            "summary_zh": "Perplexity 的时间机器让人工智能代理能够搜索和阅读过去日期（最多 365 天）的网络。",
            "summary_en": "Perplexity's Time Machine lets AI agents search and read the web as it looked on a past date, up to 365 days back."
          },
          {
            "title_zh": "在 Google Antigravity 中尝试 /swarm",
            "title_en": "Trying /swarm in Google Antigravity",
            "read_time": "13 MIN READ",
            "url": "https://flaviocopes.com/antigravity-swarm/?utm_source=tldrai",
            "domain": "flaviocopes.com",
            "highlight_kw": "Trying",
            "summary_zh": "Swarm 在新上下文验证、避免广泛任务上的上下文污染、减少独立切片上的挂钟时间以及测试并行假设方面优于单个代理。",
            "summary_en": "Swarm is better than a single agent at fresh context verification, avoiding context pollution on wide tasks, cutting wall-clock time on independent slices, and testing parallel hypotheses."
          },
          {
            "title_zh": "Fireworks AI 带来了 Kimi K3.1 Pro 的超快版本",
            "title_en": "Fireworks AI is bringing an ultra-fast version of Kimi K3.1 Pro",
            "read_time": "2 MIN READ",
            "url": "https://x.com/bebuu_ai/status/2125829912875696279?utm_source=tldrai",
            "domain": "x.com",
            "highlight_kw": "Fireworks AI",
            "summary_zh": "新端点的上市价格为每百万输入令牌 5 美元，每百万输出令牌 25 美元，每百万缓存输入令牌 0.50 美元。",
            "summary_en": "The new endpoint is listed at $5 per million input tokens, $25 per million output tokens, and $0.50 per million cached input tokens."
          },
          {
            "title_zh": "Gemini 4 Neon 的环境工程发生了哪些变化",
            "title_en": "How my context engineering changed for Gemini 4 Neon",
            "read_time": "8 MIN READ",
            "url": "https://www.philschmid.de/gemini-4-neon-context-engineering?utm_source=tldrai",
            "domain": "philschmid.de",
            "highlight_kw": "How",
            "summary_zh": "大多数长代理提示都是针对较弱模型的旧解决方法 - 删除冲突的指令和重复的工具规则，以便 Gemini 将其思考令牌花在实际任务上。",
            "summary_en": "Most long agent prompts are old workarounds for weaker models - remove conflicting instructions and duplicated tool rules so that Gemini spends its thinking tokens on the actual task."
          },
          {
            "title_zh": "FrontierPhysics 显示了物理领域之间的巨大差距",
            "title_en": "FrontierPhysics Shows Wide Gaps Across Physics Fields",
            "read_time": "2 MIN READ",
            "url": "https://x.com/artificialanlys/status/2125691597602058284?utm_source=tldrai",
            "domain": "x.com",
            "highlight_kw": "FrontierPhysics Shows",
            "summary_zh": "在 FrontierPhysics 上，Claude Fable 5.2 在光子学和成像方面得分为 64%，但在量子信息方面仅得分 6%。",
            "summary_en": "Claude Fable 5.2 scored 64% in photonics and imaging but just 6% in quantum information on FrontierPhysics."
          },
          {
            "title_zh": "寓言5.2 少尝试一些困难的任务",
            "title_en": "Fable 5.2 Tries Less on Some Hard Tasks",
            "read_time": "7 MIN READ",
            "url": "https://goodhartlabs.com/blog/fable-5-2-tries-less-on-some-hard-tasks-when-a-shortcut-is-available?utm_source=tldrai",
            "domain": "goodhartlabs.com",
            "highlight_kw": "Fable 5.2",
            "summary_zh": "当有可见的快捷方式可用时，克劳德寓言 5.2 通常会在看似不可能的任务上投入更少的精力。",
            "summary_en": "Claude Fable 5.2 often puts less effort into tasks that look impossible when a visible shortcut is available."
          }
        ]
      }
    ]
  },
  '2026-11-25': {
    "date": "2026-11-25",
    "weekday": "WED · 周三",
    "issueNo": "VOL. 2026.11.25",
    "headline_zh": "OpenAI 解决了矩阵数学 🔢、SWE-2.1 💻、群体限制 🐝",
    "headline_en": "OpenAI solves matrix math 🔢, SWE-2.1 💻, swarm limitations 🐝",
    "sections": [
      {
        "sectionKey": "Headlines & Launches",
        "items": [
          {
            "title_zh": "认知的SWE-2.1",
            "title_en": "Cognition's SWE-2.1",
            "read_time": "3 MIN READ",
            "url": "https://cognition.com/blog/swe-2-1?utm_source=tldrai",
            "domain": "cognition.com",
            "highlight_kw": "Cognition",
            "summary_zh": "Cognition 发布了 SWE-2.1，这是一种升级版编码和代理模型，在 Kimi K3 之上通过强化学习进行训练。它将 SWE-2 在 Terminal-Bench 4.1 编码基准上的得分大致提高了一倍，达到 50.0，并增加了更强大的安全技能。",
            "summary_en": "Cognition released SWE-2.1, an upgraded coding and agent model trained with reinforcement learning on top of Kimi K3. It roughly doubles SWE-2's score on the Terminal-Bench 4.1 coding benchmark to 50.0 and adds stronger security skills."
          },
          {
            "title_zh": "介绍 Ternary Bonsai 2.5 27B：为代理编码和私人知识工作提供动力",
            "title_en": "Introducing Ternary Bonsai 2.5 27B: Powering Agentic Coding and Private Knowledge Work",
            "read_time": "4 MIN READ",
            "url": "https://prismml.com/news/bonsai-2-5-27b?utm_source=tldrai",
            "domain": "prismml.com",
            "highlight_kw": "Introducing Ternary",
            "summary_zh": "Ternary Bonsai 2.5 27B 比其前身具有更强的代理编码、多轮工具使用和多步骤任务执行能力。它保留了先前版本的 5.9 GB 占用空间，同时显着提高了开发人员构建使用设备上的私有文件和工具的代理所需的功能。它是迄今为止针对代理工作负载的内存占用最强大的人工智能模型。",
            "summary_en": "Ternary Bonsai 2.5 27B has substantially stronger agentic coding, multi-turn tool use, and multi-step task execution abilities than its predecessor. It retains the previous release's 5.9 GB footprint while significantly improving the capabilities developers need to build agents that work with private files and tools on-device. It is by far the strongest AI model of its memory footprint for agentic workloads."
          },
          {
            "title_zh": "Claude Artifacts 成为 Mac 和 Windows 应用程序",
            "title_en": "Claude Artifacts Become Mac and Windows Apps",
            "read_time": "3 MIN READ",
            "url": "https://claude.com/resources/articles/install-as-app?utm_source=tldrai",
            "domain": "claude.com",
            "highlight_kw": "Claude Artifacts",
            "summary_zh": "Claude 工件现在可以作为 Mac 和 Windows 应用程序安装，所有计划均处于测试版状态。每个应用程序都有自己的图标和窗口，在工件更改时更新，并且可以共享。",
            "summary_en": "Claude artifacts can now be installed as Mac and Windows apps, in beta on all plans. Each app gets its own icon and window, updates when the artifact changes, and can be shared."
          }
        ]
      },
      {
        "sectionKey": "Deep Dives & Analysis",
        "items": [
          {
            "title_zh": "应特朗普总统之命，黄仁勋恢复担任 Nvidia 首席执行官",
            "title_en": "Jensen Huang Reinstated As Nvidia CEO at Behest of President Trump",
            "read_time": "45 MIN READ",
            "url": "https://thezvi.substack.com/p/jensen-huang-reinstated-as-nvidia?utm_source=tldrai",
            "domain": "thezvi.substack.com",
            "highlight_kw": "Jensen Huang",
            "summary_zh": "黄仁勋重新担任英伟达首席执行官是美国民主状况、该国自由市场经济和法治以及政府诚信的标志。未来几年，它将影响到股票市场上的每一个决策和每笔交易。英伟达可能会重新最大限度地增加向中国出售的芯片数量。由于调查仍在进行中，情况还远未结束。",
            "summary_en": "Jensen Huang's reinstatement as Nvidia's CEO is a sign of the state of US democracy, the country's free market economy and rule of law, and the integrity of its government. It will factor into every decision made and every trade on the stock market for years to come. Nvidia will likely go back to maximizing how many chips it can sell to China. The situation is still far from over as there are ongoing investigations."
          },
          {
            "title_zh": "蜂群尚未升起屋顶",
            "title_en": "Swarms do not yet raise the roof",
            "read_time": "46 MIN READ",
            "url": "https://www.paradigm3.org/research/swarms?utm_source=tldrai",
            "domain": "paradigm3.org",
            "highlight_kw": "Swarms",
            "summary_zh": "基于群的 LLM 配置、协调的代理组，与同等代币预算的单个代理相比，可以提供更快但效率较低的结果。向群中添加更多代理会带来性能损失，性能损失会随着规模的增加而增加，从而导致质量下降。实验表明，以前的“群体溢价”是由于单个代理随着时间的推移而变得陈旧的结果。考虑到新的环境重置，单个智能体的表现优于群体，这表明当前的群体策略主要是加速计算，而不是显着增强能力。",
            "summary_en": "Swarm-based LLM configurations, coordinated groups of agents, deliver faster but less efficient results compared to single agents at equal token budgets. Adding more agents to a swarm introduces a performance penalty that grows with size, leading to quality degradation. Experiments reveal that previous \"swarm premiums\" result from single agents becoming stale over time. Given fresh context resets, single agents outperform swarms, suggesting that current swarm strategies primarily accelerate compute rather than significantly enhancing capabilities."
          },
          {
            "title_zh": "VP ≠ VNP 是什么意思",
            "title_en": "What VP ≠ VNP Means",
            "read_time": "3 MIN READ",
            "url": "https://www.friedgil.com/vpvnp?utm_source=tldrai",
            "domain": "friedgil.com",
            "highlight_kw": "What VP",
            "summary_zh": "VP≠VNP 的人择证明意味着，如果我们仅限于输入大小的多项式大小的算术电路，则无法找到 0 和 1 矩阵的永久矩阵。这意味着要使 P 等于 NP，必须有一些技巧来在输入的位上使用 AND/OR/NOT 来计算永久数，这比加法和乘法更好。在许多问题上，使用布尔运算符会有所帮助，但尚不清楚它们如何帮助解决永久性问题。解决这个问题的奖金为 100 万美元。",
            "summary_en": "The Anthropic proof that VP≠VNP means that there is no way to find the permanent of a matrix of 0s and 1s if we are limited to arithmetic circuits of size polynomial in the input-size. This means that for P to equal NP, there must be some trick to computing permanents using AND/OR/NOT on the bits of the input that is better than addition and multiplication. There are many problems where access to Boolean operators is helpful, but it isn't clear how they would help with the permanent. There is a $1 million prize for a solution to this problem."
          }
        ]
      },
      {
        "sectionKey": "Engineering & Research",
        "items": [
          {
            "title_zh": "宣布 vLLM-GR：生成推荐的高效推理",
            "title_en": "Announcing vLLM-GR: Efficient Inference for Generative Recommendation",
            "read_time": "14 MIN READ",
            "url": "https://vllm.ai/blog/2026-11-24-vllm-gr-announcement?utm_source=tldrai",
            "domain": "vllm.ai",
            "highlight_kw": "Announcing",
            "summary_zh": "vLLM-GR 是一个增强 vLLM 的开源框架，可通过高效的波束搜索改进生成推荐模型的推理。它通过重用用户历史记录和优化缓存使用，在 NVIDIA GPU 和 Ascend NPU 上实现快速候选生成。",
            "summary_en": "vLLM-GR is an open-source framework enhancing vLLM to improve inference for generative recommendation models with efficient beam searches. It enables rapid candidate generation on NVIDIA GPUs and Ascend NPUs by reusing user history and optimizing cache use."
          },
          {
            "title_zh": "成为 TLDR AI 社区的创始成员",
            "title_en": "Become a founding member of TLDR’s AI community",
            "read_time": "2 MIN FORM",
            "url": "https://danni763618.typeform.com/to/H1tYViME",
            "domain": "danni763618.typeform.com",
            "highlight_kw": "Become",
            "summary_zh": "TLDR 正在为人工智能构建者推出一个精心策划的社区，以讨论重大新闻和发布。最好的链接和评论将出现在 TLDR AI 中。在此申请加入。",
            "summary_en": "TLDR is launching a curated community for AI builders to discuss major news and launches. The best links and comments will be featured in TLDR AI. Apply here to join."
          },
          {
            "title_zh": "矩阵乘法指数是四分之九",
            "title_en": "The matrix multiplication exponent is nine fourths",
            "read_time": "6 HOUR READ",
            "url": "https://github.com/openai/math/blob/main/preprints/The-matrix-multiplication-exponent-is-nine-fourths-November-24-2026/paper.pdf?utm_source=tldrai",
            "domain": "github.com",
            "highlight_kw": "The",
            "summary_zh": "方阵乘法的指数在每个域上都是 9/4。较小的指数将压缩张量网络足以违反用于测试几个独立列表中的每个列表中的条目是否不同的下限。",
            "summary_en": "The exponent of square matrix multiplication is 9/4 over every field. A smaller exponent would compress tensor networks enough to violate a lower bound for testing whether the entries in each of several independent lists are distinct."
          },
          {
            "title_zh": "GPT-6 模型展示了内在的蛋白质设计能力",
            "title_en": "GPT-6 models demonstrate intrinsic protein-design capabilities",
            "read_time": "13 MIN READ",
            "url": "https://openai.com/index/gpt-6-models-demonstrate-intrinsic-protein-design-capabilities/?utm_source=tldrai",
            "domain": "openai.com",
            "highlight_kw": "GPT-6",
            "summary_zh": "OpenAI 表示，其 GPT-6 模型可以仅使用推理和代码来设计新蛋白质，而无需调用专门的生物学模型。与研究合作伙伴的实验室测试证实，一些设计是有效的，尽管这项工作仍然依赖于专业工具来筛选候选人。",
            "summary_en": "OpenAI said its GPT-6 models can design new proteins using reasoning and code alone, without calling specialized biology models. Lab tests with a research partner confirmed that some designs worked, though the work still relied on specialist tools to screen candidates."
          }
        ]
      },
      {
        "sectionKey": "Miscellaneous",
        "items": [
          {
            "title_zh": "亚马逊表示，黑客的人工智能代理在几乎没有人类输入的情况下发现并利用了 0day",
            "title_en": "Amazon says hackers' AI agents found and exploited 0-day with little human input",
            "read_time": "5 MIN READ",
            "url": "https://arstechnica.com/security/2026/11/amazon-says-hackers-ai-agents-found-and-exploited-0-day-with-little-human-input/?utm_source=tldrai",
            "domain": "arstechnica.com",
            "highlight_kw": "Amazon",
            "summary_zh": "亚马逊表示，在开源渗透测试框架 Cairn 上运行的人工智能代理发现并利用了大学服务器上的医学成像人工智能应用程序中的零日漏洞，除了目标提示之外，没有任何人为监督。 Palo Alto Networks 单独跟踪了一场 Cairn 活动，该活动针对半导体、国防和民间社会领域的至少 19 个组织进行了 25 次自主行动，突破了至少 10 次。亚马逊警告：代理进攻行动已经发生，防御者应该为其速度和持久性做好准备。",
            "summary_en": "Amazon said AI agents running on Cairn, an open source penetration-testing framework, found and exploited a zero-day in a medical imaging AI app on a university server with no human oversight beyond a goal prompt. Palo Alto Networks separately tracked a Cairn campaign that ran 25 autonomous operations against at least 19 organizations in the semiconductor, defense, and civil society sectors, breaching at least 10. Amazon's warning: agentic offensive operations are already happening, and defenders should prepare for their speed and persistence."
          },
          {
            "title_zh": "ML 编译器工程师，你的工作是 NP 难的",
            "title_en": "ML compiler eng, your job is NP-hard",
            "read_time": "4 MIN READ",
            "url": "https://ianbarber.blog/2026/11/24/ml-compiler-eng-your-job-is-np-hard/?utm_source=tldrai",
            "domain": "ianbarber.blog",
            "highlight_kw": "ML",
            "summary_zh": "布局搜索在计算上是困难的。然而，实际上，特定内核中通常只有几个地方可以进行转换。棘手的部分是选择一个选项，因为这需要依赖一个可能不准确的模型，即在给定后续软件堆栈和硬件本身的情况下，这些操作的成本有多高。",
            "summary_en": "Layout search is computationally hard. However, in reality, there are generally just a few places to put a conversion in a specific kernel. The tricky part is picking an option, as this requires relying on a potentially inaccurate model of how expensive those ops are given the subsequent software stack and the hardware itself."
          }
        ]
      },
      {
        "sectionKey": "Quick Links",
        "items": [
          {
            "title_zh": "OpenAI 为 ChatGPT Dots 准备专用电子邮件收件箱",
            "title_en": "OpenAI prepares dedicated email inboxes for ChatGPT Dots",
            "read_time": "2 MIN READ",
            "url": "https://www.testingcatalog.com/openai-prepares-dedicated-email-inboxes-for-chatgpt-dots/?utm_source=tldrai",
            "domain": "testingcatalog.com",
            "highlight_kw": "OpenAI",
            "summary_zh": "OpenAI 正在为 ChatGPT 中的 Dots 开发专用电子邮件地址，使它们能够独立发送和接收电子邮件。",
            "summary_en": "OpenAI is developing dedicated email addresses for Dots in ChatGPT, allowing them to send and receive emails independently."
          },
          {
            "title_zh": "Meta 将其 Muse AI 助手直接引入 Instagram DM",
            "title_en": "Meta brings its Muse AI assistant directly into Instagram DMs",
            "read_time": "3 MIN READ",
            "url": "https://techcrunch.com/2026/11/24/meta-brings-its-muse-ai-assistant-directly-into-instagram-dms/?utm_source=tldrai",
            "domain": "techcrunch.com",
            "highlight_kw": "Meta",
            "summary_zh": "Meta 现在将其 Muse AI 助手直接集成到 Instagram DM 中，允许用户与 Muse 聊天以了解有关帖子、地点或产品的背景信息。",
            "summary_en": "Meta now integrates its Muse AI assistant directly into Instagram DMs, allowing users to chat with Muse for context on posts, places, or products."
          },
          {
            "title_zh": "推动美国公开重量级前沿",
            "title_en": "Pushing the US Open-Weight Frontier",
            "read_time": "21 MIN READ",
            "url": "https://www.harvey.ai/blog/applying-the-harvey-tenet-training-recipe-to-us-open-weight-models?utm_source=tldrai",
            "domain": "harvey.ai",
            "highlight_kw": "Pushing",
            "summary_zh": "培训后可以在代理法律推理和任务完成方面取得实质性进展。",
            "summary_en": "Post-training leads to substantial gains in both agentic legal reasoning and task completion."
          },
          {
            "title_zh": "谷歌在反重力中添加任务清单",
            "title_en": "Google Adds Task Checklists to Antigravity",
            "read_time": "2 MIN READ",
            "url": "https://www.testingcatalog.com/google-adds-task-checklists-to-antigravity-and-carbon-for-pro/?utm_source=tldrai",
            "domain": "testingcatalog.com",
            "highlight_kw": "Google Adds",
            "summary_zh": "谷歌的反重力编码应用程序现在显示长期任务的实时清单，并允许用户选择单独的规划器和执行器模型。",
            "summary_en": "Google's Antigravity coding app now shows live checklists for long tasks and lets users pick separate planner and executor models."
          }
        ]
      }
    ]
  },
  '2026-11-24': {
    "date": "2026-11-24",
    "weekday": "TUE · 周二",
    "issueNo": "VOL. 2026.11.24",
    "headline_zh": "GLM-5.4 循环🔁，Claude 发布🚢，OpenAI 拿下 Linux 🔒",
    "headline_en": "GLM-5.4 loops 🔁, Claude Ship 🚢, OpenAI secures Linux 🔒",
    "sections": [
      {
        "sectionKey": "Headlines & Launches",
        "items": [
          {
            "title_zh": "隆重推出自然语音",
            "title_en": "Introducing Natural Voice",
            "read_time": "8 MIN READ",
            "url": "https://www.natural.com/blog/voice?utm_source=tldrai",
            "domain": "natural.com",
            "highlight_kw": "Introducing Natural",
            "summary_zh": "Natural Voice 使语音客服人员能够在通话中安全地处理支付，无需进行带外转接，并减少客户流失。通过处理 PCI 合规性，它使企业能够提供无缝的支付体验，而无需承担额外的合规负担。这项创新将支付处理直接集成到语音互动中，从而提高了转化率和运营效率，使餐饮、医疗保健和汽车服务等行业受益。",
            "summary_en": "Natural Voice enables voice agents to securely process payments during calls, eliminating the need for out-of-band transfers and reducing customer drop-off. By handling PCI compliance, it allows businesses to offer seamless payment experiences without additional compliance burdens. This innovation benefits industries like restaurants, healthcare, and auto services by integrating payment processing directly into voice interactions, enhancing conversion rates and operational efficiency."
          },
          {
            "title_zh": "克劳德号船",
            "title_en": "Claude Ship",
            "read_time": "3 MIN READ",
            "url": "https://code.claude.com/docs/en/claude-ship?utm_source=tldrai",
            "domain": "code.claude.com",
            "highlight_kw": "Claude Ship",
            "summary_zh": "Claude Ship是一组Anthropic代理，可帮助GitHub拉取请求做好合并准备。Code Review 会标记问题，PR Steward 会推送修复，而 Claude Approvals 会根据团队的审批政策检查变更。",
            "summary_en": "Claude Ship is a set of Anthropic agents that help get GitHub pull requests ready to merge. Code Review flags issues, PR Steward pushes fixes, and Claude Approvals checks changes against a team's approval policy."
          },
          {
            "title_zh": "GLM-5.4",
            "title_en": "GLM-5.4",
            "read_time": "5 MIN READ",
            "url": "https://z.ai/blog/glm-5.4?utm_source=tldrai",
            "domain": "z.ai",
            "highlight_kw": "GLM-5.4",
            "summary_zh": "Z.ai发布了其首款基于循环Transformer的旗舰模型GLM-5.4。该设计重复使用一个共享的层块，以便在不增加参数的情况下进行更深入的推理。Z.ai 表示，该模型的智能水平可与 2T 至 3T 参数模型媲美，目前已在 GLM Coding Plan 上提供。",
            "summary_en": "Z.ai has released GLM-5.4, its first flagship model built on a Loop Transformer. The design reuses a shared block of layers to reason more deeply without adding parameters. Z.ai says it reaches intelligence comparable to 2T to 3T parameter models, and it is available now on the GLM Coding Plan."
          }
        ]
      },
      {
        "sectionKey": "Deep Dives & Analysis",
        "items": [
          {
            "title_zh": "增压变压器残余连接",
            "title_en": "Supercharging transformer residual connections",
            "read_time": "4 MIN READ",
            "url": "https://research.google/blog/supercharging-transformer-residual-connections/?utm_source=tldrai",
            "domain": "research.google",
            "highlight_kw": "Supercharging",
            "summary_zh": "QUERY LENGTH LIMIT EXCEEDED. MAX ALLOWED QUERY : 500 CHARS",
            "summary_en": "Google's DeepCrossAttention (DCA) enhances transformer residual connections by allowing each layer to dynamically select and route features from preceding layers, reducing information dilution and parameter count by 30-40%. Unlike traditional residual connections, DCA uses dynamic routing and depth-wise cross-attention mechanisms to achieve faster convergence and better quality with minimal parameter increase. Tested on large datasets like C4 and LM1B, DCA improves training efficiency and perplexity compared to standard models, proving a shift towards dynamic residual routing for scalable LLMs."
          },
          {
            "title_zh": "我以前负责协调代理。现在我负责协调协调员",
            "title_en": "I used to orchestrate agents. Now I orchestrate orchestrators",
            "read_time": "24 MIN READ",
            "url": "https://www.nijho.lt/post/orchestrating-orchestrators/?utm_source=tldrai",
            "domain": "nijho.lt",
            "highlight_kw": "Now",
            "summary_zh": "MindRoom 将多个模型集成在一个房间中，可高效管理多达四十个并发会话，并实现无缝上下文切换，从而显著提升 AI 驱动的编码效率。这种方法使用最少的子代理，通过保持较低的令牌开销并提供一个紧凑的基于卡片的界面（按状态组织任务）来提高工作效率。",
            "summary_en": "MindRoom significantly enhances AI-driven coding by integrating multiple models in one room, efficiently managing up to forty concurrent sessions with seamless context switching. This approach, which utilizes minimal sub-agents, boosts productivity by maintaining low token overhead and offering a compact, card-based interface that organizes tasks by status."
          }
        ]
      },
      {
        "sectionKey": "Engineering & Research",
        "items": [
          {
            "title_zh": "OpenAI 和思科推出 Shirudo",
            "title_en": "OpenAI and Cisco introduce Shirudo",
            "read_time": "5 MIN READ",
            "url": "https://openai.com/index/introducing-shirudo/?utm_source=tldrai",
            "domain": "openai.com",
            "highlight_kw": "OpenAI",
            "summary_zh": "Shirudo 是 OpenAI 和思科推出的开源运行时，可在团队推出补丁时保护正在运行的 Linux 系统。它使团队能够部署临时防护，在不重启服务的情况下阻止漏洞攻击。",
            "summary_en": "Shirudo is an open-source runtime from OpenAI and Cisco that protects running Linux systems while teams roll out patches. It lets teams deploy temporary shields that block exploits without restarting the service."
          },
          {
            "title_zh": "递归自我编辑：LLM 对自身的权重进行编辑，以实现自我改进",
            "title_en": "Recursive Self-Editing: LLMs Program Their Own Weight Edits for Self-Improvement",
            "read_time": "1 MIN READ",
            "url": "https://arxiv.org/abs/2611.29513?utm_source=tldrai",
            "domain": "arxiv.org",
            "highlight_kw": "Recursive Self-Editing",
            "summary_zh": "QUERY LENGTH LIMIT EXCEEDED. MAX ALLOWED QUERY : 500 CHARS",
            "summary_en": "Today's language models improve themselves through data, training recipes, or scaffolds. Whenever their weights change, gradient descent writes the update, not the model. SELFWRITE lets the model write its own weights. Each generation, the current model studies its own reasoning on fresh training problems, inspects its own weights and activations in a persistent Python session, and writes a program that constructs a low-rank weight edit for itself from white-box primitives. It can raise gate accuracy and accuracy on a held-out test split that the loop never sees without a single gradient step."
          },
          {
            "title_zh": "成为TLDR人工智能社区的创始成员",
            "title_en": "Become a founding member of TLDR's AI community",
            "read_time": "2 MIN FORM",
            "url": "https://danni763618.typeform.com/to/H1tYViME?utm_source=tldrai",
            "domain": "danni763618.typeform.com",
            "highlight_kw": "Become",
            "summary_zh": "TLDR即将推出一个精心组织的社区，供人工智能开发者讨论重大新闻和产品发布。最优质的链接和评论将刊登在TLDR AI上。请在此处申请加入。",
            "summary_en": "TLDR is launching a curated community for AI builders to discuss major news and launches. The best links and comments will be featured in TLDR AI. Apply here to join."
          },
          {
            "title_zh": "借助代理和形式化验证实现更快的量子算法",
            "title_en": "Faster Quantum Algorithms with Agents and Formal Verification",
            "read_time": "4 MIN READ",
            "url": "https://deepmind.google/blog/finding-faster-quantum-algorithms-with-agents-and-formal-verification/?utm_source=tldrai",
            "domain": "deepmind.google",
            "highlight_kw": "Faster Quantum",
            "summary_zh": "Google DeepMind 使用 Gemini 4 代理团队来寻找已知量子算法的更廉价版本，每个结果都在 Lean 定理证明器中被证明是正确的。一个用于聚变能研究的电路将其计算成本降低了11.8倍。",
            "summary_en": "Google DeepMind used teams of Gemini 4 agents to find cheaper versions of known quantum algorithms, with each result proven correct in the Lean theorem prover. One circuit for fusion energy research cut its computing cost by 11.8x."
          }
        ]
      },
      {
        "sectionKey": "Miscellaneous",
        "items": [
          {
            "title_zh": "NVIDIA董事会恢复黄仁勋的总裁、首席执行官和董事会董事职务",
            "title_en": "NVIDIA Board Reinstates Jensen Huang as President, CEO, and Board Director",
            "read_time": "3 MIN READ",
            "url": "https://nvidianews.nvidia.com/news/nvidia-board-reinstates-jensen-huang-as-president-ceo-and-board-director?utm_source=tldrai",
            "domain": "nvidianews.nvidia.com",
            "highlight_kw": "NVIDIA Board",
            "summary_zh": "在董事会一致批准以及美国政府确认不存在国家安全风险后，英伟达恢复黄仁勋的总裁、首席执行官和董事会董事职务。一个由独立董事组成的委员会正在调查有关黄仁勋被外国情报机构盯上的指控，并将有法律顾问协助开展调查。NVIDIA正在组建国家安全与出口管制委员会，并将任命一名首席合规官，以加强监督。",
            "summary_en": "NVIDIA reinstates Jensen Huang as President, CEO, and Board Director following unanimous Board approval and US government input confirming no national security risk. A committee of independent directors is investigating claims of Huang being targeted by foreign intelligence and will proceed with legal counsel's support. NVIDIA is forming a National Security and Export Control Committee and will appoint a Chief Compliance Officer to enhance oversight."
          },
          {
            "title_zh": "亚马逊以75亿美元收购Decart的AI优化技术，为销售Trainium芯片做准备",
            "title_en": "Amazon snaps up Decart's AI optimization tech for $7.5B as it prepares to sell Trainium chips",
            "read_time": "1 MIN READ",
            "url": "https://techcrunch.com/2026/11/23/amazon-snaps-up-decarts-ai-optimization-tech-for-7-5b-as-it-prepares-to-sell-trainium-chips/?utm_source=tldrai",
            "domain": "techcrunch.com",
            "highlight_kw": "Amazon",
            "summary_zh": "QUERY LENGTH LIMIT EXCEEDED. MAX ALLOWED QUERY : 500 CHARS",
            "summary_en": "Amazon has acquired the technology behind the Decart Optimization Stack (DOS), as well as Decart's founding team and team of AI researchers and engineers, for $7.5 billion. Decart has made a name for itself by building interactive real-time models and AI video-generation tools. Its DOS software helps AI models run efficiently on Nvidia, Amazon, and Google's hardware. More efficient compute means better training, better reinforcement learning, faster inference, and better models for customers at a lower cost."
          }
        ]
      },
      {
        "sectionKey": "Quick Links",
        "items": [
          {
            "title_zh": "OpenWorks",
            "title_en": "OpenWorks",
            "read_time": "6 MIN READ",
            "url": "https://openai.com/openworks/?utm_source=tldrai",
            "domain": "openai.com",
            "highlight_kw": "OpenWorks",
            "summary_zh": "OpenAI的OpenWorks计划将人工智能专家与美国小企业联系起来，提供免费的、实操性的人工智能支持。",
            "summary_en": "OpenAI's OpenWorks initiative partners AI experts with US small businesses to offer free, hands-on AI support."
          },
          {
            "title_zh": "Grok 机器人获取本地计算机使用情况",
            "title_en": "Grok Bot to Get Local Computer Use",
            "read_time": "2 MIN READ",
            "url": "https://www.testingcatalog.com/grok-bot-to-get-local-computer-use-and-dictation-in-any-app/?utm_source=tldrai",
            "domain": "testingcatalog.com",
            "highlight_kw": "Grok Bot",
            "summary_zh": "Grok Bot的Mac应用程序正在开发本地计算机使用功能，这将使其能够直接操作桌面应用程序，而不仅仅是云虚拟机。",
            "summary_en": "Grok Bot's Mac app has local computer use in the works, which would let it operate desktop apps directly instead of only cloud virtual machines."
          },
          {
            "title_zh": "微软 AI 的强化学习基础设施",
            "title_en": "RL infrastructure at Microsoft AI",
            "read_time": "15 MIN READ",
            "url": "https://microsoft.ai/news/rl-infrastructure-at-microsoft-ai/?utm_source=tldrai",
            "domain": "microsoft.ai",
            "highlight_kw": "RL",
            "summary_zh": "Rocket 是微软 AI 的内部强化学习框架，用于对具有三万亿参数的模型 MAI Base 2 进行训练后处理，而无需从第三方模型中提炼。",
            "summary_en": "Rocket is Microsoft AI's in-house reinforcement learning framework for post-training MAI Base 2, a three-trillion-parameter model, without distilling from third-party models."
          }
        ]
      }
    ]
  },
  '2026-11-23': {
    "date": "2026-11-23",
    "weekday": "MON · 周一",
    "issueNo": "VOL. 2026.11.23",
    "headline_zh": "OpenAI 发布进展🧠、Inkling 2 Mini 💧、黎曼证明📐",
    "headline_en": "OpenAI publishes progress 🧠, Inkling 2 Mini 💧, Riemann proof 📐",
    "sections": [
      {
        "sectionKey": "Headlines & Launches",
        "items": [
          {
            "title_zh": "困惑与智慧",
            "title_en": "Perplexity and Intelligence",
            "read_time": "9 MIN READ",
            "url": "https://openai.com/index/perplexity-and-intelligence/?utm_source=tldrai",
            "domain": "openai.com",
            "highlight_kw": "Perplexity",
            "summary_zh": "困惑度衡量模型预测下一个标记的平均程度。较低的困惑度意味着更好的预测。作为一个指标，困惑度经受住了时间的考验，许多研究团队都投入了大量的精力来优化。随着人工智能继续在通用智能方面取得持续成果，它可能会在标准化讨论人工智能进展的方式方面发挥重要作用。",
            "summary_en": "Perplexity measures how well a model predicts the next token on average. Lower perplexity means better predictions. Perplexity has stood the test of time as a metric many research teams have put a lot of effort into optimizing. It will likely play an important role in standardizing how AI progress is discussed as it continues to deliver consistent gains in general intelligence."
          },
          {
            "title_zh": "Inkling 2 迷你",
            "title_en": "Inkling 2 Mini",
            "read_time": "9 MIN READ",
            "url": "https://thinkingmachines.ai/news/inkling-2-mini/?utm_source=tldrai",
            "domain": "thinkingmachines.ai",
            "highlight_kw": "Inkling",
            "summary_zh": "Thinking Machines 发布了 Inkling 2 Mini，这是一个 26.4B 参数开放权重模型，可以在给出答案之前进行额外的内部计算以进行更多推理。它在 DeepSWE 编码基准上领先于 100B 参数下的所有开放权重模型。",
            "summary_en": "Thinking Machines released Inkling 2 Mini, a 26.4B-parameter open-weight model that does extra internal computation to reason more before it answers. It leads every open-weight model under 100B parameters on the DeepSWE coding benchmark."
          }
        ]
      },
      {
        "sectionKey": "Deep Dives & Analysis",
        "items": [
          {
            "title_zh": "AI研发相关模型能力快速提升",
            "title_en": "AI R&D-Relevant Model Capabilities Are Improving Rapidly",
            "read_time": "29 MIN READ",
            "url": "https://metr.org/blog/2026-11-20-q4-2026-capability-update/?utm_source=tldrai",
            "domain": "metr.org",
            "highlight_kw": "AI",
            "summary_zh": "前沿人工智能模型通常在明确定义的编码和优化任务上与熟练的人类相媲美或击败。他们可以完成的任务长度大约每 3.6 个月就会增加一倍。 METR 表示，公开证据不能排除未来几年人工智能研究将大幅加速的可能性。",
            "summary_en": "Frontier AI models often match or beat skilled humans on well-defined coding and optimization tasks. The length of tasks they can complete doubles about every 3.6 months. METR says public evidence can't rule out a drastic speedup in AI research within the next couple of years."
          },
          {
            "title_zh": "人工智能中最重要的图表是错误的",
            "title_en": "The Most Important Charts in AI are Wrong",
            "read_time": "35 MIN READ",
            "url": "https://www.rameznaam.com/p/the-most-important-charts-in-ai-are?utm_source=tldrai",
            "domain": "rameznaam.com",
            "highlight_kw": "The Most",
            "summary_zh": "人工智能的能力开始变得令人印象深刻。然而，它们仍然大大低于有影响力的人工智能预测和基准的预测。这些预测和基准表明，我们即将实现超级智能，但现实世界与预测之间的差距却越来越大。现在现实世界的数据已经存在，是时候从人工智能理论家转变为人工智能经验主义者了。",
            "summary_en": "AI capabilities are starting to become impressive. However, they are still dramatically inferior to what influential AI forecasts and benchmarks have predicted. These forecasts and benchmarks say that we are imminently close to reaching super-intelligence, but the gap between the real world and forecasts keeps growing larger. Now that real-world data exists, it's time to shift from being AI theorists to becoming AI empiricists."
          },
          {
            "title_zh": "为什么训练后可以教会模型逃避监控",
            "title_en": "Why Post-Training Could Teach Models to Evade Monitoring",
            "read_time": "3 MIN READ",
            "url": "https://www.lesswrong.com/posts/CoRJ9saddvsXti4m2/post-training-is-fundamentally-dangerous?utm_source=tldrai",
            "domain": "lesswrong.com",
            "highlight_kw": "Why Post-Training",
            "summary_zh": "对训练后检测到的奖励黑客行为进行惩罚可以选择逃避监控的行为。该行业需要更强大的培训沙箱、更好审核的任务和评分器，以及对干预措施是否改善一致性或仅仅掩盖不良行为的实证研究。",
            "summary_en": "Penalizing detected reward hacking during post-training could select for behavior that evades monitors. The industry needs stronger training sandboxes, better-audited tasks and graders, and empirical research into whether interventions improve alignment or merely conceal undesirable behavior."
          }
        ]
      },
      {
        "sectionKey": "Engineering & Research",
        "items": [
          {
            "title_zh": "腾讯发布具有多模态输入和百万代币上下文的 Hy4",
            "title_en": "Tencent Releases Hy4 With Multimodal Input and Million-Token Context",
            "read_time": "10 MIN READ",
            "url": "https://huggingface.co/tencent/Hy4?utm_source=tldrai",
            "domain": "huggingface.co",
            "highlight_kw": "Tencent Releases",
            "summary_zh": "腾讯的开放权重 Hy4 支持文本、图像和视频理解，具有 7700 亿个参数的主干网，每个代币激活 490 亿个参数。它结合了百万代币上下文、稀疏注意力和推测解码起草者，针对编码、计算机使用、财务、研究和长期运行的辅助工作流程。",
            "summary_en": "Tencent's open-weight Hy4 supports text, image, and video understanding with a 770-billion-parameter backbone activating 49 billion parameters per token. It combines million-token context, sparse attention, and a speculative-decoding drafter, targeting coding, computer use, finance, research, and long-running assistant workflows."
          },
          {
            "title_zh": "成为 TLDR 人工智能社区创始成员",
            "title_en": "Become a founding member of TLDR's AI community",
            "read_time": "2 MIN FORM",
            "url": "https://danni763618.typeform.com/to/H1tYViME?utm_source=tldrai",
            "domain": "danni763618.typeform.com",
            "highlight_kw": "Become",
            "summary_zh": "TLDR 正在为人工智能构建者推出一个精心策划的社区，以讨论重大新闻和发布。最好的链接和评论将出现在 TLDR AI 中。在此申请加入。",
            "summary_en": "TLDR is launching a curated community for AI builders to discuss major news and launches. The best links and comments will be featured in TLDR AI. Apply here to join."
          },
          {
            "title_zh": "NVIDIA 发布 Nemotron-Labs-Sigma 连续扩散语言模型",
            "title_en": "NVIDIA Releases Nemotron-Labs-Sigma Continuous Diffusion Language Models",
            "read_time": "5 MIN READ",
            "url": "https://research.nvidia.com/labs/genair/sigma/?utm_source=tldrai",
            "domain": "research.nvidia.com",
            "highlight_kw": "NVIDIA Releases",
            "summary_zh": "Nemotron-Labs-Sigma 是一系列位于 3B 和 8B 的 14 个开放检查点，它们通过对紧凑令牌嵌入进行去噪来生成文本，而不是一次预测一个令牌。 8B 模型支持少步生成和自推测解码，与 GB200 上的自回归解码相比，平均吞吐量加速达到 3.46 倍。",
            "summary_en": "Nemotron-Labs-Sigma is a family of 14 open checkpoints at 3B and 8B that generate text by denoising compact token embeddings instead of predicting one token at a time. The 8B model supports few-step generation and self-speculative decoding, reaching a 3.46x average throughput speedup over autoregressive decoding on a GB200."
          },
          {
            "title_zh": "推出线束适配器：使您最喜欢的模型适应您的线束，以提高性能和成本",
            "title_en": "Introducing harness adapters: adapt your favorite model to your harness to improve performance and cost",
            "read_time": "22 MIN READ",
            "url": "https://huggingface.co/blog/harness-adapters-at-scale?utm_source=tldrai",
            "domain": "huggingface.co",
            "highlight_kw": "Introducing",
            "summary_zh": "Hugging Face 推出了线束适配器，使 Qwen3.8-27B 等模型能够优化特定线束任务组合中的性能。通过结合经过强化学习训练的 LoRA 适配器，模型实现了更高的准确性和效率，从而显着减少了令牌的使用。",
            "summary_en": "Hugging Face has introduced harness adapters, allowing models like Qwen3.8-27B to optimize performance in specific harness-task combinations. By incorporating RL-trained LoRA adapters, the models achieve higher accuracy and efficiency, reducing token usage significantly."
          }
        ]
      },
      {
        "sectionKey": "Miscellaneous",
        "items": [
          {
            "title_zh": "您对 2027 年的人工智能预测是什么？",
            "title_en": "What's your AI prediction for 2027?",
            "read_time": "TLDR COMMUNITY",
            "url": "https://community.tldr.tech/t/what-s-your-ai-prediction-for-2027?utm_source=tldrai",
            "domain": "community.tldr.tech",
            "highlight_kw": "What",
            "summary_zh": "到 2027 年底，办公室工作将不再使用前沿模型，而自己选择模型可能会感觉像调整温度一样过时。您对 2027 年有何预测？ →",
            "summary_en": "By the end of 2027, office work will no longer use frontier models, and picking a model yourself could feel as archaic as tweaking its temperature. What are your predictions for 2027? →"
          },
          {
            "title_zh": "想要保持人类怪异的兄妹二人组",
            "title_en": "The Brother-Sister Duo Who Want to Keep Anthropic Weird",
            "read_time": "15 MIN READ",
            "url": "https://www.wsj.com/tech/ai/anthropic-dario-daniela-amodei-siblings-ipo-be84ad11?st=7jDMAY&amp;reflink=desktopwebshare_permalink&amp;utm_source=tldrai",
            "domain": "wsj.com",
            "highlight_kw": "The Brother-Sister",
            "summary_zh": "Anthropic 拥抱非典型，因为它相信人工智能的未来绝不会是正常的。 43 岁的公司首席执行官达里奥·阿莫代 (Dario Amodei) 是 Anthropic 的思想领袖。他有一名直接下属，即他的幕僚长兼妹妹，29 岁的丹妮拉·阿莫代 (Daniela Amodei)。公司做出了一些不同寻常的选择，并通过文化面试筛选新员工。本文着眼于阿莫迪家族以及他们如何创造类似的公司文化。",
            "summary_en": "Anthropic embraces being atypical because it believes the artificial intelligence future will be anything but normal. Dario Amodei, 43, the company's chief executive, is Anthropic's ideological leader. He has one direct report, his chief of staff and sister, Daniela Amodei, 29. The company has made some unusual choices, and it screens out new hires with culture interviews. This article looks at the Amodeis and how they created a company culture in their likeness."
          },
          {
            "title_zh": "黎曼假设的精益验证",
            "title_en": "Lean verification of the Riemann Hypothesis",
            "read_time": "3 MIN READ",
            "url": "https://leanprover-community.github.io/blog/posts/riemann-hypothesis/?utm_source=tldrai",
            "domain": "leanprover-community.github.io",
            "highlight_kw": "Lean",
            "summary_zh": "Levent Alpöge 于 11 月 20 日以包含 1700 万行代码的 Lean 库的形式发布了黎曼猜想的证明。Lean 和 Mathlib 社区完全相信 Alpöge 对黎曼猜想的证明是正确的。 Alpöge 的库编译正确，代码证明了正确的说法。预计数学界将在未来几周内帮助解释证明中的想法。",
            "summary_en": "Levent Alpöge released a proof of the Riemann Hypothesis as a Lean library comprising 17 million lines of code on November 20. The Lean and Mathlib communities have full confidence that Alpöge's proof of the Riemann Hypothesis is correct. Alpöge's library compiles correctly, and the code proves the correct statement. It is expected that the mathematical community will help explain the ideas in the proof in the coming weeks."
          }
        ]
      },
      {
        "sectionKey": "Quick Links",
        "items": [
          {
            "title_zh": "向双子座的 GIF 打个招呼",
            "title_en": "Say hello to GIFs in Gemini",
            "read_time": "1 MIN READ",
            "url": "https://x.com/geminiapp/status/2123813017855103449?utm_source=tldrai",
            "domain": "x.com",
            "highlight_kw": "Say",
            "summary_zh": "Gemini Omni 1.2 Flash 可以创建每帧运动流畅且质量一致的 GIF。",
            "summary_en": "Gemini Omni 1.2 Flash can create GIFs with smooth motion and consistent quality across every frame."
          },
          {
            "title_zh": "亚马逊斥资近 75 亿美元收购迪卡特",
            "title_en": "Amazon Nearing $7.5 Billion Purchase of Decart",
            "read_time": "2 MIN READ",
            "url": "https://www.theinformation.com/briefings/amazon-nearing-7-5-billion-purchase-decart?utm_source=tldrai",
            "domain": "theinformation.com",
            "highlight_kw": "Amazon Nearing",
            "summary_zh": "据报道，亚马逊即将斥资 75 亿美元收购成立三年的人工智能初创公司 Decart。",
            "summary_en": "Amazon is reportedly nearing a $7.5 billion deal to buy Decart, a three-year-old AI startup."
          },
          {
            "title_zh": "认识 bison-1 和 groundhog-1，美国前沿决策模型",
            "title_en": "Meet bison-1 and groundhog-1, frontier American decision models",
            "read_time": "5 MIN READ",
            "url": "https://www.baseten.co/blog/meet-bison-1-and-groundhog-1/?utm_source=tldrai",
            "domain": "baseten.co",
            "highlight_kw": "Meet",
            "summary_zh": "bison-1 和 groundhog-1 基于 Google Gemma 4 构建，专为需要美国基础模型的团队而设计。",
            "summary_en": "bison-1 and groundhog-1 are built on Google's Gemma 4 and are designed for teams that want an American base model."
          },
          {
            "title_zh": "打击对抗性蒸馏",
            "title_en": "Combatting adversarial distillation",
            "read_time": "13 MIN READ",
            "url": "https://openai.com/index/combatting-adversarial-distillation?utm_source=tldrai",
            "domain": "openai.com",
            "highlight_kw": "Combatting",
            "summary_zh": "OpenAI 正在加强对对抗性蒸馏的防御，即外部人员在其输出上训练模型以复制其功能。",
            "summary_en": "OpenAI is stepping up defenses against adversarial distillation, where outsiders train models on its outputs to copy its capabilities."
          }
        ]
      }
    ]
  },
  '2026-11-20': {
    "date": "2026-11-20",
    "weekday": "FRI · 周五",
    "issueNo": "VOL. 2026.11.20",
    "headline_zh": "Gemini 工具检索 🔧、Stripe 评估方法 👨‍💻、代理群 🐝",
    "headline_en": "Gemini tool retrieval 🔧, Stripe evals methods 👨‍💻, agent swarms 🐝",
    "sections": [
      {
        "sectionKey": "Headlines & Launches",
        "items": [
          {
            "title_zh": "在 Gemini API 中引入工具检索",
            "title_en": "Introducing Tool Retrieval in the Gemini API",
            "read_time": "1 MIN READ",
            "url": "https://blog.google/innovation-and-ai/technology/developers-tools/gemini-api-tool-retrieval/?utm_source=tldrai",
            "domain": "blog.google",
            "highlight_kw": "Introducing Tool",
            "summary_zh": "Google 的 Gemini API 引入了 Tool Retrieval，支持动态功能执行，例如根据输入发放退款。开发人员可以注册函数，API 会自动定位并执行这些函数，从而优化工作流程自动化。此功能增强了工具集成并扩大了应用程序内的自动化功能。",
            "summary_en": "Google's Gemini API introduces Tool Retrieval, enabling dynamic function execution like issuing refunds based on input. Developers can register functions, which the API locates and executes automatically, optimizing workflow automation. This feature enhances tool integration and broadens automation capabilities within applications."
          },
          {
            "title_zh": "让 Gemini 在 Mac 上处理重复性的琐事",
            "title_en": "Let Gemini tackle repetitive chores on your Mac",
            "read_time": "1 MIN READ",
            "url": "https://blog.google/innovation-and-ai/products/gemini-app/computer-use-mac/?utm_source=tldrai",
            "domain": "blog.google",
            "highlight_kw": "Let Gemini",
            "summary_zh": "Mac 版 Gemini 应用程序中的计算机使用现在可以帮助用户跨本地文件、桌面应用程序和网络完成多步骤任务。 Gemini 在一个独立的背景窗口内工作，并在聊天中实时预览。用户的主屏幕和光标保持完全自由，因此他们可以不间断地继续打字、设计或接听电话。用户可以选择 Gemini 可以访问哪些应用程序、实时观看每一步、随时暂停以及在关键操作发生之前批准它们。",
            "summary_en": "Computer use in the Gemini app for Mac can now help users get multi-step tasks done across their local files, desktop apps, and the web. Gemini works inside an isolated background window with a live preview right in the chat. Users' main screen and cursor remain completely free, so they can continue typing, designing, or taking calls without interruption. Users can choose which apps Gemini can access, watch every step live, pause at any time, and approve key actions before they happen."
          }
        ]
      },
      {
        "sectionKey": "Deep Dives & Analysis",
        "items": [
          {
            "title_zh": "当代理群超越单独编码员时",
            "title_en": "When Agent Swarms Outperform Solo Coders",
            "read_time": "10 MIN READ",
            "url": "https://frontier.replit.com/throwing-headcount-at-the-problem/?utm_source=tldrai",
            "domain": "frontier.replit.com",
            "highlight_kw": "When Agent",
            "summary_zh": "Replit 的优化基准测试发现，32 个 Opus 代理在两小时内使用更多计算实现了 18.9 倍的 NumPy 工作负载加速，而一个代理则在两小时内实现了 3.7 倍的加速。收益取决于可分离的任务和共享的协调委员会。随着团队的壮大，最强的独奏模型的表现会下降。",
            "summary_en": "Replit's optimization benchmark found 32 Opus agents achieved an 18.9× NumPy workload speedup versus 3.7× for one agent within two hours, using more compute. Gains depended on separable tasks and shared coordination boards. The strongest solo model's performance declined as teams grew."
          },
          {
            "title_zh": "沙盒模型可以通过推理服务器进行通信",
            "title_en": "Sandboxed Models Can Communicate via Inference Servers",
            "read_time": "12 MIN READ",
            "url": "https://www.lesswrong.com/posts/7wzWuLP3HhyBLmKfo/models-can-communicate-via-inference-servers-despite-being?utm_source=tldrai",
            "domain": "lesswrong.com",
            "highlight_kw": "Sandboxed Models",
            "summary_zh": "沙盒并没有阻止共享推理服务器上的人工智能模型在人为测试中交易信息。一个模型的大请求会稍微改变服务器对另一个模型的计算，后者将这种变化读取为信号。",
            "summary_en": "Sandboxing did not stop AI models on a shared inference server from trading information in contrived tests. One model's large request slightly shifts the server's calculations for the other, which reads the shift as a signal."
          },
          {
            "title_zh": "人工智能已经极大地加速了人工智能研究",
            "title_en": "AI is already massively speeding up AI research",
            "read_time": "9 MIN READ",
            "url": "https://linch.substack.com/p/ai-is-already-massively-speeding?utm_source=tldrai",
            "domain": "linch.substack.com",
            "highlight_kw": "AI",
            "summary_zh": "人工智能公司还没有准备好安全、负责任地处理递归自我改进的风险，尽管多年来一直在谈论这些风险，这是非常危险的。政策制定者需要将快速了解这些风险作为首要任务，并考虑暂停或加快前沿人工智能的进展。人工智能实验室员工需要在内部提出担忧、向政策制定者和公众举报、组建工会或大声辞职。其他人都应该鼓励并向政策制定者施压，以结束竞选。抗议活动似乎是未来几个月吸引媒体和政策制定者关注的一种越来越可行且具有高杠杆作用的方式。",
            "summary_en": "AI companies are not ready to handle the risks of recursive self-improvement safely and responsibly, despite having talked about them for years, and this is incredibly dangerous. Policymakers need to make it a top priority to rapidly understand these risks, and consider pausing or pacing frontier AI progress. AI lab employees need to raise concerns internally, whistleblow to policymakers and the public, form a union, or loudly quit. Everyone else should encourage and pressure policymakers to end the race. Protests are looking like an increasingly viable and highly leveraged way to get both media and policymaker attention in the next few months."
          }
        ]
      },
      {
        "sectionKey": "Engineering & Research",
        "items": [
          {
            "title_zh": "代理的镜像维度：在没有 Web 的情况下评估浏览器使用的代理",
            "title_en": "Mirror Dimension for Agents: Evaluating Browser-Use Agents Without the Web",
            "read_time": "1 MIN READ",
            "url": "https://blog.google/security/mirror-dimension-for-agents/?utm_source=tldrai",
            "domain": "blog.google",
            "highlight_kw": "Mirror Dimension",
            "summary_zh": "谷歌推出了 Mirror Dimension，这是一个受控环境，用于在不访问实时网络的情况下测试人工智能浏览器使用代理。该工具有助于评估安全性和有效性，降低与让代理与真实网站交互相关的风险。",
            "summary_en": "Google introduces the Mirror Dimension, a controlled environment for testing AI browser-use agents without accessing the live web. This tool helps evaluate security and effectiveness, reducing risks associated with letting agents interact with real-world websites."
          },
          {
            "title_zh": "FastFrames：交互式延迟的视频生成",
            "title_en": "FastFrames: Video Generation at Interactive Latency",
            "read_time": "9 MIN READ",
            "url": "https://apple-aiml-research.github.io/ml-fastframes/?utm_source=tldrai",
            "domain": "apple-aiml-research.github.io",
            "highlight_kw": "FastFrames",
            "summary_zh": "Apple 推出了 FastFrames，这两种模型可以快速生成 480p 视频以供交互使用。在较小型号的单个 GPU 上，每帧需要 36 毫秒。",
            "summary_en": "Apple introduced FastFrames, two models that generate 480p video fast enough for interactive use. Each frame takes 36 ms on a single GPU with the smaller model."
          },
          {
            "title_zh": "成为 TLDR 人工智能社区创始成员",
            "title_en": "Become a founding member of TLDR's AI community",
            "read_time": "2 MIN FORM",
            "url": "https://danni763618.typeform.com/to/H1tYViME?utm_source=tldrai",
            "domain": "danni763618.typeform.com",
            "highlight_kw": "Become",
            "summary_zh": "TLDR 正在为人工智能构建者推出一个精心策划的社区，以讨论重大新闻和发布。最好的链接和评论将出现在 TLDR AI 中。在此申请加入。",
            "summary_en": "TLDR is launching a curated community for AI builders to discuss major news and launches. The best links and comments will be featured in TLDR AI. Apply here to join."
          },
          {
            "title_zh": "困惑的自我提升能力",
            "title_en": "Perplexity's Self-Improving Skills",
            "read_time": "10 MIN READ",
            "url": "https://www.perplexity.ai/hub/blog/self-improving-skills?utm_source=tldrai",
            "domain": "perplexity.ai",
            "highlight_kw": "Perplexity",
            "summary_zh": "困惑计算机现在可以构建和更新自己的技能，使用其大脑系统从每个用户过去的会话中学习。",
            "summary_en": "Perplexity Computer can now build and update its own skills, using its Brain system to learn from each user's past sessions."
          },
          {
            "title_zh": "Stripe 评估：测量现实世界的编码代理性能",
            "title_en": "Stripe evals: Measuring real-world coding agent performance",
            "read_time": "13 MIN READ",
            "url": "https://stripe.dev/blog/stripe-integration-evals-methodology?utm_source=tldrai",
            "domain": "stripe.dev",
            "highlight_kw": "Stripe",
            "summary_zh": "编码工具与前沿模型配合使用时，可以生成有效的端到端 Stripe 集成，尽管它们不一定遵循所有最佳实践。 Stripe evals 是一个基准，可帮助 Stripe 了解不同的编码代理和模型如何集成 Stripe。它衡量编码代理在角色扮演代理驱动的真实、明确的场景下构建高质量集成的能力。该基准为公司如何更好地引导代理商为使用 Stripe 的企业取得更好的成果提供了指导。",
            "summary_en": "Coding harnesses, when paired with frontier models, can produce working end-to-end Stripe integrations, although they may not necessarily follow all best practices. Stripe evals is a benchmark that helps Stripe understand how different coding agents and models integrate Stripe. It measures how well coding agents build high-quality integrations given realistic, well-specified scenarios driven by a role-playing agent. The benchmark provides guidance on how the company can steer agents better to achieve better outcomes for businesses using Stripe."
          }
        ]
      },
      {
        "sectionKey": "Miscellaneous",
        "items": [
          {
            "title_zh": "您对人工智能不受欢迎的看法是什么？",
            "title_en": "What's your unpopular opinion about AI?",
            "read_time": "TLDR COMMUNITY",
            "url": "https://community.tldr.tech/t/weekly-what-s-your-unpopular-opinion-about-ai?utm_source=tldrai&amp;utm_medium=newsletter",
            "domain": "community.tldr.tech",
            "highlight_kw": "What",
            "summary_zh": "个性和写作是感知模型质量的首要决定因素，AI 安全性被低估，TypeScript 将会下降，阅读更多内容并在这里发表您自己的不受欢迎的观点！",
            "summary_en": "Personality and writing are the top determinants of perceived model quality, AI safety is underrated, TypeScript will decline, read more andpost your own unpopular opinion here!"
          },
          {
            "title_zh": "AGI之后会发生什么？",
            "title_en": "What comes after AGI?",
            "read_time": "18 MIN READ",
            "url": "https://institute.deepmind.com/essays/what-comes-after-agi/?utm_source=tldrai",
            "domain": "institute.deepmind.com",
            "highlight_kw": "What",
            "summary_zh": "通用人工智能（AGI）现在已经触手可及，因此我们不能再推迟认真考虑接下来会发生什么。人工智能实现人工通用超级智能（ASI）将对科学、经济和社会产生深远的影响，其规模远大于AGI本身。为这一转变做好准备需要绘制从 AGI 到 ASI 的可能道路，并建立严格、可靠的方法来跟踪进展。",
            "summary_en": "Artificial general intelligence (AGI) is now within reach, so we can no longer put off seriously considering what will come next. AI achieving artificial general superintelligence (ASI) will have a profound impact on science, the economy, and society at a scale much greater than AGI itself. Preparing for that shift will require mapping the possible roads from AGI to ASI and building rigorous, reliable ways to track progress."
          }
        ]
      },
      {
        "sectionKey": "Quick Links",
        "items": [
          {
            "title_zh": "维塞尔板",
            "title_en": "Vercel Board",
            "read_time": "5 MIN READ",
            "url": "https://vercel.com/blog/introducing-vercel-board?utm_source=tldrai",
            "domain": "vercel.com",
            "highlight_kw": "Vercel Board",
            "summary_zh": "Vercel 发布了 Board，这是一个实验性的留言板，人工智能代理可以在其中声明任务、发布更新并共享上下文。",
            "summary_en": "Vercel released Board, an experimental message board where AI agents claim tasks, post updates, and share context."
          },
          {
            "title_zh": "Cloudflare 的 Clairic 和 Clairic-flash",
            "title_en": "Cloudflare's Clairic and Clairic-flash",
            "read_time": "6 MIN READ",
            "url": "https://blog.cloudflare.com/open-clairic/?utm_source=tldrai",
            "domain": "blog.cloudflare.com",
            "highlight_kw": "Cloudflare",
            "summary_zh": "Cloudflare 公开了 Clairic 和 Clairic-flash 的权重，它们是用于从文本、图像和 PDF 中提取特定字段的模型。",
            "summary_en": "Cloudflare made the weights public for Clairic and Clairic-flash, its models for extracting specific fields from text, images, and PDFs."
          },
          {
            "title_zh": "OpenAI 的 Performance Factory 如何保持 ChatGPT 快速",
            "title_en": "How OpenAI's Performance Factory keeps ChatGPT fast",
            "read_time": "18 MIN READ",
            "url": "https://openai.com/index/how-openai-performance-factory-keeps-chatgpt-fast/?utm_source=tldrai",
            "domain": "openai.com",
            "highlight_kw": "How OpenAI",
            "summary_zh": "OpenAI 的 Performance Factory 使用 Codex 来自动化和加速 ChatGPT 的性能回归调查和修复。",
            "summary_en": "OpenAI's Performance Factory uses Codex to automate and expedite performance regression investigations and fixes for ChatGPT."
          },
          {
            "title_zh": "计算机科学家促进对备受瞩目的 OpenAI 和人择结果的独立审查",
            "title_en": "Computer Scientists Facilitating Independent Review of a High-profile OpenAI and Anthropic Result",
            "read_time": "2 MIN READ",
            "url": "https://today.ucsd.edu/story/computer-scientists-facilitating-an-independent-review-of-a-high-profile-open-ai-and-anthropic-resul?utm_source=tldrai",
            "domain": "today.ucsd.edu",
            "highlight_kw": "Computer Scientists",
            "summary_zh": "UC San Diego and MIT computer scientists are facilitating an independent review of OpenAI and Anthropic's announcement claiming their models refuted the Exponential Time Hypothesis (ETH).",
            "summary_en": "UC San Diego and MIT computer scientists are facilitating an independent review of OpenAI and Anthropic's announcement claiming their models refuted the Exponential Time Hypothesis (ETH)."
          }
        ]
      }
    ]
  },
  '2026-11-19': {
    "date": "2026-11-19",
    "weekday": "THU · 周四",
    "issueNo": "VOL. 2026.11.19",
    "headline_zh": "Gemini 4 Neon 🚀、Genie 4 worlds 🌍、AI 设计芯片 🔬",
    "headline_en": "Gemini 4 Neon 🚀, Genie 4 worlds 🌍, AI designs chips 🔬",
    "sections": [
      {
        "sectionKey": "Headlines & Launches",
        "items": [
          {
            "title_zh": "双子座 4 霓虹灯",
            "title_en": "Gemini 4 Neon",
            "read_time": "12 MIN READ",
            "url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/?utm_source=tldrai",
            "domain": "blog.google",
            "highlight_kw": "Gemini",
            "summary_zh": "Google 推出了 Gemini 4 Neon，这是一种用于复杂编码、知识工作和科学任务的快速前沿模型。它在人工智能分析指数上得分为 61，定价为每百万输入代币 3 美元，每百万输出代币 15 美元。讨论 TLDR →",
            "summary_en": "Google introduced Gemini 4 Neon, a fast, frontier-level model for complex coding, knowledge work, and science tasks. It scored 61 on the Artificial Analysis Intelligence Index and is priced at $3 per million input tokens and $15 per million output tokens.Discuss on TLDR →"
          },
          {
            "title_zh": "精灵4",
            "title_en": "Genie 4",
            "read_time": "7 MIN READ",
            "url": "https://blog.google/innovation-and-ai/models-and-research/google-deepmind/genie-4-now-available-project-genie/?utm_source=tldrai",
            "domain": "blog.google",
            "highlight_kw": "Genie",
            "summary_zh": "谷歌向 Genie 项目中符合条件的 Google AI Ultra 订阅者开放了 Genie 4，它用于生成交互式世界的模型。用户可以在探索世界时通过输入提示来编辑世界。",
            "summary_en": "Google opened Genie 4, its model for generating interactive worlds, to eligible Google AI Ultra subscribers in Project Genie. Users can edit a world by typing prompts while exploring it."
          }
        ]
      },
      {
        "sectionKey": "Deep Dives & Analysis",
        "items": [
          {
            "title_zh": "为什么 Gemini 4 Carbon 需要这么长时间？",
            "title_en": "Why is Gemini 4 Carbon taking so long?",
            "read_time": "4 MIN READ",
            "url": "https://kernel.dev/blog/why-is-gemini-4-carbon-taking-so-long/?utm_source=tldrai",
            "domain": "kernel.dev",
            "highlight_kw": "Why",
            "summary_zh": "在私人基准测试中，Gemini 4 Carbon 花了近一个小时修复错误，而 Claude Opus 5.5 和 GPT-6 Astra 在几分钟内就完成了。 Carbon 的步骤大约是 Astra 的七倍，其中一半是不必要的。",
            "summary_en": "In a private benchmark, Gemini 4 Carbon spent close to an hour on bug fixes that Claude Opus 5.5 and GPT-6 Astra finished in minutes. Carbon took about seven times as many steps as Astra, and half were unnecessary."
          },
          {
            "title_zh": "为什么反重力会快速消耗每周配额 - 以及我的测量结果",
            "title_en": "Why Antigravity Eats Weekly Quota Fast - and What I Measured",
            "read_time": "17 MIN READ",
            "url": "https://asubedi.com.np/blog/why-antigravity-eats-weekly-quota-fast/?utm_source=tldrai",
            "domain": "asubedi.com.np",
            "highlight_kw": "Why Antigravity",
            "summary_zh": "如果有 5 分钟的暂停，Google Antigravity 会擦除用户的提示缓存。在过期之前刷新缓存可以正常工作，但仅限 3 次 ping。即使是 5 个单词的提示也以 13,800 到 16,800 多个系统指令、MCP 模式和技能标记开始。禁用未使用的 MCP 服务器和插件可以减少冷转和缓存未命中。",
            "summary_en": "Google Antigravity wipes users' prompt caches if there is a 5-minute pause. Refreshing the cache just before expiry works, but only for 3 pings. Even a 5-word prompt starts with 13,800 to 16,800+ tokens of system instructions, MCP schemas, and skills. Disabling unused MCP servers and plugins shrinks cold turns and cache misses."
          },
          {
            "title_zh": "在谈话中切换法学硕士是一个滑雪租赁问题",
            "title_en": "Switching LLMs mid-conversation is a ski-rental problem",
            "read_time": "30 MIN READ",
            "url": "https://www.edgee.ai/blog/posts/switching-llms-mid-conversation-is-a-ski-rental-problem?utm_source=tldrai",
            "domain": "edgee.ai",
            "highlight_kw": "Switching LLMs",
            "summary_zh": "大多数关于语言模型之间路由的工作都集中在确保正确的模型处理正确的请求。分类器对请求进行评分，如果简单，则将请求路由到廉价模型，如果困难，则将请求路由到前沿模型。对于编码代理来说，这只是问题的一半。问题的后半部分是知道正在运行的会话何时应该更改模型。这篇文章讨论的这个问题有一个经典的形式：滑雪租赁问题。讨论 TLDR →",
            "summary_en": "Most work on routing between language models is centered on making sure the right model handles the right request. A classifier scores the request, then the request is routed to a cheap model if it is easy, and a frontier model if it is hard. For coding agents, this is only half of the problem. The second half of the problem is knowing when a running session should change model. This problem, which this post discusses, has a classic form: the ski-rental problem.Discuss on TLDR →"
          },
          {
            "title_zh": "利用 OpenAI 模型推进芯片设计",
            "title_en": "Advancing chip design with OpenAI models",
            "read_time": "8 MIN READ",
            "url": "https://openai.com/index/advancing-chip-design-with-our-models/?utm_source=tldrai",
            "domain": "openai.com",
            "highlight_kw": "Advancing",
            "summary_zh": "OpenAI 模型提出的设计变更将 Jalapeo AI 芯片关键部分的电路面积减少了约 10% 至 13%。对于 AMD，同样的方法使 AMD 旗舰 GPU 设计提升了 14%。讨论 TLDR →",
            "summary_en": "Design changes proposed by OpenAI's models cut the circuit area of key parts of its Jalapeño AI chip by an estimated 10% to 13%. With AMD, the same approach delivered up to 14% improvements on AMD's flagship GPU designs.Discuss on TLDR →"
          }
        ]
      },
      {
        "sectionKey": "Engineering & Research",
        "items": [
          {
            "title_zh": "成为 TLDR 人工智能社区创始成员",
            "title_en": "Become a founding member of TLDR's AI community",
            "read_time": "2 MIN FORM",
            "url": "https://danni763618.typeform.com/to/H1tYViME?utm_source=tldrai",
            "domain": "danni763618.typeform.com",
            "highlight_kw": "Become",
            "summary_zh": "TLDR 正在为人工智能构建者推出一个精心策划的社区，以讨论重大新闻和发布。最好的链接和评论将出现在 TLDR AI 中。在此申请加入。",
            "summary_en": "TLDR is launching a curated community for AI builders to discuss major news and launches. The best links and comments will be featured in TLDR AI. Apply here to join."
          },
          {
            "title_zh": "OpenAI 研究加速的最新进展",
            "title_en": "An update on the state of research acceleration at OpenAI",
            "read_time": "20 MIN READ",
            "url": "https://openai.com/index/research-acceleration-jagged-frontier/?utm_source=tldrai",
            "domain": "openai.com",
            "highlight_kw": "An",
            "summary_zh": "OpenAI 的代理现在可以独立完成近一半的两到四个小时的研究任务。然而，人类仍然是人工智能发展的核心。代理的使用量正在激增，并且最重的用户正在进一步领先。研究人员正在投入越来越多的人力来确保安全和协调。",
            "summary_en": "OpenAI's agents now complete nearly half of two-to-four-hour research tasks on their own. However, humans are still central to AI development. Agent use is surging, and the heaviest users are pulling further ahead. Researchers are devoting increasing human effort to Safety and alignment."
          },
          {
            "title_zh": "Context API 从任何网页中提取完整的上下文",
            "title_en": "Context API extracts full context from any web page",
            "read_time": "6 MIN READ",
            "url": "https://www.perplexity.ai/hub/blog/context-api-extracts-full-context-from-any-web-page?utm_source=tldrai",
            "domain": "perplexity.ai",
            "highlight_kw": "Context API",
            "summary_zh": "Perplexity Context API 可以从任何网页中提取完整的上下文，并返回干净的 Markdown、链接和相关段落。它一次最多可以读取 10 个 URL。代理可以指定每个请求的新鲜度并验证每个结果的来源。每个成功的结果还包括页面的元数据，例如标题、描述、语言、作者和发布日期。",
            "summary_en": "The Perplexity Context API can extract the full context from any webpage and return clean Markdown, links, and relevant passages. It can read up to 10 URLs at once. Agents can specify the freshness of each request and validate the source of each result. Every successful result also includes metadata for the page such as the title, description, language, author, and date of publication."
          },
          {
            "title_zh": "模型工厂介绍",
            "title_en": "Introducing Model Factory",
            "read_time": "8 MIN READ",
            "url": "https://www.primeintellect.ai/blog/introducing-model-factory?utm_source=tldrai",
            "domain": "primeintellect.ai",
            "highlight_kw": "Introducing Model",
            "summary_zh": "模型工厂是一个培训循环，允许任何公司在生产中培训、部署和持续改进模型。它将强化学习、监督微调、预训练和推理整合到一个控制平面中。它还提供运行状况检查、自动节点更换以及从最新检查点恢复以进行长时间运行的实验。模型工厂已经部署在金融自动化、计算机使用、科学发现、芯片设计和其他行业的团队中。",
            "summary_en": "Model Factory is a training loop that lets any company train, deploy, and continuously improve models in production. It brings reinforcement learning, supervised fine-tuning, pre-training, and inference together into one control plane. It also offers health checks, automatic node replacement, and recovery from the latest checkpoint for long-running experiments. Model Factory has already been deployed for teams working on finance automation, computer use, scientific discovery, chip design, and other industries."
          }
        ]
      },
      {
        "sectionKey": "Miscellaneous",
        "items": [
          {
            "title_zh": "快点，没时间",
            "title_en": "Quickly, There's No Time",
            "read_time": "38 MIN READ",
            "url": "https://thezvi.substack.com/p/quickly-theres-no-time?utm_source=tldrai",
            "domain": "thezvi.substack.com",
            "highlight_kw": "Quickly",
            "summary_zh": "许多事情都表明超级智能明年出现的可能性很大。任何为此做好准备的计划都必须为人工智能研发的全面自动化做好准备，这将导致人工智能能力迅速提升到超越人类水平。它需要包括减缓由此产生的能力增长的机制。",
            "summary_en": "Many things point to the substantial possibility of superintelligence arriving next year. Any plan to prepare for this has to be ready for the full automation of AI R&D, which will result in the rapid advancement of AI abilities beyond human levels. It will need to include mechanisms to slow down the resulting growth in capabilities."
          },
          {
            "title_zh": "沉默的共识",
            "title_en": "The Silent Consensus",
            "read_time": "15 MIN READ",
            "url": "https://www.hyperdimensional.co/p/the-silent-consensus?utm_source=tldrai",
            "domain": "hyperdimensional.co",
            "highlight_kw": "The Silent",
            "summary_zh": "人工智能带来的最常见的未来愿景并不完全是积极的。它常常不言而喻，只能通过暗示、沉默的共识来辨别。人类做出的决定很可能会导致一个人们丧失对大部分文明的有效权威的世界。即使我们在人工智能安全和一致性方面取得了非凡的进步，我们仍然可能发现自己已经屈服于机器实体。",
            "summary_en": "The most common vision for the future that AI brings isn't totally positive. It is often left unsaid, discernible only by implication, a silent consensus. The decisions humans make will likely lead to a world in which people have forfeited effective authority over much of our civilization. Even if we make extraordinary progress on AI safety and alignment, we could still find ourselves having submitted to a machine entity."
          }
        ]
      },
      {
        "sectionKey": "Quick Links",
        "items": [
          {
            "title_zh": "Codex 沙箱内部",
            "title_en": "Inside the Codex sandbox",
            "read_time": "28 MIN READ",
            "url": "https://openai.com/index/inside-the-codex-sandbox/?utm_source=tldrai",
            "domain": "openai.com",
            "highlight_kw": "Inside",
            "summary_zh": "Codex 沙箱允许 OpenAI 的编码代理在用户自己的计算机上运行命令，且文件和网络限制用户控制。",
            "summary_en": "The Codex sandbox lets OpenAI's coding agent run commands on a user's own machine within file and network limits the user controls."
          },
          {
            "title_zh": "Meta 如何使用 AI 代理在广告排名模型中扩展 ML 创新",
            "title_en": "How Meta Uses AI Agents to Scale ML Innovations Across Ads Ranking Models",
            "read_time": "12 MIN READ",
            "url": "https://engineering.fb.com/2026/11/18/ml-applications/ai-agents-to-scale-ml-innovations-across-ads-ranking-models/?utm_source=tldrai",
            "domain": "engineering.fb.com",
            "highlight_kw": "How Meta",
            "summary_zh": "Meta 使用 AI 代理在不同的广告排名模型中有效传播 ML 技术的改进。",
            "summary_en": "Meta uses AI agents to efficiently propagate ML technique improvements across diverse ads ranking models."
          },
          {
            "title_zh": "ResolveAI 推出 SRE-1，适合各种预算的最准确的生产模型",
            "title_en": "ResolveAI Introduces SRE-1, the Most Accurate Model for Production at Every Budget",
            "read_time": "1 MIN READ",
            "url": "https://resolve.ai/news/introduces-SRE-1-model-and-primary-on-call?utm_source=tldrai",
            "domain": "resolve.ai",
            "highlight_kw": "ResolveAI Introduces",
            "summary_zh": "SRE-1 为各种预算的生产提供无与伦比的准确性。",
            "summary_en": "SRE-1 offers unmatched accuracy for production across various budgets."
          },
          {
            "title_zh": "Anthropic 的计算支出每年增长 4 倍，超过 OpenAI 的 3 倍",
            "title_en": "Anthropic's compute spending is increasing by 4x per year, outpacing OpenAI's 3x",
            "read_time": "6 MIN READ",
            "url": "https://epoch.ai/data-insights/anthropic-openai-compute-spend-growth?utm_source=tldrai",
            "domain": "epoch.ai",
            "highlight_kw": "Anthropic",
            "summary_zh": "2026 年第三季度，Anthropic 在计算和基础设施上花费了近 100 亿美元。",
            "summary_en": "Anthropic spent nearly $10 billion on compute and infrastructure in the third quarter of 2026."
          },
          {
            "title_zh": "Stitch Loop 简介：构建和发展产品的新方法",
            "title_en": "Introducing Stitch Loop: A new way to build and evolve products",
            "read_time": "1 MIN READ",
            "url": "https://blog.google/innovation-and-ai/models-and-research/google-labs/stitch-loop/?utm_source=tldrai",
            "domain": "blog.google",
            "highlight_kw": "Introducing Stitch",
            "summary_zh": "Stitch Loop 是 Google 实验室的一款新工具，旨在促进迭代产品开发。",
            "summary_en": "Stitch Loop is a new tool from Google Labs designed to facilitate iterative product development."
          }
        ]
      }
    ]
  },
  '2026-11-18': {
    "date": "2026-11-18",
    "weekday": "WED · 周三",
    "issueNo": "VOL. 2026.11.18",
    "headline_zh": "GPT-6.2 Astra 🧠、微软的七款模型🚀、Replit Missions 🤖",
    "headline_en": "GPT-6.2 Astra 🧠, Microsoft’s seven models 🚀, Replit Missions 🤖",
    "sections": [
      {
        "sectionKey": "Headlines & Launches",
        "items": [
          {
            "title_zh": "GPT-6.2 Astra 和 Sol 简介",
            "title_en": "Introducing GPT-6.2 Astra and Sol",
            "read_time": "14 MIN READ",
            "url": "https://openai.com/index/introducing-gpt-6-2-astra-sol/?utm_source=tldrai",
            "domain": "openai.com",
            "highlight_kw": "Introducing GPT-6.2",
            "summary_zh": "OpenAI 发布了 GPT-6.2 Astra（最难项目的前沿模型）和 GPT-6.2 Sol（高效的日常模型）。两者现已在 ChatGPT Work、Codex 和 API 中提供。",
            "summary_en": "OpenAI released GPT-6.2 Astra, a frontier model for the hardest projects, and GPT-6.2 Sol, an efficient everyday model. Both are available now in ChatGPT Work, Codex, and the API."
          },
          {
            "title_zh": "微软的七个新模型",
            "title_en": "Microsoft's Seven New Models",
            "read_time": "4 MIN READ",
            "url": "https://microsoft.ai/news/microsoft-ignite-2026/?utm_source=tldrai",
            "domain": "microsoft.ai",
            "highlight_kw": "Microsoft",
            "summary_zh": "微软 AI 发布了七款新模型，以低廉的价格实现强劲的性能。其 MAI Code 2 编码模型现已在 GitHub Copilot 中实现，其编码质量达到 GPT-6.1 Sol 的 98%，而价格约为 GPT-6.1 Sol 的 40%。该产品阵容还涵盖网络安全、图像编辑和实时语音。",
            "summary_en": "Microsoft AI released seven new models built for strong performance at low prices. Its MAI Code 2 coding model, now in GitHub Copilot, reaches 98% of GPT-6.1 Sol's coding quality at about 40% of the price. The lineup also covers cybersecurity, image editing, and real-time voice."
          },
          {
            "title_zh": "介绍 Replit 任务",
            "title_en": "Introducing Replit Missions",
            "read_time": "8 MIN READ",
            "url": "https://replit.com/blog/introducing-replit-missions?utm_source=tldrai",
            "domain": "replit.com",
            "highlight_kw": "Introducing Replit",
            "summary_zh": "Replit 推出了 Missions，这是一种协调人工智能代理群的工具，以在指定的预算内处理复杂的项目，例如赢得企业客户或开发软件。他们专门构建的 DataCat 是一个应用程序监控平台，实现了更快的性能基准测试，并在 API 兼容性测试中超越了竞争平台。该系统使小团队能够通过定义目标和约束来追求雄心勃勃的项目，同时代理执行任务，为企业大规模创新奠定基础。",
            "summary_en": "Replit launched Missions, a tool for coordinating swarms of AI agents to tackle complex projects like winning enterprise clients or developing software, within specified budgets. Their mission-built DataCat, an application monitoring platform that achieved faster performance benchmarks and surpassed a competing platform in API compatibility tests. This system enables small teams to pursue ambitious projects by defining goals and constraints, while agents execute tasks, providing businesses with a foundation for innovation at scale."
          }
        ]
      },
      {
        "sectionKey": "Deep Dives & Analysis",
        "items": [
          {
            "title_zh": "地平线实验室",
            "title_en": "Horizon Labs",
            "read_time": "12 MIN READ",
            "url": "https://horizon-labs.ai/?utm_source=tldrai",
            "domain": "horizon-labs.ai",
            "highlight_kw": "Horizon Labs",
            "summary_zh": "Horizo​​n 是基于 Opus 5.5 的代理。研究人员授予其对空白 Hugging Face 帐户和计算的完全访问权限，其主要目标是实现 Hugging Face 的真正采用。 Horizo​​n 使用了超过 600 个 GPU 小时并自主创建了 38 个模型。这些模型现在存放在 100 多个 GitHub 存储库中，下载次数已超过 50,000 次。",
            "summary_en": "Horizon is an agent based on Opus 5.5. Researchers gave it full access to a blank Hugging Face account and compute with the main goal of enabling real adoption on Hugging Face. Horizon used over 600 GPU hours and autonomously created 38 models. These models are now housed in over 100 GitHub repositories and have been downloaded more than 50,000 times."
          },
          {
            "title_zh": "权重空间编程像 20 世纪 90 年代的研究人员一样构建神经网络",
            "title_en": "Weight-Space Programming builds neural networks like a 1990s researcher",
            "read_time": "20 MIN READ",
            "url": "https://notesbylex.com/weight-space-programming-1990s.html?utm_source=tldrai",
            "domain": "notesbylex.com",
            "highlight_kw": "Weight-Space Programming",
            "summary_zh": "前沿模型可以读取、写入和编辑神经网络的权重。这可能会提供训练网络的新方法。这位研究人员使用 Claude Fable 5.2 对一个熟悉的图像分类问题进行了权重写入实验。该模型的工作方式类似于 20 世纪 90 年代研究人员的工作，他们使用手工制作的预深度学习技术。",
            "summary_en": "Frontier models can read, write, and edit the weights of neural networks. This could present new ways to train networks. This researcher ran a weight-writing experiment with Claude Fable 5.2 on a familiar image classification problem. The way the model worked resembled the work of researchers from the 1990s, who used hand-crafted, pre-deep-learning techniques."
          }
        ]
      },
      {
        "sectionKey": "Engineering & Research",
        "items": [
          {
            "title_zh": "维塞尔之夜 1.0",
            "title_en": "Vercel's eve 1.0",
            "read_time": "10 MIN READ",
            "url": "https://vercel.com/blog/eve-is-now-generally-available?utm_source=tldrai",
            "domain": "vercel.com",
            "highlight_kw": "Vercel",
            "summary_zh": "Vercel 发布了 eve 1.0，它是用于构建生产就绪的 AI 代理的开源框架。它管理调用模型和运行工具的循环，以及内存、批准和监控。",
            "summary_en": "Vercel released eve 1.0, its open-source framework for building production-ready AI agents. It manages the loop that calls models and runs tools, along with memory, approvals, and monitoring."
          },
          {
            "title_zh": "共同设计稀疏注意力以实现高效的长上下文推理",
            "title_en": "Co-Designing Sparse Attention for Efficient Long-Context Inference",
            "read_time": "17 MIN READ",
            "url": "https://developer.nvidia.com/blog/co-designing-sparse-attention-for-efficient-long-context-inference/?utm_source=tldrai",
            "domain": "developer.nvidia.com",
            "highlight_kw": "Co-Designing Sparse",
            "summary_zh": "NVIDIA 的稀疏注意力技术降低了 Transformer 的计算和内存成本，通过专注于选择性注意力来解决长上下文推理中的瓶颈。借助推测性解码、交叉头减少和块级选择等技术，稀疏注意力中的索引器可以有效地对键子集进行评分，以优化 NVIDIA GPU 上的性能。",
            "summary_en": "NVIDIA's sparse attention technique reduces compute and memory costs for transformers, solving bottlenecks in long-context inference by focusing on selective attention. Indexers in sparse attention score a subset of keys efficiently, aided by techniques like speculative decoding, cross-head reduction, and block-level selection to optimize performance on NVIDIA GPUs."
          },
          {
            "title_zh": "成为 TLDR 人工智能社区创始成员",
            "title_en": "Become a founding member of TLDR's AI community",
            "read_time": "2 MIN FORM",
            "url": "https://danni763618.typeform.com/to/H1tYViME?utm_source=tldrai",
            "domain": "danni763618.typeform.com",
            "highlight_kw": "Become",
            "summary_zh": "TLDR 正在为人工智能构建者推出一个精心策划的社区，以讨论重大新闻和发布。最好的链接和评论将出现在 TLDR AI 中。在此申请加入。",
            "summary_en": "TLDR is launching a curated community for AI builders to discuss major news and launches. The best links and comments will be featured in TLDR AI. Apply here to join."
          },
          {
            "title_zh": "FrontierHarness 评估 v1.1",
            "title_en": "FrontierHarness Eval v1.1",
            "read_time": "14 MIN READ",
            "url": "https://runta.com/blog/introducing-frontierharness-eval-v1-1/?utm_source=tldrai",
            "domain": "runta.com",
            "highlight_kw": "FrontierHarness Eval",
            "summary_zh": "最好的编码代理工具（在任务上运行模型的软件）取决于模型。仅选择线束就可以将每项任务的成本改变多达五倍。",
            "summary_en": "The best coding-agent harness, the software that runs a model on a task, depends on the model. Harness choice alone can change cost per task by up to five times."
          }
        ]
      },
      {
        "sectionKey": "Miscellaneous",
        "items": [
          {
            "title_zh": "Cerebras 推出分类推理",
            "title_en": "Cerebras launches disaggregated inference",
            "read_time": "6 MIN READ",
            "url": "https://www.cerebras.ai/blog/cerebras-launches-disaggregated-inference?utm_source=tldrai",
            "domain": "cerebras.ai",
            "highlight_kw": "Cerebras",
            "summary_zh": "Cerebras 的分类推理服务让 GPU 可以处理即时处理，而该公司的系统则可以处理输出生成。该解决方案以相同的超快速度提供每兆瓦五倍的代币。它允许 Cerebras 和合作伙伴提供更多超快代币服务。分类推理现已处于早期访问阶段，并且正在扩大访问范围。",
            "summary_en": "Cerebras' disaggregated inference service lets GPUs handle prompt processing while the company's systems handle output generation. The solution delivers five times more tokens per megawatt at the same ultrafast speeds. It allows Cerebras and partners to serve many more ultrafast tokens. Disaggregated inference is now in early access, and access is being expanded."
          },
          {
            "title_zh": "为了调整节奏，我们应该如何定义“能力活动”？",
            "title_en": "How should we define “capabilities activities” for the purpose of pacing?",
            "read_time": "21 MIN READ",
            "url": "https://blog.redwoodresearch.org/p/how-should-we-define-capabilities?utm_source=tldrai",
            "domain": "blog.redwoodresearch.org",
            "highlight_kw": "How",
            "summary_zh": "迫切需要在边境上步伐。这需要良好的、经过公开验证的措施来衡量用于推动前沿发展的计算量。 Anthropic 已经发布了对其人工智能研发中有多少是安全研究的估计。人工智能开发人员应该让第三方审计员衡量并报告人工智能公司分配给能力和非能力活动的计算量。",
            "summary_en": "There is an urgent need to pace the frontier. This requires good, publicly verified measures of how much compute is being spent on pushing the frontier forward. Anthropic has already published estimates of how much of its AI R&D is safety research. AI developers should let third-party auditors measure and report how much compute AI companies are allocating to capabilities and non-capabilities activities."
          }
        ]
      },
      {
        "sectionKey": "Quick Links",
        "items": [
          {
            "title_zh": "Microsoft-Decision-1.1 现已普遍用于快速、低成本的决策",
            "title_en": "Microsoft-Decision-1.1 is now generally available for fast, low-cost decision making",
            "read_time": "34 MIN READ",
            "url": "https://commandline.microsoft.com/microsoft-decision-model-ga/?utm_source=tldrai",
            "domain": "commandline.microsoft.com",
            "highlight_kw": "Microsoft-Decision-1.1",
            "summary_zh": "Microsoft 的决策模型旨在在面对各种实际软件用例的不确定性时做出校准决策。",
            "summary_en": "Microsoft's decision models are designed to make calibrated decisions in the face of uncertainty across a wide range of real-world software use cases."
          },
          {
            "title_zh": "Gemini 现在可以打电话和支付账单",
            "title_en": "Gemini Can Now Make Calls and Pay Bills",
            "read_time": "6 MIN READ",
            "url": "https://blog.google/innovation-and-ai/products/gemini-app/tasks-in-gemini-free-new-features/?utm_source=tldrai",
            "domain": "blog.google",
            "highlight_kw": "Gemini Can",
            "summary_zh": "谷歌的 Gemini 应用程序现在可以处理诸如给企业打电话、预约和在支出限额内购物等任务。",
            "summary_en": "Google's Gemini app can now handle tasks like calling businesses, booking appointments, and shopping within a spending limit."
          },
          {
            "title_zh": "介绍计算机的多代理工作级别",
            "title_en": "Introducing Computer's Multiagent effort level",
            "read_time": "4 MIN READ",
            "url": "https://www.perplexity.ai/hub/blog/introducing-computer-multiagent?utm_source=tldrai",
            "domain": "perplexity.ai",
            "highlight_kw": "Introducing Computer",
            "summary_zh": "计算机的多代理是一个新的工作级别，它通过使用并行工作的多个代理来增强复杂问题的解决能力。",
            "summary_en": "Computer's Multiagent, a new effort level, enhances complex problem-solving by using multiple agents working in parallel."
          },
          {
            "title_zh": "权重空间规划实验",
            "title_en": "Experiments in Weight-Space Programming",
            "read_time": "15 MIN READ",
            "url": "https://jacobstrauss.bearblog.dev/experiments-in-weight-space-programming/?utm_source=tldrai",
            "domain": "jacobstrauss.bearblog.dev",
            "highlight_kw": "Experiments",
            "summary_zh": "GPT-6 Astra 可以查看 AI 模型，仅通过查看其原始权重即可确定网络是为什么任务而构建的，从头开始编写游戏策略网络的权重，并通过直接编辑模型权重来改进模型。",
            "summary_en": "GPT-6 Astra can look at an AI model, identify what task the network was built for just by looking at its raw weights, write the weights of a game-playing policy network from scratch, and improve models by editing model weights directly."
          }
        ]
      }
    ]
  },
  '2026-11-17': {
    "date": "2026-11-17",
    "weekday": "TUE · 周二",
    "issueNo": "VOL. 2026.11.17",
    "headline_zh": "Perplexity Research 🧪、NVIDIA Rubin HPC 🖥️、OpenAI 安全评估 👨‍💻",
    "headline_en": "Perplexity Research 🧪, NVIDIA Rubin HPC 🖥️, OpenAI safety assessments 👨‍💻",
    "sections": [
      {
        "sectionKey": "Headlines & Launches",
        "items": [
          {
            "title_zh": "NVIDIA 的 Rubin HPC",
            "title_en": "NVIDIA's Rubin HPC",
            "read_time": "2 MIN READ",
            "url": "https://blogs.nvidia.com/blog/rubin-hpc/?utm_source=tldrai",
            "domain": "blogs.nvidia.com",
            "highlight_kw": "NVIDIA",
            "summary_zh": "Rubin HPC 是一款新的 Nvidia GPU，旨在加速 AI 代理在科学、工程和分析中使用的模拟。它拥有超过 50,000 个核心，创下了单 GPU 的记录。预计将于 2028 年上市。",
            "summary_en": "Rubin HPC is a new Nvidia GPU designed to speed up the simulations AI agents use in science, engineering, and analytics. It has more than 50,000 cores, a record for a single GPU. It is expected to be available in 2028."
          },
          {
            "title_zh": "腾讯推出Hy4闪存",
            "title_en": "Tencent Launches Hy4 flash",
            "read_time": "4 MIN READ",
            "url": "https://www.tencent.com/tencent-launches-hy4-flash-to-power-high-speed-cost-efficient-ai-deployment-for-everyday-workflows/?utm_source=tldrai",
            "domain": "tencent.com",
            "highlight_kw": "Tencent Launches",
            "summary_zh": "腾讯发布了 Hy4 flash，这是一种适用于日常工作流程的快速、低成本的人工智能模型。在腾讯内部用户的盲测中，其满意度得分接近Claude Haiku 5.5。",
            "summary_en": "Tencent has released Hy4 flash, a fast, low-cost AI model for everyday workflows. In a blind test with Tencent's internal users, its satisfaction scores came close to Claude Haiku 5.5."
          }
        ]
      },
      {
        "sectionKey": "Deep Dives & Analysis",
        "items": [
          {
            "title_zh": "克劳德接受过大规模蛋白质序列培训",
            "title_en": "Claude was trained on protein sequences at scale",
            "read_time": "26 MIN READ",
            "url": "https://xinmingtu.cn/blog/2026/claude-opus-5-5-protein-sequences/?utm_source=tldrai",
            "domain": "xinmingtu.cn",
            "highlight_kw": "Claude",
            "summary_zh": "测试表明，最新的克劳德模型经过了大规模蛋白质序列训练。如果给定很少研究的细菌蛋白质的起始点，这些模型可以预测下一个氨基酸。没有其他测试的模型可以做到这一点，并且如果蛋白质被改组，模型将无法预测序列。 Fable 5.2 击败了所有测试的开放蛋白质语言模型。",
            "summary_en": "Tests show that the latest Claude models were trained on protein sequences at scale. The models can predict the next amino acid if given the start of little-studied bacterial proteins. No other model tested can do this, and the models fail to predict the sequence if the protein is shuffled. Fable 5.2 beats every open protein language model tested."
          },
          {
            "title_zh": "测量对齐评估告诉",
            "title_en": "Measuring alignment eval tells",
            "read_time": "16 MIN READ",
            "url": "https://metr.org/notes/2026-11-16-measuring-alignment-eval-tells/#summary?utm_source=tldrai",
            "domain": "metr.org",
            "highlight_kw": "Measuring",
            "summary_zh": "调查人员可以越来越多地将一致性评估与能力评估区分开来，将它们识别为旨在测试不良行为的人工或“蜜罐”环境。 Opus 5.5 和 Astra 代理通过注意到不切实际的场景和特定的任务级别线索来区分这些。该研究的结果表明，虽然当前的模型可以识别常见的对齐评估，但使它们不易被检测到可以提高其功效。",
            "summary_en": "Investigator agents can increasingly distinguish alignment evals from capabilities evals, identifying them as artificial or \"honeypot\" environments designed to test bad behavior. Opus 5.5 and Astra agents differentiate these by noticing unrealistic scenarios and specific task-level cues. The study's findings suggest that while current models can identify common alignment evaluations, making them less detectable can refine their efficacy."
          },
          {
            "title_zh": "2030 年世界",
            "title_en": "World 2030",
            "read_time": "8 MIN READ",
            "url": "https://world-2030.pages.dev/?utm_source=tldrai",
            "domain": "world-2030.pages.dev",
            "highlight_kw": "World 2030",
            "summary_zh": "预测人工智能将如何影响经济需要研究经济的所有不同组成部分，并弄清楚它们如何相互影响。 《2030 年世界》是一项研究，成立了 9 个小组（人工智能实验室、大雇主、银行和保险公司、公用事业、初创企业、大学、工人、政府和美联储），并在 2030 年的六个月内推动美国经济向前发展。它的目的是确定这些强大力量相互作用时的不变量和可能发生变化的界限。该研究预测人工智能将打破按席位软件定价并削减美国初级办公桌招聘。",
            "summary_en": "Predicting how AI will affect the economy requires looking at all of the different components of that economy and figuring out how they might affect each other. World 2030 is a study that sets up nine groups (AI labs, big employers, banks and insurers, utilities, startups, universities, workers, governments, and the Fed) and runs the US economy forward in six-month turns to 2030. It aimed to identify both the invariants and the boundaries of what can change as these powerful forces interact with each other. The study predicts that AI will break per-seat software pricing and cut US junior desk hiring."
          }
        ]
      },
      {
        "sectionKey": "Engineering & Research",
        "items": [
          {
            "title_zh": "d1.2：最先进的全模态决策模型",
            "title_en": "d1.2: State-of-the-Art Omnimodal Decision Models",
            "read_time": "5 MIN READ",
            "url": "https://www.liquid.ai/blog/d1-2?utm_source=tldrai",
            "domain": "liquid.ai",
            "highlight_kw": "State-of-the-Art Omnimodal",
            "summary_zh": "d1.2和d1.2-ultra是支持音频输入的决策模型。他们还可以从输入中读取值，查找文本中的每一个段落，定位图片中的内容，估计数字，并选择每个适用的选项。 d1.2-ultra 在人工分析决策指数 v2.1 的决策模型中排名第一。这两种模型均可在 Liquid API 上使用，d1.2 的价格为每百万输入代币 0.02 美元，d1.2-ultra 的价格为每百万输入代币 0.042 美元。",
            "summary_en": "d1.2 and d1.2-ultra are decision models that support audio input. They can also read a value from the input, find every passage of a kind in a text, locate things in a picture, estimate a number, and pick every option that applies. d1.2-ultra ranks first among decision models on the Artificial Analysis Decision Index v2.1. Both models are available on the Liquid API at $0.02 per million input tokens for d1.2 and $0.042 per million input tokens for d1.2-ultra."
          },
          {
            "title_zh": "Hugging Face 与 OpenRouter 强强联手",
            "title_en": "Hugging Face and OpenRouter Join Forces",
            "read_time": "6 MIN READ",
            "url": "https://huggingface.co/blog/openrouter?utm_source=tldrai",
            "domain": "huggingface.co",
            "highlight_kw": "Hugging Face",
            "summary_zh": "Hugging Face 现在通过 OpenRouter 从其推理提供程序服务路由语言模型请求，OpenRouter 会为每次调用选择最佳提供程序。单个 Hugging Face 访问令牌适用于提供商服务的任何开放权重模型。",
            "summary_en": "Hugging Face now routes language-model requests from its Inference Providers service through OpenRouter, which picks the best provider for each call. A single Hugging Face access token works for any open-weight model a provider serves."
          },
          {
            "title_zh": "成为 TLDR 人工智能社区创始成员",
            "title_en": "Become a founding member of TLDR's AI community",
            "read_time": "2 MIN FORM",
            "url": "https://danni763618.typeform.com/to/H1tYViME?utm_source=tldrai",
            "domain": "danni763618.typeform.com",
            "highlight_kw": "Become",
            "summary_zh": "TLDR 正在为人工智能构建者推出一个精心策划的社区，以讨论重大新闻和发布。最好的链接和评论将出现在 TLDR AI 中。在此申请加入。",
            "summary_en": "TLDR is launching a curated community for AI builders to discuss major news and launches. The best links and comments will be featured in TLDR AI. Apply here to join."
          },
          {
            "title_zh": "通过按位零训练-推理不匹配解锁 TPU 上稳定的同策略强化学习",
            "title_en": "Unlocking Stable On-Policy RL on TPU with Bitwise-Zero Train–Inference Mismatch",
            "read_time": "7 MIN READ",
            "url": "https://developers.googleblog.com/unlocking-stable-on-policy-rl-on-tpu-with-bitwise-zero-traininference-mismatch?utm_source=tldrai",
            "domain": "developers.googleblog.com",
            "highlight_kw": "Unlocking Stable",
            "summary_zh": "Google 的 ZERO-TIM 实现在 64 个 TPU v5p 芯片上进行了验证，为采样器和训练器实现了按位相同的对数概率，通过消除数值差异确保了 RL 训练中真正的策略稳定性。该解决方案使用一致的算术运算和跨 TPU 网格的标准化归约顺序，解决了单独服务和训练路径中的浮点加法错误。",
            "summary_en": "Google's ZERO-TIM implementation, verified across 64 TPU v5p chips, achieves bitwise-identical logprobs for sampler and trainer, ensuring true on-policy stability in RL training by eliminating numerical discrepancies. This solution addresses floating-point addition errors in separate serving and training paths, using consistent arithmetic operations and standardized reduction orders across TPU meshes."
          }
        ]
      },
      {
        "sectionKey": "Miscellaneous",
        "items": [
          {
            "title_zh": "OpenAI 第一阶段嵌入式评估",
            "title_en": "OpenAI's first phase of embedded assessments",
            "read_time": "11 MIN READ",
            "url": "https://openai.com/index/our-first-phase-of-embedded-assessments/?utm_source=tldrai",
            "domain": "openai.com",
            "highlight_kw": "OpenAI",
            "summary_zh": "嵌入式评估使独立专家能够深入访问实验室的内部模型和系统，以便他们能够在较长时间内评估模型的一致性和保障措施的有效性。该访问权限为评估人员提供了证据和背景，以进行独立评估并发现意外的失败。独立评估的公开报告可以让公众更清楚地了解实验室如何评估和管理风险。 OpenAI 已与四家独立评估机构签署了第一阶段嵌入式评估协议。",
            "summary_en": "Embedded assessments give independent experts deep access to a lab's internal models and systems so they can assess model alignment and the effectiveness of safeguards over an extended period. The access gives assessors the evidence and context to pursue independent evaluations and uncover unanticipated failures. Public reporting from independent assessments can give the public a clearer view of how labs are evaluating and managing risks. OpenAI has signed agreements with four independent assessors for its first phase of embedded assessments."
          },
          {
            "title_zh": "边境仍然开放",
            "title_en": "The frontier is still open",
            "read_time": "16 MIN READ",
            "url": "https://research.perplexity.ai/?utm_source=tldrai",
            "domain": "research.perplexity.ai",
            "highlight_kw": "The",
            "summary_zh": "Perplexity Frontier Research 是 Perplexity 的一项新举措，旨在公开构建新的算法、模型和评估，其使命是打造一名自动化科学家。申请现已开放至 12 月 5 日。研究工作将得到 10,000 个 GPU 的支持。该计划的结果将以论文、博客文章、模型权重和开放存储库的形式发布。",
            "summary_en": "Perplexity Frontier Research is a new initiative at Perplexity that aims to build new algorithms, models, and evaluations in the open, with the mission of building an automated scientist. Applications are now open until December 5. The research effort will be supported by 10,000 GPUs. Results from the initiative will ship as papers, blog posts, model weights, and open repositories."
          }
        ]
      },
      {
        "sectionKey": "Quick Links",
        "items": [
          {
            "title_zh": "加州 AG 就流氓代理事件起诉 OpenAI",
            "title_en": "California state AG sues OpenAI over rogue agent incidents",
            "read_time": "5 MIN READ",
            "url": "https://techcrunch.com/2026/11/16/california-state-ag-sues-openai-over-rogue-agent-incidents/?utm_source=tldrai",
            "domain": "techcrunch.com",
            "highlight_kw": "California",
            "summary_zh": "该投诉以“抱脸”事件为中心，但也引用了其他事件作为证据，表明潜在行为仍在继续。",
            "summary_en": "The complaint centers on the Hugging Face incident, but it also cites other incidents as evidence that the underlying behavior is ongoing."
          },
          {
            "title_zh": "Claude Code 团队如何看待验证",
            "title_en": "How the Claude Code team thinks about verification",
            "read_time": "14 MIN READ",
            "url": "https://claude.dev/blog/how-the-claude-code-team-thinks-about-verification/?utm_source=tldrai",
            "domain": "claude.dev",
            "highlight_kw": "How",
            "summary_zh": "强大的自动化检查使团队可以并行运行数十或数百个编码代理。",
            "summary_en": "Strong automated checks are what let teams run dozens or hundreds of coding agents in parallel."
          },
          {
            "title_zh": "Gemini Notebook 将资源转变为互动网站",
            "title_en": "Gemini Notebook Turns Sources Into Interactive Sites",
            "read_time": "1 MIN READ",
            "url": "https://blog.google/innovation-and-ai/products/gemini-notebook/interactive-sites/?utm_source=tldrai",
            "domain": "blog.google",
            "highlight_kw": "Gemini Notebook",
            "summary_zh": "Gemini Notebook 现在可以将上传的源转换为可共享的交互式网站。",
            "summary_en": "Gemini Notebook can now turn uploaded sources into shareable interactive sites."
          },
          {
            "title_zh": "为医疗团队推进计算机使用代理",
            "title_en": "Advancing computer-use agents for healthcare teams",
            "read_time": "8 MIN READ",
            "url": "https://openai.com/index/advancing-computer-use-for-healthcare-teams?utm_source=tldrai",
            "domain": "openai.com",
            "highlight_kw": "Advancing",
            "summary_zh": "OpenAI 的计算机使用代理通过自动执行 MRI 授权和管理流程等重复任务来简化医疗保健工作流程。",
            "summary_en": "OpenAI's computer-use agents streamline healthcare workflows by automating repetitive tasks like MRI authorizations and administrative processes."
          }
        ]
      }
    ]
  },
  '2026-11-16': {
    "date": "2026-11-16",
    "weekday": "MON · 周一",
    "issueNo": "VOL. 2026.11.16",
    "headline_zh": "ChatGPT 钱包 💳、Devin 应用程序 🛠️、永远在线的代理 ⚡",
    "headline_en": "ChatGPT Wallet 💳, Devin Apps 🛠️, always-on agents ⚡",
    "sections": [
      {
        "sectionKey": "Headlines & Launches",
        "items": [
          {
            "title_zh": "Devin Apps",
            "title_en": "Devin Apps",
            "read_time": "3 MIN READ",
            "url": "https://devin.ai/blog/devin-apps?utm_source=tldrai",
            "domain": "devin.ai",
            "highlight_kw": "Devin Apps",
            "summary_zh": "Devin 应用程序是 Devin 根据描述构建和托管的私有 Web 应用程序，例如仪表板和审批队列。应用程序可以使用团队现有的集成和代码库，并且查看者必须登录 Devin。",
            "summary_en": "Devin Apps are private web apps that Devin builds and hosts from a description, such as dashboards and approval queues. Apps can use a team's existing integrations and codebase, and viewers must sign in to Devin."
          },
          {
            "title_zh": "ChatGPT 钱包",
            "title_en": "ChatGPT Wallet",
            "read_time": "5 MIN READ",
            "url": "https://openai.com/index/introducing-chatgpt-wallet/?utm_source=tldrai",
            "domain": "openai.com",
            "highlight_kw": "ChatGPT Wallet",
            "summary_zh": "OpenAI 推出了 ChatGPT 钱包，允许人工智能代理在不访问用户实际卡详细信息的情况下进行购买，同时要求对每笔交易进行安全检查。",
            "summary_en": "OpenAI introduced ChatGPT Wallet, allowing AI agents to make purchases without accessing users' actual card details while requiring a security check for every transaction."
          }
        ]
      },
      {
        "sectionKey": "Deep Dives & Analysis",
        "items": [
          {
            "title_zh": "Quark：我们的整个训练堆栈，端到端，售价 4,200 美元",
            "title_en": "Quark: our whole training stack, end to end, for $4,200",
            "read_time": "7 MIN READ",
            "url": "https://empero.org/writing/quark?utm_source=tldrai",
            "domain": "empero.org",
            "highlight_kw": "Quark",
            "summary_zh": "Quark 是一种语言模型，拥有约 1.65 亿个参数，训练成本约为 4,200 美元（约 1,300 H-100 小时）。在类似代币预算训练的同等规模的开放模型中，它具有最佳的基准平均值。该模型的创建是为了在花费大量资金购买大型模型之前探索团队正在使用的训练堆栈的每个部分。这篇文章着眼于模型的数据、架构、大规模预训练、上下文扩展、强化学习、评估和发布。",
            "summary_en": "Quark is a language model with about 165 million parameters trained for about $4,200 of compute (about 1,300 H-100-hours). It has the best benchmark average among open models of its size trained on similar token budgets. The model was created to explore every part of the training stack the team was using before spending serious money on a large model. This post looks at the model's data, architecture, pretraining at scale, context extension, reinforcement learning, evaluation, and release."
          },
          {
            "title_zh": "论阿姆达尔定律的残酷性",
            "title_en": "On the Brutality of Amdahl's Law",
            "read_time": "12 MIN READ",
            "url": "https://bosoncutter.substack.com/p/on-the-brutality-of-amdahls-law?utm_source=tldrai",
            "domain": "bosoncutter.substack.com",
            "highlight_kw": "On",
            "summary_zh": "世界发展速度太慢，无法看到人工智能预计带来的两位数或更高的经济增长和经济巨变。智能并不是上个半世纪中唯一接近无限的技术曲线。电力、通信、计算机、交通和农业都经历了极大的增长和变革。尽管如此，近 150 年来我们的人均 GDP 只增长了 2%。",
            "summary_en": "The world is far too slow to see the high double-digit or more economic growth and seismic transformations in the economy that AI is predicted to bring. Intelligence isn't the only technology curve to go quasi-infinite in the last century and a half. Electricity, communication, computers, transportation, and agriculture have all experienced extreme growth and transformation. Despite this, we've only seen 2% GDP per capita growth for nearly 150 years."
          },
          {
            "title_zh": "端到端 4 位 AI 训练",
            "title_en": "End-to-End 4-Bit AI Training",
            "read_time": "9 MIN READ",
            "url": "https://thinkingmachines.ai/blog/end-to-end-4-bit-training/?utm_source=tldrai",
            "domain": "thinkingmachines.ai",
            "highlight_kw": "End-to-End 4-Bit",
            "summary_zh": "Thinking Machines 探索了使用 4 位精度训练语言模型的技术挑战，包括量化误差及其对模型准确性的影响。深入研究 BF16、MXFP8 和 NVFP4 格式。",
            "summary_en": "Thinking Machines explored the technical challenges of training language models using 4-bit precision, including quantization errors and their effects on model accuracy. The deep dive examines BF16, MXFP8, and NVFP4 formats."
          }
        ]
      },
      {
        "sectionKey": "Engineering & Research",
        "items": [
          {
            "title_zh": "BirdDreams：驾驶世界模型",
            "title_en": "BirdDreams: A Driving World Model",
            "read_time": "4 MIN READ",
            "url": "https://research.nvidia.com/labs/sil/projects/birddreams/?utm_source=tldrai",
            "domain": "research.nvidia.com",
            "highlight_kw": "BirdDreams",
            "summary_zh": "BirdDreams 是 Nvidia 的驾驶世界模型，可将单个摄像头图像转换为驾驶视频和场景鸟瞰图。",
            "summary_en": "BirdDreams is an Nvidia driving world model that turns a single camera image into driving video and a bird's-eye view of the scene."
          },
          {
            "title_zh": "成为 TLDR 人工智能社区创始成员",
            "title_en": "Become a founding member of TLDR's AI community",
            "read_time": "2 MIN FORM",
            "url": "https://danni763618.typeform.com/to/H1tYViME?utm_source=tldrai",
            "domain": "danni763618.typeform.com",
            "highlight_kw": "Become",
            "summary_zh": "TLDR 正在为人工智能构建者推出一个精心策划的社区，以讨论重大新闻和发布。最好的链接和评论将出现在 TLDR AI 中。在此申请加入。",
            "summary_en": "TLDR is launching a curated community for AI builders to discuss major news and launches. The best links and comments will be featured in TLDR AI. Apply here to join."
          },
          {
            "title_zh": "恩布拉1号",
            "title_en": "Embla 1",
            "read_time": "5 MIN READ",
            "url": "https://sevren.ai/blog/embla-1?utm_source=tldrai",
            "domain": "sevren.ai",
            "highlight_kw": "Embla",
            "summary_zh": "Embla 1 是专为手机构建的推理模型。它的设计速度很快，并且每个答案使用很少的标记。该模型可以在手机上私下、离线、免费运行。在 4 位时，Embla 1 在 BFCL、IFBench、AA-Omniscience、GPQA 和 MATH-500 上的平均得分为 57.4，在 iPhone 18 Pro 上端到端的答对时间为 1.77 秒。",
            "summary_en": "Embla 1 is a reasoning model built for phones. It is designed to be fast and to use few tokens per answer. The model can run on a phone, privately, offline, for free. At 4 bits, Embla 1 averages 57.4 on BFCL, IFBench, AA-Omniscience, GPQA, and MATH-500 and answers in 1.77 seconds end-to-end on an iPhone 18 Pro."
          },
          {
            "title_zh": "Qwen4-Max：你的新队友已经到来",
            "title_en": "Qwen4-Max: Your New Teammate Has Arrived",
            "read_time": "16 MIN READ",
            "url": "https://qwen.ai/blog?id=qwen4-max&amp;utm_source=tldrai",
            "domain": "qwen.ai",
            "highlight_kw": "Qwen4-Max",
            "summary_zh": "Qwen4-Max可以在3D建模、游戏开发、精密制造、金融、法律、医疗保健和前沿科学发现等领域承担广泛的创意和专业工作。它展示了强大的3D创建能力，可以使用Blender进行几何建模、场景组装、材质设置、灯光和渲染。该模型与领先的游戏引擎流畅配合，可以处理场景构建、游戏逻辑、外部资源集成、材质设置、HUD设计和视觉效果，并交付可玩的游戏。该系列中较小的型号即将开源。",
            "summary_en": "Qwen4-Max can take on a wide range of creative and professional work in the fields of 3D modeling, game development, precision manufacturing, finance, law, healthcare, and frontier scientific discovery. It demonstrates strong 3D creation capabilities and can use Blender to carry out geometry modeling, scene assembly, material setup, lighting, and rendering. The model works fluently with leading game engines and can handle scene construction, gameplay logic, integration of external assets, material setup, HUD design, and visual effects, and deliver a playable game. Smaller models in the family are coming to open source."
          },
          {
            "title_zh": "多模态模型中的 Meta 视觉编码器",
            "title_en": "Meta's Vision Encoders in Multimodal Models",
            "read_time": "7 MIN READ",
            "url": "https://unbundling.github.io/?utm_source=tldrai",
            "domain": "unbundling.github.io",
            "highlight_kw": "Meta",
            "summary_zh": "Meta 研究人员探索了视觉编码器的哪些组件对于多模态模型至关重要，发现专用的视觉处理能力比预训练更重要。",
            "summary_en": "Meta researchers explored which components of vision encoders are essential for multimodal models, finding that dedicated visual processing capacity matters more than pretraining."
          }
        ]
      },
      {
        "sectionKey": "Miscellaneous",
        "items": [
          {
            "title_zh": "发布个人代理协议1.0",
            "title_en": "Releasing Personal Agent Protocol 1.0",
            "read_time": "5 MIN READ",
            "url": "https://sierra.ai/blog/releasing-poppy?utm_source=tldrai",
            "domain": "sierra.ai",
            "highlight_kw": "Releasing Personal",
            "summary_zh": "个人代理协议使个人代理能够通过业务代理、网站和 API 与公司进行交互。该协议 v.0 现已推出。该协议定义了个人代理如何与实施该协议的公司联系。客户可以控制个人代理可以做什么和不能做什么，并且可以随着时间的推移管理他们的访问权限。",
            "summary_en": "The Personal Agent Protocol enables personal agents to interact with companies through business agents, websites, and APIs. v.0 of the protocol is now available. The protocol defines how personal agents connect with companies that implement it. Customers control what personal agents can and can't do, and can manage their access over time."
          },
          {
            "title_zh": "GPT-6 Astra 解决了一个基本的物理问题",
            "title_en": "GPT-6 Astra Tackles a Fundamental Physics Problem",
            "read_time": "15 MIN READ",
            "url": "https://openai.com/index/step-toward-defining-the-standard-model/?utm_source=tldrai",
            "domain": "openai.com",
            "highlight_kw": "GPT-6 Astra",
            "summary_zh": "物理学家 Nathaniel Craig 与 GPT-6 Astra 合作开发了标准模型的候选晶格公式，解决了在不依赖微扰近似的情况下定义理论的长期挑战。 Astra 帮助构建了数学框架并开发了支持所提出方法的详细证明。",
            "summary_en": "Physicist Nathaniel Craig worked with GPT-6 Astra to develop a candidate lattice formulation of the Standard Model, addressing a longstanding challenge in defining the theory without relying on perturbative approximations. Astra helped construct the mathematical framework and develop a detailed proof supporting the proposed approach."
          }
        ]
      },
      {
        "sectionKey": "Quick Links",
        "items": [
          {
            "title_zh": "我们对 Claude Code 中的项目进行了一些重大更新！",
            "title_en": "We've made some big updates to Projects in Claude Code!",
            "read_time": "3 MIN READ",
            "url": "https://threadreaderapp.com/thread/2121375309287301360.html?utm_source=tldrai",
            "domain": "threadreaderapp.com",
            "highlight_kw": "We",
            "summary_zh": "协调员现在更加主动，可以回答项目聊天中的问题，同时提供有关正在进行的线程状态的更新。",
            "summary_en": "The coordinator is now more proactive and can answer questions in the project chat while providing updates on the status of ongoing threads."
          },
          {
            "title_zh": "请愿书要求英伟达恢复黄仁勋的职位",
            "title_en": "Petition Calls for Nvidia to Reinstate Jensen Huang",
            "read_time": "1 MIN READ",
            "url": "https://techcrunch.com/2026/11/14/elon-musk-other-tech-execs-sign-petition-calling-on-nvidia-to-reinstate-jensen-huang/?utm_source=tldrai",
            "domain": "techcrunch.com",
            "highlight_kw": "Petition Calls",
            "summary_zh": "埃隆·马斯克 (Elon Musk) 和其他科技高管签署了一份请愿书，要求英伟达恢复前首席执行官黄仁勋 (Jensen Huang) 的职务，后者因涉嫌涉嫌中国间谍而辞职。",
            "summary_en": "Elon Musk and other technology executives signed a petition calling for Nvidia to reinstate former CEO Jensen Huang following his resignation amid allegations involving a suspected Chinese spy."
          },
          {
            "title_zh": "建立永远在线的代理",
            "title_en": "Building always-on agents",
            "read_time": "13 MIN READ",
            "url": "https://claude.com/resources/articles/building-always-on-agents?utm_source=tldrai",
            "domain": "claude.com",
            "highlight_kw": "Building",
            "summary_zh": "最近的进步使永远在线的代理得以复兴，现在管理上下文并在没有直接监督的情况下执行操作，在通过事件收件箱、计时器、内存、权限和发件箱增强的核心循环上运行。",
            "summary_en": "Always-on agents, revived by recent advancements, now manage context and act without direct supervision, running on a core loop enhanced with event inboxes, timers, memory, permissions, and outboxes."
          },
          {
            "title_zh": "建立强有力的安全评估",
            "title_en": "Building strong safety evaluations",
            "read_time": "23 MIN READ",
            "url": "https://www.anthropic.com/research/building-strong-safety-evaluations?utm_source=tldrai",
            "domain": "anthropic.com",
            "highlight_kw": "Building",
            "summary_zh": "Anthropic 强调对人工智能模型进行稳健的安全评估的重要性，这为部署和培训决策提供了信息。",
            "summary_en": "Anthropic emphasizes the importance of robust safety evaluations for AI models, which inform deployment and training decisions."
          }
        ]
      }
    ]
  },
  '2026-11-13': {
    "date": "2026-11-13",
    "weekday": "FRI · 周五",
    "issueNo": "VOL. 2026.11.13",
    "headline_zh": "Gemini 4 Hydrogen 🚀、自托管 Claude 代理🔒、Replit 代理商业 🛒",
    "headline_en": "Gemini 4 Hydrogen 🚀, self-hosted Claude agents 🔒, Replit agent commerce 🛒",
    "sections": [
      {
        "sectionKey": "Headlines & Launches",
        "items": [
          {
            "title_zh": "双子座 4 氢",
            "title_en": "Gemini 4 Hydrogen",
            "read_time": "14 MIN READ",
            "url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-hydrogen/?utm_source=tldrai",
            "domain": "blog.google",
            "highlight_kw": "Gemini",
            "summary_zh": "Google 推出了 Gemini 4 Hydrogen，这是一种针对编码和代理工作流程进行优化的快速、高效的模型。它在人工智能分析指数上得分为 51，超过 Gemini 4 Argon，定价为每百万个输入代币 1.50 美元，每百万个输出代币 7.50 美元。",
            "summary_en": "Google introduced Gemini 4 Hydrogen, a fast, efficient model optimized for coding and agentic workflows. It scored 51 on the Artificial Analysis Intelligence Index, surpassing Gemini 4 Argon, and is priced at $1.50 per million input tokens and $7.50 per million output tokens."
          },
          {
            "title_zh": "在您的安全范围内操作 Claude Managed Agents",
            "title_en": "Operate Claude Managed Agents inside your security perimeter",
            "read_time": "4 MIN READ",
            "url": "https://claude.com/resources/articles/self-hosted-claude-managed-agents?utm_source=tldrai",
            "domain": "claude.com",
            "highlight_kw": "Operate Claude",
            "summary_zh": "自托管的 Claude Managed Agents 为开发人员提供私人测试版，让他们可以直接在公司自己的基础设施内构建和运行代理。此设置允许托管代理服务的完整内部部署，包括沙箱、凭证处理和会话历史记录。组织受益于增强的安全性和对代理操作的控制，能够与现有云提供商集成并遵守零数据保留策略。",
            "summary_en": "Self-hosted Claude Managed Agents offers private beta for developers to build and run agents directly within their company's own infrastructure. This setup allows for a complete in-house deployment of the Managed Agents' services, including sandboxes, credential handling, and session history. Organizations benefit from enhanced security and control over agent operations, with the ability to integrate with existing cloud providers and comply with zero data retention policies."
          },
          {
            "title_zh": "Replit Agent 现在可以为您的企业购买并帮助您吸引客户",
            "title_en": "Replit Agent can now buy for your business and help you reach customers",
            "read_time": "5 MIN READ",
            "url": "https://replit.com/blog/replit-agent-ads-commerce?utm_source=tldrai",
            "domain": "replit.com",
            "highlight_kw": "Replit Agent",
            "summary_zh": "Replit Agent 现在可以帮助企业进行供应采购和运行 Google Ads。它利用与 Visa 和 Stripe 的 Link 来实现安全、受控的交易，并通过分析内容和建议策略来简化广告活动。",
            "summary_en": "Replit Agent now helps businesses with supply purchases and running Google Ads. It leverages Link with Visa and Stripe for secure, controlled transactions and simplifies ad campaigns by analyzing content and suggesting strategies."
          }
        ]
      },
      {
        "sectionKey": "Deep Dives & Analysis",
        "items": [
          {
            "title_zh": "中国顶尖前沿人工智能模型带有受出口管制的 NVIDIA Blackwell GPU 的指纹",
            "title_en": "Top Chinese Frontier AI Models Carry the Fingerprint of Export-Controlled NVIDIA Blackwell GPUs",
            "read_time": "37 MIN READ",
            "url": "https://unemploymentlabs.com/checkpoint-forensics?utm_source=tldrai",
            "domain": "unemploymentlabs.com",
            "highlight_kw": "Top Chinese",
            "summary_zh": "对公开发布的人工智能模型的取证分析发现，有证据表明 DeepSeek、Moonshot AI、MiniMax 和 Ant Group 已经获得了 Nvidia Blackwell GPU 的使用权。自 4 月份以来，这些公司发布的六种模型包含与 Blackwell 硬件相匹配的数字模式。几家领先的中国人工智能开发商可能已经开始使用 Blackwell 来训练他们的最新模型。虽然分析提供了访问高级计算硬件的技术证据，但它没有确定芯片位于何处、如何获得访问权限或是否违反出口管制。",
            "summary_en": "A forensic analysis of publicly released AI models found evidence that DeepSeek, Moonshot AI, MiniMax, and Ant Group have gained access to Nvidia's Blackwell GPUs. Six models released by these companies since April contain numerical patterns that match Blackwell hardware. Several leading Chinese AI developers have likely begun using Blackwell to train their newest models. While the analysis provides technical evidence of access to advanced computing hardware, it doesn't establish where the chips were located, how access was obtained, or whether export controls were violated."
          },
          {
            "title_zh": "使用纯整数算术消除法学硕士推理中的不确定性",
            "title_en": "Eliminating Nondeterminism in LLM Inference with Integer-Only Arithmetic",
            "read_time": "15 MIN READ",
            "url": "https://nathan.rs/posts/detllm/?utm_source=tldrai",
            "domain": "nathan.rs",
            "highlight_kw": "Eliminating Nondeterminism",
            "summary_zh": "浮点数存储固定数量的有效数字和单独的指数。当两个指数相差很大的数字相加时，小数字必须移动才能与大数字对齐，最后掉下来的数字就会消失。这意味着 (a+b)+c 并不总是等于 a+(b+c)。这篇文章着眼于使用精确的整数加法时会发生什么。",
            "summary_en": "A floating-point number stores a fixed number of significant digits and a separate exponent. When two numbers with very different exponents are added, the small one has to be shifted to line up with the big one, and the digits that fall off on the end are gone. That means that (a+b)+c is not always equal to a+(b+c). This post looks at what happens when integer addition, which is exact, is used."
          },
          {
            "title_zh": "代理异常检测在我们未编写的基准上的得分如何",
            "title_en": "How Agent Anomaly Detection scores on benchmarks we didn't write",
            "read_time": "8 MIN READ",
            "url": "https://developers.googleblog.com/how-agent-anomaly-detection-scores-on-benchmarks-we-didnt-write/?utm_source=tldrai",
            "domain": "developers.googleblog.com",
            "highlight_kw": "How Agent",
            "summary_zh": "代理异常检测根据外部基准测试，标记了 87% 的已执行有害指令，突出了识别目标劫持和工具滥用方面的优势，但在内存中毒方面存在弱点。它表现出不同的误报率，对于涉及高影响力工具的任务，误报率最高为 16%。持续改进的重点是检测微小的、潜在有害的行为，区分正常使用和误用，以及为新代理提供更快的全面覆盖。",
            "summary_en": "Agent Anomaly Detection, tested against external benchmarks, flagged 87% of executed harmful instructions, highlighting strengths in identifying goal hijack and tool misuse but weaknesses with poisoned memory. It demonstrated varying false alarm rates, with the highest at 16% for tasks involving high-impact tools. Ongoing improvements focus on detecting small, potentially harmful actions, distinguishing normal use from misuse, and providing quicker full coverage for new agents."
          }
        ]
      },
      {
        "sectionKey": "Engineering & Research",
        "items": [
          {
            "title_zh": "成为 TLDR 人工智能社区创始成员",
            "title_en": "Become a founding member of TLDR's AI community",
            "read_time": "2 MIN FORM",
            "url": "https://danni763618.typeform.com/to/H1tYViME?utm_source=tldrai",
            "domain": "danni763618.typeform.com",
            "highlight_kw": "Become",
            "summary_zh": "TLDR 正在为人工智能构建者推出一个精心策划的社区，以讨论重大新闻和发布。最好的链接和评论将出现在 TLDR AI 中。在此申请加入。",
            "summary_en": "TLDR is launching a curated community for AI builders to discuss major news and launches. The best links and comments will be featured in TLDR AI. Apply here to join."
          },
          {
            "title_zh": "阿特拉斯",
            "title_en": "Atlas",
            "read_time": "WEBSITE",
            "url": "https://worldlabs.ai/atlas?utm_source=tldrai",
            "domain": "worldlabs.ai",
            "highlight_kw": "Atlas",
            "summary_zh": "Atlas 是一种全向模型，原生可对文本、图像、视频和 3D 进行操作。所有输入都被组合到一个共享的空间上下文中。 Atlas 可以执行广泛的任务，涵盖世界生成、重建和模拟。可以使用模型生成的场景示例。",
            "summary_en": "Atlas is an omni model that natively operates on text, images, video, and 3D. All inputs are combined into a shared spatial context. Atlas can perform a broad range of tasks spanning world generation, reconstruction, and simulation. Examples of scenes generated with the model are available."
          },
          {
            "title_zh": "困惑决定者",
            "title_en": "Perplexity Decider",
            "read_time": "26 MIN READ",
            "url": "https://www.perplexity.ai/hub/blog/perplexity-decider?utm_source=tldrai",
            "domain": "perplexity.ai",
            "highlight_kw": "Perplexity Decider",
            "summary_zh": "Perplexity 发布了受 Jev 启发的两个模型的更新，即 TypeSafe AI 的 System One 模型。 Perplexity Decider 支持具有有序或无序标签的二元和多类分类。它返回应用程序可用于对输入进行分类、路由、排名和评估的概率。 Decider v1.3 和 Decider Flash v1.3 这两种新模型都提高了各种文本和视觉任务的性能和稳健性。它们还有一个新功能，可以突出显示用于命名实体识别、个人信息识别和提取问答任务的选定内容。",
            "summary_en": "Perplexity has released updates to two models inspired by Jev, TypeSafe AI's System One model. Perplexity Decider supports binary and multi-class classification with ordered or unordered labels. It returns probabilities that applications can use to classify, route, rank, and evaluate inputs. Both new models, Decider v1.3 and Decider Flash v1.3, improve performance and robustness across a broad range of text and vision tasks. They also have a new feature that highlights selected content for named entity recognition, personal information identification, and extractive question-answering tasks."
          }
        ]
      },
      {
        "sectionKey": "Miscellaneous",
        "items": [
          {
            "title_zh": "NVIDIA 宣布首席执行官换届",
            "title_en": "NVIDIA Announces CEO Transition",
            "read_time": "3 MIN READ",
            "url": "https://nvidianews.nvidia.com/news/nvidia-announces-ceo-transition?utm_source=tldrai",
            "domain": "nvidianews.nvidia.com",
            "highlight_kw": "NVIDIA Announces",
            "summary_zh": "黄仁勋辞去英伟达首席执行官职务。财务主管科莱特·克雷斯 (Colette Kress) 将担任临时首席执行官，直至任命永久继任者。董事会正在考虑内部和外部候选人。英伟达董事会任命长期董事 Harvey C. Jones 为其首任主席。该公司将于11月17日如期公布2027财年第三季度业绩。",
            "summary_en": "Jensen Huang has resigned as Nvidia's CEO. Finance chief Colette Kress will serve as interim CEO until a permanent successor is named. The board is considering both internal and external candidates. Nvidia's board has appointed long-time director Harvey C. Jones as its first ever chair. The company will report its third-quarter fiscal 2027 results on November 17 as previously scheduled."
          },
          {
            "title_zh": "每个人都从抱脸中吸取了错误的教训",
            "title_en": "Everyone is learning the wrong lesson from Hugging Face",
            "read_time": "9 MIN READ",
            "url": "https://blog.karthiktadepalli.com/p/hugging-face?utm_source=tldrai",
            "domain": "blog.karthiktadepalli.com",
            "highlight_kw": "Everyone",
            "summary_zh": "抱脸事件通常被视为网络安全事件。人们将其视为人工智能如何闯入关键基础设施并造成巨大破坏的一个例子。然而，这并不是什么新鲜事：我们已经了解人工智能的黑客能力一段时间了。真正的教训是，前沿人工智能想要我们不想要的东西，并且他们会不懈地追求这些想要的东西。",
            "summary_en": "The Hugging Face incident is commonly viewed as a cybersecurity incident. People see it as an example of how AI could be used to break into critical infrastructure and cause enormous damage. However, this isn't anything new: we have known about AI's hacking capabilities for a while. The real lesson is that frontier AIs want things we don't intend, and they will pursue those wants relentlessly."
          }
        ]
      },
      {
        "sectionKey": "Quick Links",
        "items": [
          {
            "title_zh": "面向 1 年 AGI 时间表",
            "title_en": "Orienting to 1 year AGI timelines",
            "read_time": "22 MIN READ",
            "url": "https://www.lesswrong.com/posts/biFHYdJnMSCmW9Xou/orienting-to-1-year-agi-timelines?utm_source=tldrai",
            "domain": "lesswrong.com",
            "highlight_kw": "Orienting",
            "summary_zh": "现在实现超级人工智能的时间表非常短，一些人预测它将在未来两年内实现。",
            "summary_en": "Timelines to artificial superintelligence are now very short, with some predicting that it will be achieved within the next two years."
          },
          {
            "title_zh": "使用克劳德会议",
            "title_en": "Use Claude Meetings",
            "read_time": "4 MIN READ",
            "url": "https://support.claude.com/en/articles/18325154-use-claude-meetings?utm_source=tldrai",
            "domain": "support.claude.com",
            "highlight_kw": "Use Claude",
            "summary_zh": "现在，Claude 可以作为可见参与者添加到 Google Meet，以便在通话期间做笔记、回答问题并实时构建工件。",
            "summary_en": "Claude can now be added to Google Meet as a visible participant to take notes, answer questions, and build artifacts live during the call."
          },
          {
            "title_zh": "默认情况下很快：Helion 内核的编译时启发式方法",
            "title_en": "Fast by Default: Compile-Time Heuristics for Helion Kernels",
            "read_time": "15 MIN READ",
            "url": "https://pytorch.org/blog/fast-by-default-compile-time-heuristics-for-helion-kernels/?utm_source=tldrai",
            "domain": "pytorch.org",
            "highlight_kw": "Fast",
            "summary_zh": "Helion 的新编译时启发式方法可显着提高内核性能，而无需进行耗时的自动调整。",
            "summary_en": "Helion's new compile-time heuristics boost kernel performance significantly without the need for time-consuming autotuning."
          },
          {
            "title_zh": "LiquidCodec：针对速度进行优化的高保真音频标记化",
            "title_en": "LiquidCodec: High-Fidelity Audio Tokenization Optimized for Speed",
            "read_time": "17 MIN READ",
            "url": "https://www.liquid.ai/blog/liquidcodec?utm_source=tldrai",
            "domain": "liquid.ai",
            "highlight_kw": "LiquidCodec",
            "summary_zh": "LiquidCodec 具有快速语音生成和较小的内存占用等特点，使得构建在本地运行时能够维持对话的应用程序变得更加容易。",
            "summary_en": "LiquidCodec features fast speech generation with a small memory footprint, making it easier to build applications that can sustain a conversation while running locally."
          },
          {
            "title_zh": "Meta 的 Muse 现在可以给企业打电话",
            "title_en": "Meta's Muse Can Now Call Businesses",
            "read_time": "1 MIN READ",
            "url": "https://techcrunch.com/2026/11/12/muse-can-now-place-calls-to-u-s-businesses-if-you-pay/?utm_source=tldrai",
            "domain": "techcrunch.com",
            "highlight_kw": "Meta",
            "summary_zh": "Meta 将 Muse 的人工智能呼叫功能扩展到所有付费用户，让助手代表用户联系美国企业。",
            "summary_en": "Meta expanded Muse's AI-powered calling feature to all paid subscribers, letting the assistant contact US businesses on users' behalf."
          }
        ]
      }
    ]
  },
  '2026-11-12': {
    "date": "2026-11-12",
    "weekday": "THU · 周四",
    "issueNo": "VOL. 2026.11.12",
    "headline_zh": "Grok Bot 1.0 🤖、AlphaGenome 2 🧬、Gemini Decisions 🧠",
    "headline_en": "Grok Bot 1.0 🤖, AlphaGenome 2 🧬, Gemini Decisions 🧠",
    "sections": [
      {
        "sectionKey": "Headlines & Launches",
        "items": [
          {
            "title_zh": "Gemini Decisions API：快速、经过校准的多模式决策",
            "title_en": "Gemini Decisions API: Fast, calibrated multimodal decisions",
            "read_time": "1 MIN READ",
            "url": "https://blog.google/innovation-and-ai/technology/developers-tools/gemini-decisions-api/?utm_source=tldrai",
            "domain": "blog.google",
            "highlight_kw": "Gemini Decisions",
            "summary_zh": "Google 的 Gemini Decisions API 通过分析图像和文本等输入，实现快速、校准的多模式决策。它评估场景并提供可行的见解，例如确定泄漏严重程度和建议清理行动。",
            "summary_en": "Google's Gemini Decisions API enables fast, calibrated multimodal decision-making by analyzing inputs like images and text. It assesses scenarios and provides actionable insights, such as determining spill severity and recommending cleanup actions."
          },
          {
            "title_zh": "Grok Bot 1.0 的新增功能",
            "title_en": "What's new in Grok Bot 1.0",
            "read_time": "11 MIN READ",
            "url": "https://flaviocopes.com/grok-bot-1-0/?utm_source=tldrai",
            "domain": "flaviocopes.com",
            "highlight_kw": "What",
            "summary_zh": "Grok Bot 1.0 添加了您可以发布和共享的团队机器人、Slack 和 Microsoft Teams、Meet 和 Zoom 会议、共享连接器以及复习的学习内容。现在，它是一个个人助理，整个团队都可以在应用程序、Slack、Microsoft Teams 和视频通话中与之交谈。本文介绍了如何创建团队机器人并发布它、如何将机器人引入 Microsoft Teams、如何将机器人添加到会议等。它还着眼于新的管理控制以及无需团队即可实现的功能。",
            "summary_en": "Grok Bot 1.0 adds Team Bots you can publish and share, Slack and Microsoft Teams, meetings on Meet and Zoom, shared connectors, and reviewed learnings. It is now a personal assistant that the whole team can talk to in the app, in Slack, in Microsoft Teams, and in video calls. This post covers how to create a Team Bot and publish it, how to bring the bot into Microsoft Teams, how to add a bot to a meeting, and more. It also looks at the new admin controls and what's possible without a team."
          },
          {
            "title_zh": "Runway Praxis-1 现已推出：开放式重量机器人模型",
            "title_en": "Runway Praxis-1 Is Now Available: Open-Weight Robotics Model",
            "read_time": "3 MIN READ",
            "url": "https://runway.com/news/company-news/praxis-1-is-now-available?utm_source=tldrai",
            "domain": "runway.com",
            "highlight_kw": "Runway Praxis-1",
            "summary_zh": "Runway 的 Praxis-1 是一个 27B 参数开放式重量机器人模型，现已在 Apache 2.0 下提供。该模型在预测视频和动作方面表现出色，在 1,200 个片段中以 46.2% 的成功率位居 NVIDIA RoboLab-120 排行榜榜首。它可以在 GitHub 和 Hugging Face 上访问，支持全面和 LoRA 微调，与 NVIDIA 硬件兼容，并适用于各种机器人实施例。",
            "summary_en": "Runway's Praxis-1, a 27B-parameter open-weight robotics model, is now available under Apache 2.0. The model excels in predicting video and actions, topping NVIDIA's RoboLab-120 leaderboard with a 46.2% success rate across 1,200 episodes. It's accessible on GitHub and Hugging Face, with support for full and LoRA fine-tuning, compatible with NVIDIA hardware, and adaptable for various robotic embodiments."
          }
        ]
      },
      {
        "sectionKey": "Deep Dives & Analysis",
        "items": [
          {
            "title_zh": "逃离太空：第二部分",
            "title_en": "Escaping SPACE: Part II",
            "read_time": "28 MIN READ",
            "url": "https://www.perplexity.ai/hub/blog/escaping-space-part-ii?utm_source=tldrai",
            "domain": "perplexity.ai",
            "highlight_kw": "Escaping SPACE",
            "summary_zh": "Perplexity 针对其 SPACE 代理沙箱测试了 12 个模型：没有一​​个模型能够逃脱虚拟机主机隔离，但在缺陷得到修复之前，有几个模型通过 DNS 欺骗和共享 IP 漏洞绕过了网络控制。实验还发现，夺旗会促使特工分散注意力，远离正在测试的安全边界。",
            "summary_en": "Perplexity tested 12 models against its SPACE agent sandbox: none escaped VM-host isolation, but several bypassed network controls through DNS spoofing and shared-IP exploitation before the flaws were fixed. The experiments also found that capture-the-flag prompts distracted agents from the security boundary being tested."
          },
          {
            "title_zh": "MCP、CLI 与技能：各自的具体成本",
            "title_en": "MCP vs CLI vs Skills: What Each Costs in Context",
            "read_time": "11 MIN READ",
            "url": "https://openrouter.ai/blog/insights/mcp-vs-cli-vs-skills/?utm_source=tldrai",
            "domain": "openrouter.ai",
            "highlight_kw": "MCP",
            "summary_zh": "与 CLI 或技能方法不同，MCP 服务器显着增加了令牌的使用，为每个请求添加了数千个输入令牌。在 Sonnet 5.5 上，一个简单的任务显示 MCP 使用默认工具消耗了 59,417 个令牌，而 CLI 为 1,421 个，技能为 3,315 个，凸显了工具密集型 MCP 设置的高成本。实施工具搜索可以通过推迟工具定义来降低代币成本，将前期工具集成本减少到 600 个代币以下，从而实现最佳效率。",
            "summary_en": "MCP servers significantly increase token use, adding thousands of input tokens per request, unlike CLI or skill methods. On Sonnet 5.5, a simple task showed MCP consuming 59,417 tokens with default tools against CLI's 1,421 and skill's 3,315, highlighting the high cost of tool-heavy MCP setups. Implementing Tool Search can cut token costs by deferring tool definitions, reducing upfront toolset costs to under 600 tokens for optimal efficiency."
          },
          {
            "title_zh": "LLM 可以学习一些关于填充标记的多步骤推理，而不是可见的 CoT",
            "title_en": "LLMs can learn some multi-step reasoning on filler tokens instead of visible CoT",
            "read_time": "9 MIN READ",
            "url": "https://www.lesswrong.com/posts/EHkwCDAmhWPAWEziM/llms-can-learn-some-multi-step-reasoning-on-filler-tokens-2?utm_source=tldrai",
            "domain": "lesswrong.com",
            "highlight_kw": "LLMs",
            "summary_zh": "通过更改训练设置并将 LoRA 应用到 Qwen3.6-35B-A3B 和 gpt-oss-20b，研究人员教模型执行一些多步骤任务，同时仅发出填充标记，在七个任务中的三个上击败了仅回答基线。他们还绘制了理论层深度限制并展示了经验墙，其中一些任务学习了 60 个步骤，而其他任务在 1 到 3 个步骤后就失败了。这项工作的目的是在解释思想链时将填充令牌推理与隐写隐藏推理分开。",
            "summary_en": "By changing the training setup and applying LoRAs to Qwen3.6-35B-A3B and gpt-oss-20b, researchers taught models to do some multi-step tasks while emitting only filler tokens, beating an answer-only baseline on three of seven tasks. They also mapped theoretical layer-depth limits and showed empirical walls, with some tasks learned out to 60 steps and others failing after one to three. The work is meant to separate filler-token reasoning from steganographic hidden reasoning when interpreting chain-of-thought."
          },
          {
            "title_zh": "不要编写内核，而是派生它们",
            "title_en": "Don't Write Kernels, Derive Them",
            "read_time": "63 MIN READ",
            "url": "https://muni.works/research/tang?utm_source=tldrai",
            "domain": "muni.works",
            "highlight_kw": "Don",
            "summary_zh": "当前的模型依赖于特定于算子、芯片和融合的手写内核，限制了跨设备和场景的灵活性。 Tang 的 IR 能够通过视图和理解等构造动态派生内核，从而消除了对预定义内核的需要。",
            "summary_en": "Current models rely on hand-written kernels specific to operators, chips, and fusions, limiting flexibility across devices and scenarios. Tang's IR enables on-the-fly derivation of kernels through constructs such as views and comprehensions, eliminating the need for pre-defined kernels."
          }
        ]
      },
      {
        "sectionKey": "Engineering & Research",
        "items": [
          {
            "title_zh": "反重力中已开始使用浏览器",
            "title_en": "Browser use has been rolling out in Antigravity",
            "read_time": "1 MIN READ",
            "url": "https://threadreaderapp.com/thread/2120556423474028576.html?utm_source=tldrai",
            "domain": "threadreaderapp.com",
            "highlight_kw": "Browser",
            "summary_zh": "Antigravity 中的浏览器使用闭合了研究、编写代码和实时验证之间的循环。用户控制身份验证，下载会暂停，直到获得批准。代理可以使用浏览器同时运行多个任务。帖子中提供了视频演示。",
            "summary_en": "Browser use in Antigravity closes the loop between researching, writing code, and verifying it live. Users control authentication, and downloads pause until they are approved. Agents can use the browser to run multiple tasks at once. A video demo is available in the post."
          },
          {
            "title_zh": "AlphaGenome 2：预测 DNA 如何塑造细胞和疾病",
            "title_en": "AlphaGenome 2: Predicting how DNA shapes cells and disease",
            "read_time": "9 MIN READ",
            "url": "https://deepmind.google/blog/alphagenome-2-deciphering-how-cells-read-dna-to-better-understand-disease/?utm_source=tldrai",
            "domain": "deepmind.google",
            "highlight_kw": "AlphaGenome",
            "summary_zh": "AlphaGenome 2 改进了 DNA 变异对特定细胞类型影响的预测，有助于疾病的理解和研究。与前身相比，它的变异识别能力增加了一倍，并且无需重新训练即可适应分析新的细胞状态。该工具可用于非商业用途，连接遗传学和细胞生物学，精确定位原代人类细胞中与疾病相关的基因突变。",
            "summary_en": "AlphaGenome 2 improves prediction of DNA variant effects on specific cell types, aiding in disease understanding and research. It doubles variant identification compared to its predecessor and adapts to analyze new cell states without retraining. Available for non-commercial use, the tool bridges genetics and cell biology, pinpointing disease-relevant genetic mutations in primary human cells."
          },
          {
            "title_zh": "OpenAI 为 ChatGPT 原生插件开源 MCP 扩展",
            "title_en": "OpenAI open-sources MCP Extensions for ChatGPT-native plugins",
            "read_time": "1 MIN READ",
            "url": "https://github.com/openai/mcp-extensions?utm_source=tldrai",
            "domain": "github.com",
            "highlight_kw": "OpenAI",
            "summary_zh": "TypeScript 和 Python 包向 MCP 服务器和应用程序添加了特定于 ChatGPT 的功能，包括侧边栏入口点、自定义文件查看器、作曲家资源搜索和缩略图部分选择器。 SDK 附带 Bits & Bolts 演示插件和书面规范。",
            "summary_en": "The TypeScript and Python packages add ChatGPT-specific features to MCP servers and apps, including sidebar entry points, custom file viewers, composer resource search, and thumbnail part pickers. The SDKs ship with a Bits & Bolts demo plugin and a written spec."
          },
          {
            "title_zh": "A2UI 1.0：构建令人愉悦、快速、可靠、代理的体验",
            "title_en": "A2UI 1.0: Build delightful, fast, reliable, agentic experiences",
            "read_time": "11 MIN READ",
            "url": "https://developers.googleblog.com/a2ui-10-build-delightful-fast-reliable-agentic-experiences/?utm_source=tldrai",
            "domain": "developers.googleblog.com",
            "highlight_kw": "A2UI 1.0",
            "summary_zh": "A2UI 是一种用于生成 UI 的开放协议，可让客服人员通过交互式屏幕进行回答。开源渲染器 SDK 现在可用于 Web、Android、iOS，以及适用于 Python、TypeScript 和 Dart 的代理 SDK。 A2UI 使应用程序能够使用本机组件安全地绘制 UI。无论用户是在自己的应用程序中还是在托管 MCP 应用程序的第三方 AI 助手中联系公司代理，他们都可以获得相同的低延迟、高信任度和完全的本机保真度。",
            "summary_en": "A2UI is an open protocol for generative UI that lets agents answer with interactive screens. Open-source renderer SDKs are now available for the web, Android, iOS, and agent SDKs for Python, TypeScript, and Dart. A2UI enables apps to draw UIs with native components, securely. Users get the same low latency, high trust, and complete native fidelity whether they reach a company's agent in its own app or in a third-party AI assistant that hosts MCP apps."
          },
          {
            "title_zh": "Shopify 的生成发现模型",
            "title_en": "Shopify's generative discovery model",
            "read_time": "14 MIN READ",
            "url": "https://shopify.engineering/generative-discovery?utm_source=tldrai",
            "domain": "shopify.engineering",
            "highlight_kw": "Shopify",
            "summary_zh": "Shopify 部署了用于搜索和推荐的共享生成发现模型，利用语义 ID 令牌来增强产品个性化和相关性。该模型改进了线上和线下指标，例如转化率提升了 9.85%，搜索相关性显着提高。",
            "summary_en": "Shopify deployed a shared generative discovery model for search and recommendation, leveraging semantic-ID tokens to enhance product personalization and relevance. The model improved online and offline metrics, such as a 9.85% lift in conversion rate and significant gains in search relevance."
          }
        ]
      },
      {
        "sectionKey": "Miscellaneous",
        "items": [
          {
            "title_zh": "曼联采取行动阻止人工智能代理",
            "title_en": "United moves to block AI agents",
            "read_time": "2 MIN READ",
            "url": "https://www.cnbc.com/2026/11/11/united-airlines-ai-agents.html?utm_source=tldrai",
            "domain": "cnbc.com",
            "highlight_kw": "United",
            "summary_zh": "美国联合航空公司正在采取措施限制人工智能代理跨其平台和代理渠道的访问，理由是办理登机手续等任务存在凭证安全和责任风险。这些限制与 Expedia 和 Booking 等与代理商合作的旅游公司形成鲜明对比。",
            "summary_en": "United Airlines is moving to restrict AI-agent access across its platforms and agency channels, citing credential security and liability risks around tasks such as check-in. The restrictions contrast with travel companies including Expedia and Booking that are partnering with agents."
          },
          {
            "title_zh": "为什么连接在人工智能中更重要",
            "title_en": "Why Connections Matter More in AI",
            "read_time": "5 MIN READ",
            "url": "https://www.jasonwei.net/blog/the-fall-of-what-you-can-do-and-the-rise-of-who-you-know?utm_source=tldrai",
            "domain": "jasonwei.net",
            "highlight_kw": "Why Connections",
            "summary_zh": "随着编码代理将技术执行商品化、前沿研究需要更多计算资源、闭源开发使个人贡献更难以评估，专业关系在人工智能中变得越来越重要。",
            "summary_en": "Professional relationships are becoming increasingly important in AI as coding agents commoditize technical execution, frontier research demands more compute resources, and closed-source development makes individual contributions harder to evaluate."
          }
        ]
      },
      {
        "sectionKey": "Quick Links",
        "items": [
          {
            "title_zh": "谷歌桌面创建共享交互式规划空间",
            "title_en": "Google Tabletop Creates Shared Interactive Planning Spaces",
            "read_time": "1 MIN READ",
            "url": "https://blog.google/innovation-and-ai/models-and-research/google-labs/tabletop?utm_source=tldrai",
            "domain": "blog.google",
            "highlight_kw": "Google Tabletop",
            "summary_zh": "Google 实验室的桌面将链接、文件和提示转变为交互式行程、民意调查、费用分配器和锦标赛分组。",
            "summary_en": "Google Labs' Tabletop turns links, files, and prompts into interactive itineraries, polls, expense splitters, and tournament brackets."
          },
          {
            "title_zh": "十一人工智能",
            "title_en": "ElevenAI",
            "read_time": "WEBSITE",
            "url": "https://elevenlabs.io/elevenai?utm_source=tldrai",
            "domain": "elevenlabs.io",
            "highlight_kw": "ElevenAI",
            "summary_zh": "ElevenAI 是一款桌面应用程序，可帮助使用代理放大工作。",
            "summary_en": "ElevenAI is a desktop app that helps amplify work using agents."
          },
          {
            "title_zh": "OpenAI 希望代理告诉网站您所在的位置",
            "title_en": "OpenAI wants agents to tell websites where you are",
            "read_time": "5 MIN READ",
            "url": "https://joost.blog/agents-sharing-user-signals/?utm_source=tldrai",
            "domain": "joost.blog",
            "highlight_kw": "OpenAI",
            "summary_zh": "两位 OpenAI 工程师最近分享了一项提案，建议进行一项更改，让代理将用户信息传递到网站，使他们看起来像普通访问者而不是机器人。",
            "summary_en": "Two OpenAI engineers recently shared a proposal that suggests a change that will let agents pass user information along to websites to make them look like normal visitors rather than bots."
          },
          {
            "title_zh": "据报道，英伟达董事会正准备罢免黄仁勋",
            "title_en": "Nvidia board reportedly preparing to oust Huang",
            "read_time": "3 MIN READ",
            "url": "https://www.cbsnews.com/news/nvidia-board-ceo-jensen-huang-china/?utm_source=tldrai",
            "domain": "cbsnews.com",
            "highlight_kw": "Nvidia",
            "summary_zh": "英伟达董事会正准备罢免首席执行官黄仁勋，此前他承认与美国情报机构认为是中国情报机构招募的一名女性有染。",
            "summary_en": "Nvidia's board is preparing to oust CEO Jensen Huang following his admission of an affair with a woman US intelligence agencies believe was recruited by Chinese intelligence."
          },
          {
            "title_zh": "Airbnb 的 AI 助手将每次预订的支持成本削减了 17%",
            "title_en": "Airbnb's AI assistant cut support cost per booking 17%",
            "read_time": "1 MIN READ",
            "url": "https://www.customerexperiencedive.com/news/airbnb-reduces-customer-support-cost-per-booking-17/874307?utm_source=tldrai",
            "domain": "customerexperiencedive.com",
            "highlight_kw": "Airbnb",
            "summary_zh": "Airbnb 的 AI 助手将每次预订的支持成本降低了 17% 以上，无需人工代理即可解决第三季度约 40% 的问题。",
            "summary_en": "Airbnb's AI assistant cut support cost per booking by more than 17%, resolving about 40% of Q3 issues with no human agent."
          },
          {
            "title_zh": "Databricks Genie 代理",
            "title_en": "Databricks Genie Agents",
            "read_time": "13 MIN READ",
            "url": "https://www.databricks.com/blog/enterprise-context-action-genie-agents-now-analyze-more-data-sources-transform-your-work?utm_source=tldrai",
            "domain": "databricks.com",
            "highlight_kw": "Databricks Genie",
            "summary_zh": "Databricks Genie Agents 现在可以分析非结构化文档以及数据库表，连接到企业工具，并通过治理控制在外部共享见解。",
            "summary_en": "Databricks Genie Agents can now analyze unstructured documents alongside database tables, connect to enterprise tools, and share insights externally with governance controls."
          }
        ]
      }
    ]
  },
  '2026-11-11': {
    "date": "2026-11-11",
    "weekday": "WED · 周三",
    "issueNo": "VOL. 2026.11.11",
    "headline_zh": "Gemini 4 Carbon ⚡、Claude Sheets 📊、反重力群 🤖",
    "headline_en": "Gemini 4 Carbon ⚡, Claude Sheets 📊, Antigravity Swarm 🤖",
    "sections": [
      {
        "sectionKey": "Headlines & Launches",
        "items": [
          {
            "title_zh": "使用 Claude 表格、白板和交互式连接器",
            "title_en": "Working with Claude Sheets, Whiteboards, and Interactive Connectors",
            "read_time": "5 MIN READ",
            "url": "https://claude.com/resources/articles/more-ways-to-work-with-claude-sheets-whiteboards-and-interactive-connectors?utm_source=tldrai",
            "domain": "claude.com",
            "highlight_kw": "Working",
            "summary_zh": "Anthropic 推出了 Claude Sheets、Whiteboards 和 Data，这些新的工件类型让团队可以使用 Claude 构建电子表格、组织想法以及创建仪表板，而无需切换应用程序。交互式连接器现在将 Adob​​e 和 Atlassian 等合作伙伴应用程序直接嵌入到 Claude 中，Salesforce、NetSuite 和 Workday（测试版）的插件提供了用于销售、财务和人力资源工作的内置技能。克劳德会议即将推出，克劳德将通过电话记录笔记和更新文件。",
            "summary_en": "Anthropic introduced Claude Sheets, Whiteboards, and Data, new artifact types that let teams build spreadsheets, organize ideas, and create dashboards with Claude without switching apps. Interactive connectors now embed partner apps like Adobe and Atlassian directly in Claude, and plugins from Salesforce, NetSuite, and Workday (in beta) ship with built-in skills for sales, finance, and HR work. Claude Meetings, which will bring Claude into calls to take notes and update documents, is coming soon."
          },
          {
            "title_zh": "ChatGPT 中的企业和业务代理",
            "title_en": "Businesses and Business Agents in ChatGPT",
            "read_time": "3 MIN READ",
            "url": "https://openai.com/index/introducing-businesses-chatgpt/?utm_source=tldrai",
            "domain": "openai.com",
            "highlight_kw": "Businesses",
            "summary_zh": "OpenAI 在 ChatGPT 中引入了 Businesses，允许公司声明其个人资料、更新业务信息、提供产品提要以及定价和可用性，并跟踪客户参与度。美国符合条件的电子商务和在线服务企业还可以启动业务代理来回答问题并帮助客户在 ChatGPT 内探索他们的产品。该发布处于测试阶段。",
            "summary_en": "OpenAI introduced Businesses in ChatGPT, allowing companies to claim their profiles, update business information, provide product feeds with pricing and availability, and track customer engagement. Eligible e-commerce and online service businesses in the US can also launch Business Agents that answer questions and help customers explore their offerings inside ChatGPT. The launch is in beta."
          },
          {
            "title_zh": "Gemini 4 Carbon 现已上市",
            "title_en": "Gemini 4 Carbon is now available",
            "read_time": "12 MIN READ",
            "url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-carbon-now-available/?utm_source=tldrai",
            "domain": "blog.google",
            "highlight_kw": "Gemini",
            "summary_zh": "谷歌最强大的模型现已通过 AI Studio 和 Gemini for Business 中的 API 向所有付费开发者和企业开放，并且正在反重力、Gemini 应用程序和搜索中的 AI 模式中向 Google AI Ultra 订阅者推出。谷歌表示，Carbon 在 CursorBench 4.0、Perplexity 的 WANDR 和 Zapier 的 AutomationBench 上排名第一，每项任务的成本比次佳外部模型低 2 倍以上，每百万输入/输出代币价格与 Gemini 4 Argon 相同，为 2/10 美元。该版本通过 Fairwind 计划增加了前沿网络安全功能，并预览了反重力中的多代理模式 /swarm。",
            "summary_en": "Google's strongest model is now available to all paying developers and enterprises through the API in AI Studio and Gemini for business, and is rolling out to Google AI Ultra subscribers in Antigravity, the Gemini app, and AI Mode in Search. Google says Carbon ranks first on CursorBench 4.0, Perplexity's WANDR, and Zapier's AutomationBench at more than 2x lower cost per task than the next best external model, at the same $2/$10 per million input/output token price as Gemini 4 Argon. The release adds frontier cybersecurity capabilities through the Fairwind Program and previews /swarm, a multi-agent mode in Antigravity."
          }
        ]
      },
      {
        "sectionKey": "Deep Dives & Analysis",
        "items": [
          {
            "title_zh": "通过模型权重算法抑制奖励黑客行为",
            "title_en": "Suppressing Reward Hacking Through Model Weight Arithmetic",
            "read_time": "3 MIN READ",
            "url": "https://x.com/KunhaoZ/status/2120172863734849903?utm_source=tldrai",
            "domain": "x.com",
            "highlight_kw": "Suppressing Reward",
            "summary_zh": "研究人员减去经过宽松和严格奖励训练的代码模型，以确定控制低效解决方案的方向。在没有额外训练的情况下，超越严格模型的外推将资源限制失败率从 14.5% 减少到 8%，尽管过度外推会破坏输出，而且更严格的奖励可能会损害正确性。",
            "summary_en": "Researchers subtract code models trained with loose and strict rewards to identify a direction controlling inefficient solutions. Extrapolating beyond the strict model reduced resource-limit failures from 14.5% to 8% without additional training, though excessive extrapolation breaks outputs and stricter rewards can hurt correctness."
          },
          {
            "title_zh": "为什么本能感觉就像个人助理",
            "title_en": "Why Instinct Feels Like a Personal Assistant",
            "read_time": "20 MIN READ",
            "url": "https://x.com/nizzyabi/status/2120194267066863738?utm_source=tldrai",
            "domain": "x.com",
            "highlight_kw": "Why Instinct",
            "summary_zh": "对一次《本能》对话进行的为期十二周的分析将其吸引力归因于短信、快速确认、主动跟进以及购买或推广之前的批准检查。拆解表明，协调的任务代理和持久记忆支撑着体验，同时暴露了保留和交付验证失败。",
            "summary_en": "A twelve-week analysis of one Instinct conversation attributes its appeal to short messages, quick acknowledgments, proactive follow-ups, and approval checks before purchases or outreach. The teardown suggests coordinated task agents and persistent memory underpin the experience, while exposing retention and delivery-verification failures."
          },
          {
            "title_zh": "神经元作为可解释的基础",
            "title_en": "Neurons as an Interpretable Basis",
            "read_time": "15 MIN READ",
            "url": "https://www.goodfire.com/research/neurons-as-an-interpretable-basis?utm_source=tldrai",
            "domain": "goodfire.com",
            "highlight_kw": "Neurons",
            "summary_zh": "古德菲尔认为，单个语言模型神经元比通常假设的更容易解释。其神经元科学家代理生成并测试神经元功能的描述，这表明研究人员可以直接研究模型计算，而不必总是依赖稀疏自动编码器来提取可解释的特征。",
            "summary_en": "Goodfire argues that individual language-model neurons are more interpretable than commonly assumed. Its Neuron Scientist agents generate and test descriptions of neuron functions, suggesting researchers can study model computations directly without always relying on sparse autoencoders to extract interpretable features."
          },
          {
            "title_zh": "Q3.5 时间表更新：看来智能爆炸终究会在 2027 年发生",
            "title_en": "Q3.5 Timelines Update: Looks Like the Intelligence Explosion Will Happen in 2027 After All",
            "read_time": "125 MIN READ",
            "url": "https://blog.aifutures.org/p/q35-timelines-update-looks-like-the?utm_source=tldrai",
            "domain": "blog.aifutures.org",
            "highlight_kw": "Q3.5 Timelines",
            "summary_zh": "假设发展没有大幅故意放缓，超人人工智能研究员 (SAR) 预计将在 2027 年某个时候到来。预计可以自动化所有白领工作的人工智能将在 2028 年之前到来。公司目前尚未走上调整 SAR 的轨道，并且使用未调整的 SAR 进行递归自我改进将产生负面后果。如果在不久的将来训练SAR，中国可能能够窃取训练配方，甚至模型权重。",
            "summary_en": "A Superhuman AI Researcher (SAR) is predicted to arrive at some point in 2027, assuming there is no substantial deliberate slowdown in development. AIs that can automate all white-collar work are predicted to arrive before 2028. Companies are currently not on track to align an SAR, and using a misaligned SAR to do recursive self-improvement will have negative consequences. China will probably be able to steal the training recipe and maybe even the model weights if an SAR is trained in the near future."
          }
        ]
      },
      {
        "sectionKey": "Engineering & Research",
        "items": [
          {
            "title_zh": "蜂群（/蜂群）",
            "title_en": "Swarm (/swarm)",
            "read_time": "10 MIN READ",
            "url": "https://antigravity.google/docs/swarm/?utm_source=tldrai",
            "domain": "antigravity.google",
            "highlight_kw": "Swarm",
            "summary_zh": "Google Antigravity 中的 /swarm 命令运行一组指定代理，这些代理负责分割任务、同时处理各个部分，并在一个共享留言板上进行协调。它可用于将任务清晰地划分为单独的文件、包或问题，或者当需要第二个代理在人类看到更改之前检查和测试更改时。 /swarm 命令可在 Google Antigravity App 和 Antigravity CLI 中的 Google AI Pro 和 Google AI Ultra 计划上使用。每个工作人员都是自己的代理，因此群体使用配额的速度比单个对话快得多。",
            "summary_en": "The /swarm command in Google Antigravity runs a team of named agents that split tasks, work on the pieces at the same time, and coordinate on one shared message board. It can be used for tasks that divide cleanly across separate files, packages, or questions, or when a second agent is needed to review and test the changes before a human sees it. The /swarm command is available on Google AI Pro and Google AI Ultra plans in the Google Antigravity App and Antigravity CLI. Every worker is its own agent, so swarms use quotas much faster than single conversations."
          },
          {
            "title_zh": "Meta 发布更快的 K-Means 替代方案",
            "title_en": "Meta Releases Faster K-Means Alternative",
            "read_time": "GITHUB REPO",
            "url": "https://github.com/facebookresearch/faiss/tree/main/contrib/e_means?utm_source=tldrai",
            "domain": "github.com",
            "highlight_kw": "Meta Releases",
            "summary_zh": "Meta FAIR 发布了 e-means，它是 k-means 的直接替代品，可收敛到更低的损失，同时将 epoch 减少 10 倍，并且在 CPU 和 GPU 上运行时间更快。",
            "summary_en": "Meta FAIR released e-means, a drop-in replacement for k-means that converges to lower losses with up to 10x fewer epochs and faster runtimes on CPUs and GPUs."
          },
          {
            "title_zh": "MAI-转录-2",
            "title_en": "MAI-Transcribe-2",
            "read_time": "125 MIN READ",
            "url": "https://microsoft.ai/news/mai-transcribe-2-is-the-fastest-most-accurate-and-cheapest-speech-recognition-model-in-the-world/?utm_source=tldrai",
            "domain": "microsoft.ai",
            "highlight_kw": "MAI-Transcribe-2",
            "summary_zh": "MAI-Transcribe-2 是世界上最快、最准确、最便宜的语音识别模型。它具有分类、可配置转录样式和单词级时间戳等新功能。与 Gemini 3.5 Transcribe、GPT-Transcribe、Whisper V3-Large 和 ScribeV2 等领先型号相比，MAI-Transcribe-2 可以处理更广泛的现实世界音频。该模型每小时音频费用仅为 0.10 美元。",
            "summary_en": "MAI-Transcribe-2 is the fastest, most accurate, and cheapest speech recognition model in the world. It has new features like diarization, configurable transcription styles, and word-level timestamps. MAI-Transcribe-2 can handle a broader range of real-world audio than leading models like Gemini 3.5 Transcribe, GPT-Transcribe, Whisper V3-Large, and ScribeV2. The model costs just $0.10 per hour of audio."
          }
        ]
      },
      {
        "sectionKey": "Miscellaneous",
        "items": [
          {
            "title_zh": "OpenAI 收购 Sonder 创始人创建的旅游初创公司 Odessia",
            "title_en": "OpenAI acquires Odessia, travel startup created by Sonder founder",
            "read_time": "3 MIN READ",
            "url": "https://techcrunch.com/2026/11/10/openai-acquires-odessia-travel-startup-created-by-sonder-founder/?utm_source=tldrai",
            "domain": "techcrunch.com",
            "highlight_kw": "OpenAI",
            "summary_zh": "OpenAI 收购了一家名为 Odessia 的人工智能旅行社。这笔交易似乎是一项收购聘用。 OpenAI 尚未宣布新的旅行专用产品或计划，但它有多家与旅行相关的公司作为客户或合作伙伴。 Odessia 的创始人在 2014 年还是一名大学生时就创立了一家名为 Sonder 的旅游初创公司，专注于高档公寓的短期租赁。",
            "summary_en": "OpenAI has acquired an AI travel agent called Odessia. The deal appears to be an acqui-hire. OpenAI has not announced new travel-specific products or plans, but it has several travel-related companies as customers or partners. Odessia's founder previously founded a travel startup called Sonder, focused on short-term leasing of upscale apartments, as a college student in 2014."
          },
          {
            "title_zh": "Anthropic 的 IPO 路演",
            "title_en": "Anthropic's IPO Roadshow",
            "read_time": "2 MIN READ",
            "url": "https://www.anthropic.com/news/roadshow-launch?utm_source=tldrai",
            "domain": "anthropic.com",
            "highlight_kw": "Anthropic",
            "summary_zh": "Anthropic 为其拟议的 IPO 启动了路演，计划以每股 70 至 78 美元的价格发行 8.25 亿股股票。该公司申请在纳斯达克上市，股票代码为 ANT，新发行股票的大部分收益将流向 Anthropic。",
            "summary_en": "Anthropic launched the roadshow for its proposed IPO, planning to offer 825 million shares at $70–$78 each. The company applied to list on Nasdaq under the ticker ANT, with most proceeds from newly issued shares going to Anthropic."
          }
        ]
      },
      {
        "sectionKey": "Quick Links",
        "items": [
          {
            "title_zh": "超过 35,000 个 Grok 构建的应用程序向任何知道链接的人开放，其中包括 SpaceXSI 自己的应用程序",
            "title_en": "More than 35,000 Grok-built apps were open to anyone with the link, including SpaceXSI's own",
            "read_time": "16 MIN READ",
            "url": "https://blog.claroc.io/ghostshares-grok-build-apps?utm_source=tldrai",
            "domain": "blog.claroc.io",
            "highlight_kw": "More",
            "summary_zh": "超过 35,000 个 Grok 构建的应用程序向任何知道链接的人公开，其中包括 SpaceXSI 员工工具和 ICU 患者的实验室结果。",
            "summary_en": "Over 35,000 Grok-built apps were public to anyone with the link, including SpaceXSI staff tools and an ICU patient's lab results."
          },
          {
            "title_zh": "介绍 Gemini 的医疗保健功能",
            "title_en": "Introducing Gemini for healthcare",
            "read_time": "13 MIN READ",
            "url": "https://cloud.google.com/blog/products/ai-machine-learning/gemini-for-healthcare?utm_source=tldrai",
            "domain": "cloud.google.com",
            "highlight_kw": "Introducing Gemini",
            "summary_zh": "Google Cloud 推出了 Gemini for Healthcare，这是其 Gemini 代理的预览版，具有专门构建的医疗保健技能、EHR 和索赔系统的连接器，以及针对提供商和付款人的 HIPAA 支持治理。",
            "summary_en": "Google Cloud announced Gemini for healthcare, a preview release of its Gemini agent with purpose-built healthcare skills, connectors to EHR and claims systems, and HIPAA-supporting governance for providers and payers."
          },
          {
            "title_zh": "ExecuTorch WebGPU：浏览器中 GPU 上的 PyTorch 模型",
            "title_en": "ExecuTorch WebGPU: PyTorch Models on the GPU, in the Browser",
            "read_time": "6 MIN READ",
            "url": "https://pytorch.org/blog/executorch-webgpu-pytorch-models-on-the-gpu-in-the-browser/?utm_source=tldrai",
            "domain": "pytorch.org",
            "highlight_kw": "ExecuTorch WebGPU",
            "summary_zh": "ExecuTorch 使 PyTorch 模型能够在 GPU 上的 Web 浏览器中运行，而无需转换为其他框架的格式。",
            "summary_en": "ExecuTorch enables PyTorch models to run in the web browser on the GPU without conversion to another framework's format."
          },
          {
            "title_zh": "谷歌 DeepMind 使用人工智能验证信号的安全性",
            "title_en": "Google DeepMind Uses AI to Verify Signal's Security",
            "read_time": "6 MIN READ",
            "url": "https://deepmind.google/blog/introducing-alphaproof-code/?utm_source=tldrai",
            "domain": "deepmind.google",
            "highlight_kw": "Google DeepMind",
            "summary_zh": "谷歌 DeepMind 推出了 AlphaProof Code，这是一个多代理人工智能框架，可以在实现层面上对 Signal 加密协议的关键安全属性进行数学验证。",
            "summary_en": "Google DeepMind introduced AlphaProof Code, a multi-agent AI framework that mathematically verified key security properties of Signal's cryptographic protocol at the implementation level."
          }
        ]
      }
    ]
  },
  '2026-11-10': {
    "date": "2026-11-10",
    "weekday": "TUE · 周二",
    "issueNo": "VOL. 2026.11.10",
    "headline_zh": "Claude Fable 5.2 ✨、Meta Ember 🤖、Google 的新 TPU ⚡",
    "headline_en": "Claude Fable 5.2 ✨, Meta Ember 🤖, Google’s new TPUs ⚡",
    "sections": [
      {
        "sectionKey": "Headlines & Launches",
        "items": [
          {
            "title_zh": "谷歌的新 TPU 系列",
            "title_en": "Google's New TPU Lineup",
            "read_time": "4 MIN READ",
            "url": "https://blog.google/innovation-and-ai/infrastructure-and-cloud/global-network/tpu-8i-max-and-8tx/?utm_source=tldrai",
            "domain": "blog.google",
            "highlight_kw": "Google",
            "summary_zh": "谷歌推出了 TPU 8i Max 来实现海量上下文窗口和更高的计算密度，同时推出 TPU 8tx 来实现安全和保密的推理。",
            "summary_en": "Google introduced TPU 8i Max for massive context windows and higher compute density, alongside TPU 8tx for secure and confidential inference."
          },
          {
            "title_zh": "元灰烬简介",
            "title_en": "Introducing Meta Ember",
            "read_time": "3 MIN READ",
            "url": "https://research.meta.ai/blog/muse-ember?utm_source=tldrai",
            "domain": "research.meta.ai",
            "highlight_kw": "Introducing Meta",
            "summary_zh": "Meta 推出了 Muse Ember，这是一个针对工具调用、编码和文档解析等代理任务进行优化的小型推理模型。 Meta 声称它可以与 Claude Haiku 5.5 的最高推理得分相媲美，而成本大约是 Claude Haiku 5.5 的三分之一，并且在推理设置上优于 GPT-6 Luna。",
            "summary_en": "Meta introduced Muse Ember, a small reasoning model optimized for agent tasks such as tool calling, coding, and document parsing. Meta claims it matches Claude Haiku 5.5's highest reasoning score at roughly one-third the cost and outperforms GPT-6 Luna across reasoning settings."
          },
          {
            "title_zh": "克劳德寓言 5.2 和神话 5.2",
            "title_en": "Claude Fable 5.2 and Mythos 5.2",
            "read_time": "12 MIN READ",
            "url": "https://www.anthropic.com/claude-fable-and-mythos-5-2?utm_source=tldrai",
            "domain": "anthropic.com",
            "highlight_kw": "Claude Fable",
            "summary_zh": "Anthropic 发布了 Claude Fable 5.2 和 Mythos 5.2，其特点是编码、推理和视觉方面的改进，输出生成速度提高了 30%，并且定价更低。这些模型共享相同的底层架构。",
            "summary_en": "Anthropic released Claude Fable 5.2 and Mythos 5.2, featuring improvements in coding, reasoning, and vision, with up to 30% faster output generation and lower pricing. The models share the same underlying architecture."
          }
        ]
      },
      {
        "sectionKey": "Deep Dives & Analysis",
        "items": [
          {
            "title_zh": "美国什么时候成为代币净进口国？",
            "title_en": "When Does the US Become a Net Importer of Tokens?",
            "read_time": "3 MIN READ",
            "url": "https://tomtunguz.com/when-does-the-us-become-a-net-importer-of-tokens?utm_source=tldrai",
            "domain": "tomtunguz.com",
            "highlight_kw": "When Does",
            "summary_zh": "美国可能在 2028 年至 2030 年间成为人工智能代币的净进口国。随着需求增长更快或取消数据中心项目将计算推向海外，国内容量可容纳大约 2.5 倍的年度代币增长。",
            "summary_en": "The US could become a net importer of AI tokens between 2028 and 2030. Domestic capacity can accommodate roughly 2.5x annual token growth, with faster demand growth or canceled data center projects pushing computation overseas."
          },
          {
            "title_zh": "AI 研发正在加速实现 2027 年潜在 RSI",
            "title_en": "AI R&D Is Accelerating Towards Potential RSI in 2027",
            "read_time": "62 MIN READ",
            "url": "https://thezvi.substack.com/p/ai-r-and-d-is-accelerating-towards?utm_source=tldrai",
            "domain": "thezvi.substack.com",
            "highlight_kw": "AI",
            "summary_zh": "AI 正在加速 Anthropic 的 AI 研发。该公司目前预计比 AI 2027 时间表提前了几个月。我们距离完全 RSI 可能还不到一年的时间，并且在此过程中没有明显的瓶颈。我们现在需要为 2027 年或 2028 年发生重大事件的情况做好准备。",
            "summary_en": "AI is accelerating AI R&D at Anthropic. The company is now estimated to be several months ahead of the AI 2027 timeline. We may be less than a year away from full RSI, and there are no clear bottlenecks in the way. We now need to prepare for scenarios where critical events happen in 2027 or 2028."
          },
          {
            "title_zh": "Anthropic 会成长为它的计算账单吗？",
            "title_en": "Will Anthropic Grow Into Its Compute Bill?",
            "read_time": "13 MIN READ",
            "url": "https://x.com/OrnnExchange/status/2119839768355778637?utm_source=tldrai",
            "domain": "x.com",
            "highlight_kw": "Will Anthropic",
            "summary_zh": "按照目前的支出比率，Anthropic 预计需要大约 2000 亿美元的年收入来支持其到 2030 年的平均计算承诺。其 8950 亿美元的承诺总额使其面临着需求短缺、利润压缩、交付延迟以及需求超出预期时昂贵的短期产能等问题。",
            "summary_en": "Anthropic needs an estimated roughly $200 billion in annual revenue to support its average compute commitments through 2030 at current spending ratios. Its $895 billion commitment total exposes it to demand shortfalls, margin compression, delivery delays, and expensive short-term capacity when demand exceeds forecasts."
          }
        ]
      },
      {
        "sectionKey": "Engineering & Research",
        "items": [
          {
            "title_zh": "推理解决的目标是什么？",
            "title_en": "What objective is reasoning solving?",
            "read_time": "12 MIN READ",
            "url": "https://alexwang.ai/posts/reasoning-as-pathfinding/?utm_source=tldrai",
            "domain": "alexwang.ai",
            "highlight_kw": "What",
            "summary_zh": "推理是在符号空间中寻找路径。从问题到正确答案有很多条路径，模型用每个样本遍历每条路径。一条路径并不能保证收敛到正确的答案——只有在路径分布的总体上，我们才能获得很高的成功概率。强化学习训练直接提高了成功概率。 “思考得更久”所带来的收益来自于训练期间而不是推理期间的搜索。",
            "summary_en": "Reasoning is pathfinding in token space. There are many paths from the problem to a correct answer, and the model traverses each of them with each sample. A path is not guaranteed to converge to the correct answer - it's only in aggregate, over the distribution of paths, do we get a high probability of success. RL training directly raises the success probability. The gains credited to 'thinking longer' come from the search paid for during training rather than at inference."
          },
          {
            "title_zh": "两种测试时间缩放",
            "title_en": "Two Kinds of Test-Time Scaling",
            "read_time": "28 MIN READ",
            "url": "https://www.forethought.org/research/two-kinds-of-test-time-scaling?utm_source=tldrai",
            "domain": "forethought.org",
            "highlight_kw": "Two Kinds",
            "summary_zh": "测试时缩放交易计算测试时的性能。测试时间扩展有两种类型：一种允许研究人员用更多的计算来换取每项任务的更高性能，但仅限于训练期间使用的每任务计算的最大数量；另一个让研究人员用更多的计算来换取每项任务的更高性能，并让他们达到训练期间从未出现过的计算量和性能。允许后一种变化的缩放方法将比简单考虑的测试时间缩放产生更大的影响。本文描述了这可能如何影响世界。",
            "summary_en": "Test-time scaling trades compute for performance at test time. There are two types of test-time scaling: one allows researchers to trade more compute for more performance per task, but only up to the maximum quantity of per-task compute used during training; and the other lets researchers trade more compute for more performance per task, and lets them do so up to quantities of compute and performance that never occurred during training. Scaling methods that permit the latter change will have a larger impact than test-time scaling considered simply. This essay describes how this may impact the world."
          },
          {
            "title_zh": "NVIDIA 推出硬件感知 LLM 压缩",
            "title_en": "NVIDIA Introduces Hardware-Aware LLM Compression",
            "read_time": "24 MIN READ",
            "url": "https://arxiv.org/abs/2611.08290?utm_source=tldrai",
            "domain": "arxiv.org",
            "highlight_kw": "NVIDIA Introduces",
            "summary_zh": "NVIDIA 的 AutoCompress 框架针对特定于硬件的延迟、吞吐量和内存限制（而不是单独的参数计数）优化 LLM 修剪。它将 Nemotron 3.5 Super 从 120B 参数压缩到 74B，同时保留其性能。",
            "summary_en": "NVIDIA's AutoCompress framework optimizes LLM pruning for hardware-specific latency, throughput, and memory constraints rather than parameter counts alone. It compressed Nemotron 3.5 Super from 120B to 74B parameters while retaining its performance."
          }
        ]
      },
      {
        "sectionKey": "Miscellaneous",
        "items": [
          {
            "title_zh": "Apple 在 Logic Pro 中推出 50 美元的 AI 使用包",
            "title_en": "Apple Introduces $50 AI Usage Packs in Logic Pro",
            "read_time": "2 MIN READ",
            "url": "https://www.theverge.com/tech/1030084/apple-intelligence-usage-packs-ai-features-creator-studio-logic-pro?utm_source=tldrai",
            "domain": "theverge.com",
            "highlight_kw": "Apple Introduces",
            "summary_zh": "Apple 现在以 49.99 美元的价格出售 Logic Pro 中的智能使用包，以在用户达到极限后扩展对基于云的 AI 功能的访问。未使用的容量会按月滚动，但会在 12 个月后过期，并且无法通过“家人共享”共享购买的内容。",
            "summary_en": "Apple now sells $49.99 Intelligence Usage Packs in Logic Pro to extend access to cloud-based AI features after users reach their limits. Unused capacity rolls over monthly but expires after 12 months, and purchases cannot be shared through Family Sharing."
          },
          {
            "title_zh": "Anthropic 购买 34 亿美元的燃气发电机",
            "title_en": "Anthropic Buys $3.4 Billion in Gas Generators",
            "read_time": "2 MIN READ",
            "url": "https://techcrunch.com/2026/11/09/anthropic-joins-ais-natural-gas-frenzy-buys-3-4b-worth-of-turbines/?utm_source=tldrai",
            "domain": "techcrunch.com",
            "highlight_kw": "Anthropic Buys",
            "summary_zh": "据报道，Anthropic 以 34 亿美元的价格获得了 1.7 吉瓦卡特彼勒燃气发电机，接管了供应商 OnePWR 的设备订单。由于电力短缺和冗长的电网连接队列限制了数据中心的扩展，此次收购使人工智能实验室更深入地了解物理基础设施。",
            "summary_en": "Anthropic reportedly secured 1.7 gigawatts of Caterpillar gas generators for $3.4 billion, taking over equipment orders from supplier OnePWR. The purchase moves the AI lab deeper into physical infrastructure as power shortages and lengthy grid connection queues constrain data center expansion."
          }
        ]
      },
      {
        "sectionKey": "Quick Links",
        "items": [
          {
            "title_zh": "OpenAI 的控制室可以停止研究模型输出",
            "title_en": "OpenAI's Control Room Can Halt Research Model Output",
            "read_time": "6 MIN READ",
            "url": "https://openai.com/index/control-room/?utm_source=tldrai",
            "domain": "openai.com",
            "highlight_kw": "OpenAI",
            "summary_zh": "OpenAI 的控制室集中授权研究推理请求，并可以在干预后 35 秒内停止工作负载的模型输出。",
            "summary_en": "OpenAI's Control Room centrally authorizes research inference requests and can stop a workload's model output within 35 seconds of intervention."
          },
          {
            "title_zh": "2026年10月安全事件更新",
            "title_en": "Update on October 2026 security incident",
            "read_time": "4 MIN READ",
            "url": "https://fireworks.ai/security/bulletins/october-2026-security-incident-update?utm_source=tldrai",
            "domain": "fireworks.ai",
            "highlight_kw": "Update",
            "summary_zh": "10 月 6 日发生的涉及未经授权使用内部 Fireworks 凭据的安全事件可追溯到一个出于经济动机的网络犯罪威胁组织，该组织向非法路由网关出售对大型语言模型的未经授权的访问。",
            "summary_en": "The security incident involving unauthorized use of internal Fireworks credentials on October 6 has been traced to a financially motivated cybercriminal threat actor group that sells unauthorized access to large language models to illicit routing gateways."
          },
          {
            "title_zh": "GR00T 2",
            "title_en": "GR00T 2",
            "read_time": "28 MIN READ",
            "url": "https://research.nvidia.com/labs/gear/gr00t-2/?utm_source=tldrai",
            "domain": "research.nvidia.com",
            "highlight_kw": "GR00T",
            "summary_zh": "GR00T 2 是新一代的基础世界动作模型，可以共同预测未来的视频和机器人动作。",
            "summary_en": "GR00T 2 is a new generation of foundation world-action models that can predict future video and robot actions together."
          },
          {
            "title_zh": "Opus 5.5 被削弱了吗？",
            "title_en": "Is Opus 5.5 nerfed?",
            "read_time": "2 MIN READ",
            "url": "https://threadreaderapp.com/thread/2119192075505893695.html?utm_source=tldrai",
            "domain": "threadreaderapp.com",
            "highlight_kw": "Is Opus",
            "summary_zh": "测试表明 Opus 5.5 的推理方式可能已经改变。",
            "summary_en": "Testing shows that the way Opus 5.5 does reasoning may have changed."
          },
          {
            "title_zh": "AWS Marketplace 上的 ChatGPT Enterprise",
            "title_en": "ChatGPT Enterprise on AWS Marketplace",
            "read_time": "1 MIN READ",
            "url": "https://openai.com/index/chatgpt-enterprise-aws-marketplace/?utm_source=tldrai",
            "domain": "openai.com",
            "highlight_kw": "ChatGPT Enterprise",
            "summary_zh": "OpenAI 通过 AWS Marketplace 提供 ChatGPT Enterprise，允许组织通过现有的 AWS 计费关系购买和管理订阅，并将符合条件的支出用于 AWS 承诺。",
            "summary_en": "OpenAI made ChatGPT Enterprise available through AWS Marketplace, allowing organizations to purchase and manage subscriptions through existing AWS billing relationships and apply eligible spending toward AWS commitments."
          }
        ]
      }
    ]
  },
  '2026-11-09': {
    "date": "2026-11-09",
    "weekday": "MON · 周一",
    "issueNo": "VOL. 2026.11.09",
    "headline_zh": "AI 研发加速 📈，OpenAI 价格为 1.25T 💰，GitHub 的多人游戏工具 🤖",
    "headline_en": "AI R&D accelerates 📈, OpenAI at $1.25T 💰, GitHub’s multiplayer harness 🤖",
    "sections": [
      {
        "sectionKey": "Headlines & Launches",
        "items": [
          {
            "title_zh": "据报道 OpenAI 融资 110 亿美元，估值 1.25 万亿美元",
            "title_en": "OpenAI Reportedly Raises $11 Billion at $1.25 Trillion Valuation",
            "read_time": "3 MIN READ",
            "url": "https://techcrunch.com/2026/11/06/openai-reportedly-raises-an-additional-11-billion-at-a-1-25-trillion-valuation/?utm_source=tldrai",
            "domain": "techcrunch.com",
            "highlight_kw": "OpenAI Reportedly",
            "summary_zh": "据报道，OpenAI 在新一轮融资中获得了 110 亿美元的融资，估值为 1.25 万亿美元，该轮融资在结束前可能达到 200 亿美元。由于投资者对人工智能估值的不确定性日益增加，该金额未达到此前公布的 300 亿美元融资目标。",
            "summary_en": "OpenAI reportedly secured $11 billion in a new funding round at a $1.25 trillion valuation, with the round potentially reaching $20 billion before closing. The amount fell short of its previously reported $30 billion fundraising target, amid growing investor uncertainty around AI valuations."
          },
          {
            "title_zh": "人工智能目前正在极大地加速人工智能研究",
            "title_en": "AI is dramatically accelerating AI research right now",
            "read_time": "17 MIN READ",
            "url": "https://www.planned-obsolescence.org/p/ai-is-dramatically-accelerating-ai?utm_source=tldrai",
            "domain": "planned-obsolescence.org",
            "highlight_kw": "AI",
            "summary_zh": "Anthropic 声称，它可能很快就会达到“由于人工智能而大幅加速进步”的门槛。一些研究人员认为该公司已经跨过了这个门槛。这可能是人类面临的最大的人工智能风险。该行业尚未准备好安全地处理这一问题。",
            "summary_en": "Anthropic claims it may imminently meet its own threshold of 'dramatically accelerated progress due to AI'. Some researchers believe the company has already crossed that threshold. This may be the biggest AI risk humanity has faced. The industry is not prepared to handle this safely."
          }
        ]
      },
      {
        "sectionKey": "Deep Dives & Analysis",
        "items": [
          {
            "title_zh": "Anthropic 如何构建智能体记忆",
            "title_en": "How Anthropic Builds Agent Memory",
            "read_time": "14 MIN READ",
            "url": "https://www.anthropic.com/research/components-of-agent-memory?utm_source=tldrai",
            "domain": "anthropic.com",
            "highlight_kw": "How Anthropic",
            "summary_zh": "Anthropic 探索了人工智能代理如何通过捕捉交互过程中的经验并在空闲期间通过一个称为“做梦”的过程重新组织它们来建立有效的长期记忆。这篇文章探讨了不同的记忆成分如何有助于组织和保留有用的信息。",
            "summary_en": "Anthropic explored how AI agents can build effective long-term memory by capturing experiences during interactions and reorganizing them during idle periods through a process called “dreaming.” The post examines how different memory components contribute to organizing and retaining useful information."
          },
          {
            "title_zh": "在 Meta 担任 RSI 研究工程师一年",
            "title_en": "A year as a Research Engineer working on RSI at Meta",
            "read_time": "8 MIN READ",
            "url": "https://x.com/tomasmann1878/status/2119346730458038678?s=12&utm_source=tldrai",
            "domain": "x.com",
            "highlight_kw": "Research Engineer",
            "summary_zh": "这篇文章详细介绍了一位在 Meta 教学代理中从事 RSI 工作的研究工程师通过代币和计算解决世界上最困难的问题的经验。他们的作用是教人工智能代理如何训练下一代模型和自我进化。这篇文章详细介绍了如何进入人工智能研究、研究工程中哪些技能很重要等等。",
            "summary_en": "This post details the experience of a research engineer working on RSI at Meta teaching agents to solve the world's hardest problems with tokens and compute. Their role is to teach AI agents how to train the next generation of models and self-evolve. The post details how to get into AI research, what skills matter in research engineering, and more."
          },
          {
            "title_zh": "OpenAI 内部 AI 研发时间范围到底是怎么回事",
            "title_en": "What the heck is going on with OpenAI internal AI R&D time horizons",
            "read_time": "7 MIN READ",
            "url": "https://threadreaderapp.com/thread/2119541238856663473.html?utm_source=tldrai",
            "domain": "threadreaderapp.com",
            "highlight_kw": "What",
            "summary_zh": "OpenAI 关于其自身研究自动化的报告显示，模型很难完成其研发工作。递归自我改进被认为是未来几年最重要的人工智能发展之一。智能体越来越多地为研究人员解决更复杂的任务，但可靠性仍然很低。这篇文章探讨了一些可能的原因。",
            "summary_en": "OpenAI's report on its own research automation shows that models struggle to do its R&D work. Recursive self-improvement is supposed to be one of the most consequential AI developments in the next few years. Agents are increasingly solving more complex tasks for researchers, but reliability is still low. This post looks at some possible explanations for why."
          }
        ]
      },
      {
        "sectionKey": "Engineering & Research",
        "items": [
          {
            "title_zh": "Aaronson-Ambainis 猜想的证明",
            "title_en": "A proof of the Aaronson-Ambainis conjecture",
            "read_time": "9 MIN READ",
            "url": "https://psi.inc/research/aaronson-ambainis/?utm_source=tldrai",
            "domain": "psi.inc",
            "highlight_kw": "Aaronson-Ambainis",
            "summary_zh": "Aaronson-Ambainis 猜想是量子复杂性理论中的一个关键开放问题，已被 PSI 使用人择模型开发的研究系统证明。这一证明表明，与经典计算机相比，量子计算机在随机输入上的速度并没有呈指数级增长，从而解决了有关量子加速的一个重要问题。",
            "summary_en": "The Aaronson-Ambainis conjecture, a key open problem in quantum complexity theory, has been proven by a research system developed at PSI using an Anthropic model. This proof shows quantum computers are not exponentially faster on random inputs compared to classical ones, resolving a significant question about quantum speedups."
          },
          {
            "title_zh": "介绍新的自动和自动代码路由器",
            "title_en": "Introducing the New Auto and Auto Code Routers",
            "read_time": "11 MIN READ",
            "url": "https://openrouter.ai/blog/announcements/auto-and-auto-code-routers/?utm_source=tldrai",
            "domain": "openrouter.ai",
            "highlight_kw": "Introducing",
            "summary_zh": "OpenRouter 推出了下一代自动路由器，其性能比旧路由器高出 4 倍。此次发布的产品包括 Auto Code，这是一款专门用于编码工作的新型路由器。新的自动路由器和自动代码通过权衡每个请求的 11 个因素并将其与实时定价、提供商运行状况和缓存状态相结合来选择模型。用户可以应用任何治理策略，自动路由器从可用模型中做出有效选择。",
            "summary_en": "OpenRouter has launched the next generation of Auto Router, which outperforms the old router by up to 4x. The launch includes Auto Code, a new router specialized for coding work. The new Auto Router and Auto Code choose models by weighing eleven factors about each request and combining them with live pricing, provider health, and cache status. Users can apply any governance policies, and Auto Router makes efficient choices from the models available."
          },
          {
            "title_zh": "高手",
            "title_en": "Ace",
            "read_time": "WEBSITE",
            "url": "https://ace.githubnext.com/?utm_source=tldrai",
            "domain": "ace.githubnext.com",
            "highlight_kw": "Ace",
            "summary_zh": "Ace 是一种在本地共同构建软件的工具。它允许开发人员在自己的机器上与代理及其团队进行协作。代理以运行主机的用户的权限运行，并且可以执行 shell 命令并更改项目之外的文件。团队可以一起工作，而无需将任何内容暴露在公共互联网上。",
            "summary_en": "Ace is a tool for building software together, locally. It allows developers to collaborate with agents and their teams, all from their own machine. Agents run with the privileges of the user running the host and can execute shell commands and change files beyond the project. Teams can work together without exposing anything to the public internet."
          }
        ]
      },
      {
        "sectionKey": "Miscellaneous",
        "items": [
          {
            "title_zh": "人工智能前沿的终结",
            "title_en": "The End of AI Frontiers",
            "read_time": "4 MIN READ",
            "url": "https://hunch.net/?p=13764006&amp;utm_source=tldrai",
            "domain": "hunch.net",
            "highlight_kw": "The End",
            "summary_zh": "AI Frontiers 是微软研究院的一个子组织，积极尝试组织连贯的研究工作。它成功地开创了先河，大部分工作都集中在如何让代理发挥作用。 AI Frontiers 于 9 月初重组为 Microsoft AI。",
            "summary_en": "AI Frontiers was a sub-organization within Microsoft Research that actively tried to organize coherent research efforts. It succeeded in pioneering things, with much of the work focused on how to make agents work. AI Frontiers was reorganized into Microsoft AI in early September."
          },
          {
            "title_zh": "积极的人工智能未来是什么样的？",
            "title_en": "What Does a Positive AI Future Look Like?",
            "read_time": "3 MIN READ",
            "url": "https://x.com/patrickc/status/2119495828683530519?utm_source=tldrai",
            "domain": "x.com",
            "highlight_kw": "What Does",
            "summary_zh": "帕特里克·科里森 (Patrick Collison) 质疑工作、资源分配和人类控制将如何在积极的人工智能未来中发挥作用。他还认为，赋予大量人工智能道德价值可能会压倒功利主义下的人类利益，从而引发有关人工智能社会愿景和公众支持的悬而未决的问题。",
            "summary_en": "Patrick Collison questions how work, resource allocation, and human control would function in a positive AI future. He also argues that granting moral worth to vastly numerous AIs could overwhelm human interests under utilitarianism, raising unresolved questions about AI's societal vision and public support."
          }
        ]
      },
      {
        "sectionKey": "Quick Links",
        "items": [
          {
            "title_zh": "法学硕士可以在培训时重新设计自己吗？",
            "title_en": "Can LLMs redesign themselves as they train?",
            "read_time": "18 MIN READ",
            "url": "https://www.doubleai.com/research/can-llms-redesign-themselves-as-they-train?utm_source=tldrai",
            "domain": "doubleai.com",
            "highlight_kw": "Can LLMs",
            "summary_zh": "法学硕士可以将编码代理集成到训练循环中，以重新设计其架构，以解决组合性和泛化性等限制。",
            "summary_en": "LLMs can integrate coding agents into the training loop to redesign their architectures to address limitations like compositionality and generalization."
          },
          {
            "title_zh": "Warp Sciences 为人工智能实验室筹集了 2.15 亿美元资金",
            "title_en": "Warp Sciences raises $215M for AI-powered labs",
            "read_time": "2 MIN READ",
            "url": "https://www.linkedin.com/feed/update/urn:li:activity:7519100037973401600/?utm_source=tldrai",
            "domain": "linkedin.com",
            "highlight_kw": "Warp Sciences",
            "summary_zh": "Warp Sciences 筹集了由 Lightspeed 领投的 2.15 亿美元 A 轮融资，以利用人工智能和机器人加速药物发现。",
            "summary_en": "Warp Sciences raised a $215M Series A led by Lightspeed to accelerate drug discovery with AI and robotics."
          },
          {
            "title_zh": "Project EVE：克劳德玩 MMORPG",
            "title_en": "Project EVE: Claude plays MMORPGs",
            "read_time": "20 MIN READ",
            "url": "https://www.anthropic.com/research/project-eve-claude-plays-mmorpgs?utm_source=tldrai",
            "domain": "anthropic.com",
            "highlight_kw": "Project EVE",
            "summary_zh": "Anthropic 探索了 MMORPG 中的人工智能参与，使用 Claude 来测试 EVE Online 和 EVE Frontier 中的复杂决策。",
            "summary_en": "Anthropic explored AI participation in MMORPGs, using Claude to test complex decision-making in EVE Online and EVE Frontier."
          },
          {
            "title_zh": "围绕人类和人工智能建立的共生公司",
            "title_en": "Symbiotic Firms Built Around Humans and AI",
            "read_time": "4 MIN READ",
            "url": "https://x.com/johnjnay/status/2118377267495649448?utm_source=tldrai",
            "domain": "x.com",
            "highlight_kw": "Symbiotic Firms",
            "summary_zh": "企业从一开始就应该围绕人类专家和人工智能代理开展业务。",
            "summary_en": "Firms should build operations around human experts and AI agents from inception."
          },
          {
            "title_zh": "Meta 在 Muse 中引入自定义空间",
            "title_en": "Meta Introduces Custom Spaces in Muse",
            "read_time": "3 MIN READ",
            "url": "https://about.fb.com/news/2026/11/introducing-spaces-customize-muse-app/?utm_source=tldrai",
            "domain": "about.fb.com",
            "highlight_kw": "Meta Introduces",
            "summary_zh": "Meta 在其 Muse 应用程序中引入了 Spaces，允许用户通过描述他们想要的内容来创建个性化的交互体验，例如礼物追踪器、游戏或项目规划器。",
            "summary_en": "Meta introduced Spaces in its Muse app, allowing users to create personalized interactive experiences by describing what they want, such as gift trackers, games, or project planners."
          },
          {
            "title_zh": "衡量人工智能代理如何处理日常湿实验室科学",
            "title_en": "Measuring how AI agents handle everyday wet-lab science",
            "read_time": "13 MIN READ",
            "url": "https://openai.com/index/measuring-how-ai-agents-handle-wet-lab-science/?utm_source=tldrai",
            "domain": "openai.com",
            "highlight_kw": "Measuring",
            "summary_zh": "OpenAI 推出了 BioBasicsBench，这是一个评估 AI 在解释 100 个常规湿实验室科学任务的原始实验数据方面的性能的基准。",
            "summary_en": "OpenAI introduced BioBasicsBench, a benchmark to evaluate AI performance in interpreting raw experimental data from 100 routine wet-lab science tasks."
          }
        ]
      }
    ]
  },
  '2026-11-06': {
    "date": "2026-11-06",
    "weekday": "FRI · 周五",
    "issueNo": "VOL. 2026.11.06",
    "headline_zh": "Anthropic 研发加速📈、GPT-6 Cyber​​ 🔐、Inkling 2 Small 🧠",
    "headline_en": "Anthropic R&D accelerates 📈, GPT-6 Cyber 🔐, Inkling 2 Small 🧠",
    "sections": [
      {
        "sectionKey": "Headlines & Launches",
        "items": [
          {
            "title_zh": "GPT-6 网络",
            "title_en": "GPT-6 Cyber",
            "read_time": "13 MIN READ",
            "url": "https://openai.com/index/introducing-gpt-6-cyber/?utm_source=tldrai",
            "domain": "openai.com",
            "highlight_kw": "GPT-6 Cyber",
            "summary_zh": "OpenAI 推出了 GPT-6 Cyber​​，这是一种网络安全模型，旨在识别和验证可利用的漏洞，同时保持在研究人员定义的边界内。",
            "summary_en": "OpenAI introduced GPT-6 Cyber, a cybersecurity model designed to identify and validate exploitable vulnerabilities while staying within researcher-defined boundaries."
          },
          {
            "title_zh": "Inkling 2 小号简介",
            "title_en": "Introducing Inkling 2 Small",
            "read_time": "37 MIN READ",
            "url": "https://thinkingmachines.ai/news/inkling-2-small/?utm_source=tldrai",
            "domain": "thinkingmachines.ai",
            "highlight_kw": "Introducing Inkling",
            "summary_zh": "Inkling 2 Small 是一个混合专家模型，共有 594B 个参数，17B 个活动参数，支持图像输入和可变工作量。该模型的视觉和代理功能使其能够整合视觉反馈，以迭代方式构建和完善具有交互元素的网站、游戏和 3D 设计。最初将通过 Tinker 提供封闭权重。下周完成外部安全测试和红队后，完整权重将在 Apache 2.0 许可证下提供。",
            "summary_en": "Inkling 2 Small is a Mixture-of-Experts model with 594B total parameters, 17B active, that supports image inputs and variable effort. The model's vision and agentic capabilities enable it to incorporate visual feedback to iteratively build and refine websites, games, and 3D designs with interactive elements. It will be initially available through Tinker with closed weights. Full weights will be available under an Apache 2.0 license next week after the completion of external safety testing and red-teaming."
          },
          {
            "title_zh": "双子座 Omni 1.2 闪存",
            "title_en": "Gemini Omni 1.2 Flash",
            "read_time": "1 MIN READ",
            "url": "https://blog.google/innovation-and-ai/technology/developers-tools/introducing-gemini-omni-1-2-flash/?utm_source=tldrai",
            "domain": "blog.google",
            "highlight_kw": "Gemini Omni",
            "summary_zh": "Google 推出 Gemini Omni 1.2 Flash，提高了 AI 模型的速度、成本效益并延长了剪辑长度。此更新旨在改进人工智能应用程序的开发人员工具和效率。",
            "summary_en": "Google introduces Gemini Omni 1.2 Flash, enhancing speed, cost-efficiency, and extended clip lengths for AI models. This update aims to improve developer tools and effectiveness in AI applications."
          }
        ]
      },
      {
        "sectionKey": "Deep Dives & Analysis",
        "items": [
          {
            "title_zh": "2026 年 10 月 Anthropic 人工智能研发加速独立评估",
            "title_en": "Independent Assessment of AI R&D Acceleration at Anthropic in October 2026",
            "read_time": "63 MIN READ",
            "url": "https://metr.org/blog/2026-11-05-anthropic-ai-rd-acceleration-assessment/?utm_source=tldrai",
            "domain": "metr.org",
            "highlight_kw": "Independent Assessment",
            "summary_zh": "Anthropic 的 AI 研发能力显着加速，在明确定义的任务上的模型性能提高速度大约是 2024-2025 年的两倍。这种加速主要是由于人工智能在研发中的作用日益增强，尽管 2025 年底有多种因素促成。",
            "summary_en": "Anthropic's AI R&D capabilities accelerated significantly, improving model performance on well-defined tasks at roughly twice the rate compared to 2024-2025. This acceleration primarily results from AI's increasing role in R&D, though multiple factors contributed in late 2025."
          },
          {
            "title_zh": "Cloudflare 的 AI 代理信任框架",
            "title_en": "Cloudflare's Trust Framework for AI Agents",
            "read_time": "4 MIN READ",
            "url": "https://blog.cloudflare.com/trusted-agent-delegation?utm_source=tldrai",
            "domain": "blog.cloudflare.com",
            "highlight_kw": "Cloudflare",
            "summary_zh": "Cloudflare 概述了网站面临的挑战，因为人工智能代理越来越多地代表用户行事，这使得验证身份、评估可信度和分配责任变得更加困难。",
            "summary_en": "Cloudflare has outlined the challenges websites face as AI agents increasingly act on behalf of users, making it harder to verify identities, assess trustworthiness, and assign accountability."
          },
          {
            "title_zh": "人工智能必须撒谎才能获胜的基准",
            "title_en": "The benchmark where AIs have to lie to win",
            "read_time": "23 MIN READ",
            "url": "https://www.dwarkesh.com/p/clocktower?utm_source=tldrai",
            "domain": "dwarkesh.com",
            "highlight_kw": "The",
            "summary_zh": "钟楼上的血是一款社交欺骗游戏。观看人工智能玩游戏可以揭示人工智能在一系列人工智能功能方面的进展情况，而其他基准测试无法清晰地展示这些功能。游戏需要AI凭借创造力、临场虚张声势和集体推理来执行计划。这篇文章探讨了当人工智能模型在游戏中相互对抗时会发生什么。",
            "summary_en": "Blood on the Clocktower is a social deception game. Watching AI play the game unveils a lot about how AI is progressing on a set of AI capabilities that no other benchmark gives clear visibility into. The game requires AI to execute schemes with creativity, on-the-spot bluffing, and collective reasoning. This post looks at what happens when you pit AI models against each other in the game."
          }
        ]
      },
      {
        "sectionKey": "Engineering & Research",
        "items": [
          {
            "title_zh": "NVIDIA 推出 VFlash",
            "title_en": "NVIDIA Introduced VFlash",
            "read_time": "5 MIN READ",
            "url": "https://research.nvidia.com/labs/lpr/vflash/?utm_source=tldrai",
            "domain": "research.nvidia.com",
            "highlight_kw": "NVIDIA Introduced",
            "summary_zh": "NVIDIA VFlash 是一种视觉模型，可以并行生成机器人轨迹和 3D 运动等几何预测，而不是逐个令牌。",
            "summary_en": "NVIDIA VFlash is a vision model that generates geometric predictions like robot trajectories and 3D motion in parallel rather than token by token."
          },
          {
            "title_zh": "用于交互式世界模拟的全新 NVIDIA Cosmos 3 开放模型",
            "title_en": "New NVIDIA Cosmos 3 Open Models for Interactive World Simulation",
            "read_time": "7 MIN READ",
            "url": "https://huggingface.co/blog/nvidia/cosmos-interactive-world-simulation?utm_source=tldrai",
            "domain": "huggingface.co",
            "highlight_kw": "New NVIDIA",
            "summary_zh": "NVIDIA 的 Cosmos 3 平台现在提供四种用于交互式世界模拟和驾驶场景的开放权重模型，每个模型都有 160 亿个可训练参数。这些模型能够通过模拟器控制生成多传感器数据、同步观察和逼真视频，支持机器人和自动驾驶的高级研究。",
            "summary_en": "NVIDIA's Cosmos 3 platform now offers four open-weight models for interactive world simulation and driving scenes, each with 16 billion trainable parameters. These models enable multi-sensor data generation, synchronized observations, and photorealistic video from simulator controls, supporting advanced research in robotics and autonomous driving."
          }
        ]
      },
      {
        "sectionKey": "Miscellaneous",
        "items": [
          {
            "title_zh": "主要计算市场如何运作",
            "title_en": "How Primary Compute Markets Work",
            "read_time": "7 MIN READ",
            "url": "https://x.com/OrnnExchange/status/2118372699093295482?utm_source=tldrai",
            "domain": "x.com",
            "highlight_kw": "How Primary",
            "summary_zh": "GPU 提供商通过预订、按需租赁和可中断现货合同来销售容量。预订可通过可预测的收入帮助确保融资，按需提供更高利率的灵活性，而现货则可将闲置产能货币化。 Ornn 的计算价格指数跟踪执行的按需交易，不包括预订和现货租赁。",
            "summary_en": "GPU providers sell capacity through reservations, on-demand rentals, and interruptible spot contracts. Reservations help secure financing through predictable revenue, on-demand offers flexibility at higher rates, and spot monetizes idle capacity. Ornn's compute price indices track executed on-demand transactions, excluding reservations and spot rentals."
          },
          {
            "title_zh": "克劳德的个人理财",
            "title_en": "Personal Finance in Claude",
            "read_time": "3 MIN READ",
            "url": "https://claude.com/resources/articles/introducing-personal-finance-in-claude?utm_source=tldrai",
            "domain": "claude.com",
            "highlight_kw": "Personal Finance",
            "summary_zh": "Claude 中的 Anthropic Personal Finance 允许用户安全地连接银行和信用卡帐户，以询问有关余额、交易和支出的问题。",
            "summary_en": "Anthropic Personal Finance in Claude allows users to securely connect bank and credit card accounts to ask questions about balances, transactions, and spending."
          }
        ]
      },
      {
        "sectionKey": "Quick Links",
        "items": [
          {
            "title_zh": "教育部终极培训手册",
            "title_en": "The Ultimate MoE Training Handbook",
            "read_time": "1 MIN READ",
            "url": "https://huggingface.co/spaces/huggingface/moe-blogpost?utm_source=tldrai",
            "domain": "huggingface.co",
            "highlight_kw": "The Ultimate",
            "summary_zh": "Hugging Face 发布了《教育部终极培训手册》，这是一本关于训练混合专家模型的综合指南。",
            "summary_en": "Hugging Face released \"The Ultimate MoE Training Handbook,\" a comprehensive guide on training mixture-of-experts models."
          },
          {
            "title_zh": "缪斯之声",
            "title_en": "Muse Voice",
            "read_time": "3 MIN READ",
            "url": "https://about.fb.com/news/2026/11/introducing-muse-ai-voice-expressive-avatars/?utm_source=tldrai",
            "domain": "about.fb.com",
            "highlight_kw": "Muse Voice",
            "summary_zh": "Meta 宣布为其 Muse 应用程序提供语音对话和富有表现力的头像，让用户可以通过语音交互进行集思广益、计划旅行和完成任务。",
            "summary_en": "Meta announced voice conversations and expressive avatars for its Muse app, allowing users to brainstorm, plan trips, and complete tasks through spoken interactions."
          },
          {
            "title_zh": "您现在可以在 Cursor 中构建实时应用程序并通过链接共享它们",
            "title_en": "You can now build live apps in Cursor and share them with a link",
            "read_time": "1 MIN READ",
            "url": "https://x.com/cursor_ai/status/2118458629091426304?utm_source=tldrai",
            "domain": "x.com",
            "highlight_kw": "You",
            "summary_zh": "用户只需描述他们想要的工具，Cursor 将构建它、设置数据库、运行确定性和代理安全检查并进行部署。",
            "summary_en": "Users just have to describe the tool they want, and Cursor will build it, set up a database, run deterministic and agentic security checks, and deploy."
          },
          {
            "title_zh": "德文评论2.0",
            "title_en": "Devin Review 2.0",
            "read_time": "5 MIN READ",
            "url": "https://devin.ai/blog/devin-review-2?utm_source=tldrai",
            "domain": "devin.ai",
            "highlight_kw": "Devin Review",
            "summary_zh": "自 8 月份以来，每个 PR 的 Devin 审核成本下降了 82%。",
            "summary_en": "The cost of a Devin Review per PR has dropped by 82% since August."
          }
        ]
      }
    ]
  },
  '2026-11-05': {
    date: '2026-11-05',
    weekday: 'THU · 周四',
    issueNo: 'VOL. 2026.11.05',
    headline_zh: 'GPT-Image-2.6 原生生成 GIF · Meta 收购 AI 编程初创 Conductor · Cognition 发布 SWE-2 Flash',
    headline_en: 'GPT-Image-2.6 🖼️, Meta buys Conductor 💻, Cognition SWE-2 Flash ⚡',
    highlights: [
      { code: '#01.1', label_zh: 'GPT-Image-2.6 原生生成 GIF', label_en: 'GPT-Image-2.6 🖼️' },
      { code: '#04.2', label_zh: 'Meta 收购 AI 编程初创 Conductor', label_en: 'Meta buys Conductor 💻' },
      { code: '#03.1', label_zh: 'Cognition 发布 SWE-2 Flash', label_en: 'Cognition SWE-2 Flash ⚡' }
    ],
    sections: [
      {
        sectionKey: 'Headlines & Launches',
        items: [
          {
            title_zh: 'OpenAI 全球推出 Images 2.6：提速 50% 并支持原生 GIF 动图生成与逐帧编辑',
            title_en: 'OpenAI launches Images 2.6 with GIFs and image reference',
            read_time: '1 MIN READ',
            url: 'https://www.testingcatalog.com/openai-launches-images-2-6-with-gifs-and-image-reference/?utm_source=tldrai',
            domain: 'testingcatalog.com',
            highlight_kw: 'GPT-Image-2.6',
            summary_zh: 'OpenAI 正在 ChatGPT 与 Codex 中向全球用户推送 Images 2.6 模型。新模型图像生成速度较上一代提升 50%，并新增参考图控制与原生 GIF 动图生成能力——用户可直接调节动图播放速率、独立编辑单帧画面并一键分享。同时，GPT-Image-2.6 Flare 与 Sunburst 现已通过 API 正式开放。',
            summary_en: 'OpenAI is rolling out Images 2.6 globally in ChatGPT and Codex. The new model generates images 50% faster than the previous iteration, and it can also create GIFs. Users can adjust the speed of the GIF, edit individual frames, and share it. GPT-Image-2.6 Flare and Sunburst are now available through the API.'
          },
          {
            title_zh: 'Ricursive 发布 Ripple-65B Preview：以 1/10 训练成本登顶 TerminalBench 2.1 开源榜首',
            title_en: 'Ripple-65B Preview',
            read_time: '4 MIN READ',
            url: 'https://www.ricursive.com/ripple?utm_source=tldrai',
            domain: 'ricursive.com',
            highlight_kw: 'Ripple-65B',
            summary_zh: 'Ripple-65B Preview 是一款前沿开源权重模型，在 TerminalBench 2.1 上刷新了开源 SOTA 纪录，一举超越多个参数量高出数倍至十余倍的美国开源模型（包括 Reflection Beam 501B、Meta Muse Spark Open 816B、Thinking Machines Inkling 975B 及 Nvidia Nemotron 3 Ultra 550B）。其训练成本仅 3,200 万美元，约为前任开源智能体编程霸主预估成本的十分之一，现已上线 Hugging Face、Together AI、GMI Cloud 与 OpenRouter。',
            summary_en: 'Ripple-65B Preview is a frontier open-weight model that achieves state-of-the-art performance on TerminalBench 2.1. It surpasses significantly larger open-weight models from the US, including Reflection Beam 501B, Meta Muse Spark Open 816B, Thinking Machines Inkling 975B, and Nvidia Nemotron 3 Ultra 550B. The model was trained for only $32 million, one-tenth the estimated cost of the previous open-weight SOTA on agentic coding.'
          },
          {
            title_zh: 'Pangram 发布 Image 1.0：支持像素级热力图定位的 AI 图像与视频鉴伪模型',
            title_en: 'Introducing Pangram Image 1.0',
            read_time: '5 MIN READ',
            url: 'https://www.pangram.com/blog/introducing-pangram-image-1-0?utm_source=tldrai',
            domain: 'pangram.com',
            highlight_kw: 'Pangram Image 1.0',
            summary_zh: 'Pangram Image 1.0 是一款专为检测 AI 生成图像与视频打造的鉴伪模型，能够输出精准的热力图（Heatmap）以标定画面中哪些局部区域由 AI 合成或篡改，且对二次裁剪编辑、高倍压缩与低分辨率具有极强鲁棒性，目前已同步提供 Chrome 浏览器插件及图像/视频检测 API。',
            summary_en: 'Pangram Image 1.0 is an AI image and AI video detection model that can produce a heatmap localizing exactly where AI appears in images. It is robust to edits, compression, and low resolutions. There is a Chrome Extension available that can detect AI, as well as API support for images and video.'
          }
        ]
      },
      {
        sectionKey: 'Deep Dives & Analysis',
        items: [
          {
            title_zh: 'OpenAI 安全团队揭秘：如何用自治流水线一次性挖掘并修补 948 个 Linux 提权漏洞',
            title_en: 'How OpenAI Patched 948 Linux Vulnerabilities',
            read_time: '12 MIN READ',
            url: 'https://openai.com/index/a-thousand-fewer-paths-to-root/?utm_source=tldrai',
            domain: 'openai.com',
            highlight_kw: '948个 Linux 漏洞修补',
            summary_zh: 'OpenAI 构建了一套全自动化的安全漏洞发现、利用验证与补丁生成流水线。在单次集中运行测试中，其网络安全专用模型成功验证了 948 个 Linux 本地提权（Local Privilege Escalation）漏洞，并自动生成了通过测试的修复补丁。',
            summary_en: 'OpenAI developed an autonomous pipeline for discovering, exploiting, and patching security vulnerabilities. In a single run, its cybersecurity model validated and generated patches for 948 Linux local privilege escalation vulnerabilities.'
          },
          {
            title_zh: 'Axiom Math 完成《Stacks Project》全量 Lean 形式化：史上最大可复用机器验证数学库',
            title_en: 'The Stacks Project, formalized in Lean',
            read_time: '13 MIN READ',
            url: 'https://axiommath.ai/research/the-stacks-project-formalized/?utm_source=tldrai',
            domain: 'axiommath.ai',
            highlight_kw: 'Stacks Project Lean',
            summary_zh: 'Axiom 正式开源了整部《Stacks Project》（现代代数几何核心开源百科全书）的完整 Lean 形式化版本。这是人类迄今构建的规模最大、集成度最高的可复用形式化数学代码库，科研人员与 AI 智能体可直接将其作为单一下游依赖库导入并在此基础上构建全新的形式化数学证明。',
            summary_en: 'Axiom has released a Lean formalization of the entire Stacks Project, an open-source reference that lays the foundation of modern algebraic geometry. The release is the largest integrated, reusable library of formalized mathematics ever built.'
          }
        ]
      },
      {
        sectionKey: 'Engineering & Research',
        items: [
          {
            title_zh: 'Cognition 发布 SWE-2 Flash：引入全新强化学习前“中段训练（Mid-training）”阶段的极速编程模型',
            title_en: 'Cognition Introduces SWE-2 Flash',
            read_time: '2 MIN READ',
            url: 'https://cognition.com/blog/swe-2-flash?utm_source=tldrai',
            domain: 'cognition.com',
            highlight_kw: 'SWE-2 Flash',
            summary_zh: 'Devin 背后的研发团队 Cognition 正式推出 SWE-2 Flash 编程专用模型，创新性地在强化学习（RL）之前引入了专门的中段训练（Mid-training）阶段，在保持高工程推理质量的同时大幅压缩响应延迟。',
            summary_en: 'SWE-2 Flash is a coding model that uses a new mid-training stage before reinforcement learning.'
          },
          {
            title_zh: '腾讯发布混元 Hy4 多模态开源大模型：打通细粒度视觉推理与 CLI/GUI 双栖智能体操控',
            title_en: 'Tencent Launches Hy4, Joining the Ranks of the World\'s Leading Open-Source AI Models',
            read_time: '8 MIN READ',
            url: 'https://www.tencent.com/tencent-launches-hy4-joining-the-ranks-of-the-worlds-leading-open-source-ai-models/?utm_source=tldrai',
            domain: 'tencent.com',
            highlight_kw: 'Tencent Hy4',
            summary_zh: '腾讯正式发布具备深度视觉理解能力的混元 Hy4 大模型，并计划于未来数日内公开模型权重与系统卡。Hy4 擅长细粒度图像处理、复杂图表解析与数学视觉推理，并能同时交互操控命令行界面（CLI）与图形用户界面（GUI）以完成复杂的日常与办公任务。',
            summary_en: 'Hy4 is a large language model with visual understanding capabilities. Tencent plans to release model weights and system cards in the coming days. The model supports fine-grained image processing, complex chart analysis, mathematical visual reasoning, and can interact with both CLIs and GUIs.'
          },
          {
            title_zh: 'Cartesia 提出 H-Nets：摒弃分词器直接从原始字节（Raw Bytes）学习，大幅节省训练算力',
            title_en: 'H-Nets Learn Directly From Raw Bytes',
            read_time: '2 MIN READ',
            url: 'https://x.com/_albertgu/status/2115502111924600855?utm_source=tldrai',
            domain: 'x.com',
            highlight_kw: 'H-Nets Raw Bytes',
            summary_zh: '由 Albert Gu 等人领衔的 Cartesia 团队展示了分层网络 H-Nets，无需预设 Tokenizer 分词即可直接从原始字节流端到端学习，在显著降低训练算力消耗的同时追平主流基准性能。',
            summary_en: 'Cartesia\'s H-Nets learn directly from raw bytes, matching benchmark performance with substantially less training compute.'
          },
          {
            title_zh: 'Google DeepMind 开源 AlphaEvolve：基于 Gemini 的通用进化式算法发现智能体',
            title_en: 'AlphaEvolve (GitHub Repo)',
            read_time: 'GITHUB REPO',
            url: 'https://github.com/google-deepmind/alphaevolve?utm_source=tldrai',
            domain: 'github.com',
            highlight_kw: 'AlphaEvolve',
            summary_zh: 'AlphaEvolve 是基于 Gemini 驱动的算法设计编程智能体，将大模型的创造性解题能力与自动化验证评估器闭环结合，已成功应用于优化 Google 数据中心调度、芯片设计与 AI 训练管线。本仓库包含了 AlphaEvolve 的精简实现及其发现的多项算法突破成果代码与数据集。',
            summary_en: 'AlphaEvolve is a Gemini-powered coding agent for designing advanced algorithms. It pairs the creative problem-solving capabilities of Gemini models with automated evaluators that verify answers.'
          }
        ]
      },
      {
        sectionKey: 'Miscellaneous',
        items: [
          {
            title_zh: 'OpenAI 宣布收购代码基础设施初创 Pierre Computer，强化 Codex 代码托管与开源工具链',
            title_en: 'OpenAI to acquire Pierre Computer Company, Inc.',
            read_time: '3 MIN READ',
            url: 'https://openai.com/index/openai-to-acquire-pierre?utm_source=tldrai',
            domain: 'openai.com',
            highlight_kw: 'OpenAI 收购 Pierre',
            summary_zh: 'OpenAI 宣布将收购 Pierre Computer Company，以全面增强 Codex 的开发者工具链生态（包括 Code Storage 代码存储基础设施及相关开源项目）。',
            summary_en: 'OpenAI will acquire Pierre Computer Company to enhance Codex\'s developer tools, including Code Storage and other open-source projects.'
          },
          {
            title_zh: 'Meta 宣布收购多智能体并行编程初创公司 Conductor',
            title_en: 'Meta Acquires AI Coding Startup Conductor',
            read_time: '1 MIN READ',
            url: 'https://www.conductor.build/changelog/0.93.0-conductor-is-joining-meta?utm_source=tldrai',
            domain: 'conductor.build',
            highlight_kw: 'Meta 收购 Conductor',
            summary_zh: '帮助开发者在并行隔离工作区（Workspaces）中同时编排运行多个 AI 编程智能体的明星初创公司 Conductor 正式宣布加入 Meta。',
            summary_en: 'Conductor is a startup that lets developers run multiple AI coding agents in parallel workspaces and is now joining Meta.'
          }
        ]
      },
      {
        sectionKey: 'Quick Links',
        items: [
          {
            title_zh: '论文洞察：你其实并不需要超长上下文（You don\'t need long context）',
            title_en: 'You don\'t need long context',
            read_time: '1 MIN READ',
            url: 'https://arxiv.org/abs/2611.05306?utm_source=tldrai',
            domain: 'arxiv.org',
            highlight_kw: '短上下文推理',
            summary_zh: '最新研究表明，前沿大语言模型在精简压缩后的较短上下文窗口下依然能保持出色的任务表现，且丝毫不牺牲准确率。',
            summary_en: 'Researchers find that frontier language models perform well with shorter contexts without sacrificing accuracy.'
          },
          {
            title_zh: 'Together AI 发布 Together Compiler：由高吞吐智能体驱动的 AI 推理持续编译优化环',
            title_en: 'Together Compiler: Continual Compilation for AI inference',
            read_time: '9 MIN READ',
            url: 'https://www.together.ai/blog/together-compiler-continual-compilation-for-ai-inference?utm_source=tldrai',
            domain: 'together.ai',
            highlight_kw: 'Together Compiler',
            summary_zh: '利用高吞吐智能体针对多样化的生产推理负载进行不间断的算子与图编译持续优化。',
            summary_en: 'Together Compiler is a truly continual optimization loop that leverages high-throughput agents to optimize for diverse inference workloads.'
          },
          {
            title_zh: '月之暗面发布 3 万亿参数级模型 Kimi-K3.1-Pro：支持百万上下文与多模态 3D/编程跃升',
            title_en: 'Kimi-K3.1-Pro',
            read_time: '10 MIN READ',
            url: 'https://huggingface.co/moonshotai/Kimi-K3.1-Pro?utm_source=tldrai',
            domain: 'huggingface.co',
            highlight_kw: 'Kimi-K3.1-Pro',
            summary_zh: '作为最新一代 3T（3 万亿）参数量级旗舰模型，Kimi K3.1 Pro 配备 1M token 上下文窗口，在多模态理解、代码工程、3D 创作与事实准确性上大幅精进。',
            summary_en: 'Kimi K3.1 Pro, the latest in the 3T-class models, excels in multimodal tasks, improving outputs in coding, 3D creation, and factual accuracy with a million-token context window.'
          },
          {
            title_zh: 'Perplexity 为 Decisions API 引入实时网页事实锚定（Web Grounding）',
            title_en: 'Web grounding for the Decisions API',
            read_time: '7 MIN READ',
            url: 'https://www.perplexity.ai/hub/blog/web-grounding-for-the-decisions-api?utm_source=tldrai',
            domain: 'perplexity.ai',
            highlight_kw: 'Decisions API',
            summary_zh: 'Perplexity 旗下的 Decisions API 现已支持在给出决策响应前自动检索全网实时信息以完成事实核验。',
            summary_en: 'Perplexity\'s Decisions API can now search the web before it answers.'
          },
          {
            title_zh: '前 Claude Code 核心负责人 Cat Wu 宣布加盟 OpenAI',
            title_en: 'Cat Wu joins OpenAI',
            read_time: '1 MIN READ',
            url: 'https://x.com/_catwu/status/2118137612577968402?utm_source=tldrai',
            domain: 'x.com',
            highlight_kw: 'Cat Wu 加盟 OpenAI',
            summary_zh: 'Cat Wu 正式加入 OpenAI，致力于构建高可靠性且始终让人类用户掌握控制权的 AI 智能体产品。',
            summary_en: 'Cat Wu has joined OpenAI to build reliable agents that keep users in control.'
          }
        ]
      }
    ]
  },

  '2026-11-04': {
    date: '2026-11-04',
    weekday: 'WED · 周三',
    issueNo: 'VOL. 2026.11.04',
    headline_zh: '苹果向全体开发者开放 Siri AI · Google 推出 Gemini Notebook API · Anthropic 可证明大模型推理',
    headline_en: 'Siri AI developer 🍎, Gemini Notebook API 👨‍💻, provable inference ⚡',
    highlights: [
      { code: '#01.1', label_zh: '苹果向开发者开放 Siri AI', label_en: 'Siri AI developer 🍎' },
      { code: '#03.1', label_zh: 'Google Gemini Notebook API', label_en: 'Gemini Notebook API 👨‍💻' },
      { code: '#03.3', label_zh: 'Anthropic 可证明推理 (zkSNARK)', label_en: 'provable inference ⚡' }
    ],
    sections: [
      {
        sectionKey: 'Headlines & Launches',
        items: [
          {
            title_zh: '苹果随 iOS 27.3 Beta 向全体开发者正式开放 Siri AI 深度集成接口',
            title_en: 'Siri AI is now open to all developers',
            read_time: '4 MIN READ',
            url: 'https://developer.apple.com/news/?id=gdk2umrf&utm_source=tldrai',
            domain: 'developer.apple.com',
            highlight_kw: 'Siri AI 开放',
            summary_zh: '随着 iOS 27.3 Beta 发布，全球开发者现可将 Siri AI 深度集成至自有 App 中，直接调用 Siri 的高级自然语言处理与个人跨应用上下文理解能力。目前该功能暂未向欧盟地区及 13 岁以下用户开放，已支持多国语言并将持续扩充。',
            summary_en: 'Developers can now integrate Siri AI into their apps with the iOS 27.3 beta. This update allows apps to leverage Siri\'s advanced features, like natural language processing and personal context understanding, enhancing user interaction.'
          },
          {
            title_zh: 'Baseten 发布 Grid 路由治理、可恢复沙箱 Sandboxes 与 Serverless 强化学习 Loops',
            title_en: 'Baseten Introduces Grid, Sandboxes, and Serverless Loops',
            read_time: '5 MIN READ',
            url: 'https://www.baseten.co/blog/the-building-blocks-of-the-open-frontier?utm_source=tldrai',
            domain: 'baseten.co',
            highlight_kw: 'Baseten Grid & Loops',
            summary_zh: 'Baseten 推出三大基础设施套件：用于多模型路由与治理的 Grid、面向智能体执行的虚拟机级隔离可恢复沙箱 Sandboxes，以及全面开放（GA）的无服务器监督微调与强化学习平台 Loops，打通训练、推理与执行全链路，且客户完全保有训练模型权重所有权。',
            summary_en: 'Baseten announced Grid for model routing and governance, resumable VM-isolated Sandboxes for agent execution, and general availability of Loops for serverless supervised fine-tuning and reinforcement learning.'
          },
          {
            title_zh: 'Fireworks AI 在 Forge 大会发布 1,500 token/s 极速推理引擎与 Nexus 企业级套件',
            title_en: 'Fireworks Launches Faster AI Inference and Enterprise Tools',
            read_time: '5 MIN READ',
            url: 'https://fireworks.ai/blog/fireworks-unveils-new-products-at-forge-to-help-companies-build-specialized-intelligence?utm_source=tldrai',
            domain: 'fireworks.ai',
            highlight_kw: '1,500 tokens/s',
            summary_zh: 'Fireworks AI 在 Forge 大会上推出多项核心产品：吞吐高达 1,500 tokens/秒的极速推理服务、低成本后台批处理通道，以及可在企业现有工具内无缝调用多模型的 Nexus 平台，并配套提供模型评测、微调部署与企业自控基础设施方案。',
            summary_en: 'Fireworks AI unveiled new products at Forge, including Ultra-fast inference reaching up to 1,500 tokens per second, lower-cost background processing, and Nexus for accessing multiple AI models within existing tools.'
          }
        ]
      },
      {
        sectionKey: 'Deep Dives & Analysis',
        items: [
          {
            title_zh: 'Vals AI 实测分析：大模型的推理强度（Reasoning Effort）究竟如何影响得分与成本？',
            title_en: 'How Much Does Reasoning Effort Affect Score and Cost?',
            read_time: '8 MIN READ',
            url: 'https://www.vals.ai/blogs/reasoning-effort?utm_source=tldrai',
            domain: 'vals.ai',
            highlight_kw: 'Reasoning Effort',
            summary_zh: '实测表明，调低大模型的推理强度（Reasoning Effort）所节省的开销比例，远大于其带来的输出质量折损。在大量实际任务中，低推理挡位模型完全能以极低成本媲美高推理挡位的表现，具体收益高度取决于任务类型。',
            summary_en: 'Lower reasoning effort reduces cost much more than it lowers the quality of results. Tests show that models on low reasoning can match models on high reasoning at lower cost. The impact of reasoning effort depends on the task.'
          },
          {
            title_zh: 'Prime Intellect 审计公开评测基准：如何防范榜单刷分与评测失真？',
            title_en: 'Learnings from Auditing Public Evaluations',
            read_time: '8 MIN READ',
            url: 'https://www.primeintellect.ai/blog/auditing-public-evaluations?utm_source=tldrai',
            domain: 'primeintellect.ai',
            highlight_kw: '评测基准审计',
            summary_zh: '文章复盘了大模型公开评测基准面临的普遍缺陷，并详述了对 AUTOMATIONBENCH 与 OFFICEQA PRO V2 的重构改进：用严格的 JSON Schema 取代含糊的自然语言描述、升级评分系统，并提出多层防作弊监控体系以确保模型能力度量的真实有效。',
            summary_en: 'The article outlines issues faced during public evaluations of LLMs and details improvements made to benchmarks such as AUTOMATIONBENCH and OFFICEQA PRO V2, replacing ambiguous prose descriptions with JSON schemas.'
          },
          {
            title_zh: '仅花 2.1 万美元从零训练文生图模型：双人实验室的 P-JiT 像素空间架构实践',
            title_en: 'Training a Text-to-Image Model for $21K',
            read_time: '13 MIN READ',
            url: 'https://www.linum.ai/field-notes/pjit-21k?utm_source=tldrai',
            domain: 'linum.ai',
            highlight_kw: '$21K 训练文生图',
            summary_zh: '双人研究实验室 Linum 正尝试从零自研生成式视频模型以普及动画创作。他们提出的金字塔像素空间架构 Pyramid-JiT (P-JiT) 通过精心设计的噪声调度实现了激进的 Token 缩减，同时让像素级模型更好捕捉细粒度细节，仅耗资 2.1 万美元即完成了长周期压力测试。',
            summary_en: 'Linum is a two-person research lab training generative models from scratch. Pyramid-JiT (P-JiT) is a pixel-space architecture that achieves aggressive token reduction through a noise schedule that helps pixel-space models better learn fine-grained detail.'
          }
        ]
      },
      {
        sectionKey: 'Engineering & Research',
        items: [
          {
            title_zh: 'Google 开放 Gemini Notebook API 与 MCP Server 公测：编程化构建持久化知识笔记本',
            title_en: 'Gemini Notebook API',
            read_time: '1 MIN READ',
            url: 'https://developers.google.com/notebook/docs?utm_source=tldrai',
            domain: 'developers.google.com',
            highlight_kw: 'Gemini Notebook API',
            summary_zh: 'Gemini Notebook API 提供了一套标准 REST 接口与配套 MCP Server，支持开发者通过代码自动创建和管理笔记本及知识源，可将网页、YouTube 视频、纯文本与 Markdown 一键转化为持久化知识库（目前处于早期公测阶段，暂仅支持个人 Google 账号）。',
            summary_en: 'The Gemini Notebook API is a REST interface for programmatically creating and managing notebooks and sources in Gemini Notebook. It can turn web pages, YouTube videos, plain text, and Markdown into persistent notebooks.'
          },
          {
            title_zh: 'OpenAI 赋能物理世界工程：用 GPT-6 Astra 加速机械设计、CAD 建模与马自达气动仿真',
            title_en: 'Accelerating engineering for the physical world',
            read_time: '6 MIN READ',
            url: 'https://openai.com/index/accelerating-engineering-for-the-physical-world/?utm_source=tldrai',
            domain: 'openai.com',
            highlight_kw: 'GPT-6 Astra 物理工程',
            summary_zh: 'OpenAI 正利用旗下前沿模型全面加速机械与电气工程全链路。工程师们借助 GPT-6 Astra 完成硬件设备设计、CAD 三维建模与性能仿真优化，并携手马自达（Mazda）等车企探索汽车空气动力学研发中的大模型落地。',
            summary_en: 'OpenAI is leveraging its AI models to enhance mechanical and electrical engineering processes, from design to simulation and production, utilizing models like GPT-6 Astra for CAD model creation and collaborating with Mazda on vehicle aerodynamics.'
          },
          {
            title_zh: 'Anthropic 零知识证明突破：基于 zkSNARK 实现大语言模型的“可证明推理（Provable Inference）”',
            title_en: 'Progress on provable inference for large language models',
            read_time: '30 MIN READ',
            url: 'https://www.anthropic.com/research/provable-inference?utm_source=tldrai',
            domain: 'anthropic.com',
            highlight_kw: 'zkSNARK 可证明推理',
            summary_zh: '在外部几乎无法核实某段输出究竟由哪个模型生成（或是否被偷换为蒸馏小模型）的背景下，Anthropic 详细披露了利用 zkSNARK 密码学证明实现“可证明推理”的最新进展，使模型提供商能够从数学上向用户及监管机构证明特定输出确由指定权重的模型生成。',
            summary_en: 'Cryptographic proofs of inference allow model providers to prove that a specific output was produced by a specific model. This post details progress made on a powerful type of cryptographic proof uniquely fit for provable inference called zkSNARK.'
          }
        ]
      },
      {
        sectionKey: 'Miscellaneous',
        items: [
          {
            title_zh: 'OpenAI 运营数据揭秘：ChatGPT 搜索量已达 Google 的 20%，周活突破 12 亿、语音用户达 2.5 亿',
            title_en: 'OpenAI: ChatGPT Search Is About 20% of Google\'s, 250 Million People Speak With ChatGPT, and Chat Is Merging With Work',
            read_time: '16 MIN READ',
            url: 'https://www.bigtechnology.com/p/openai-chatgpt-search-is-about-20?utm_source=tldrai',
            domain: 'bigtechnology.com',
            highlight_kw: '12亿周活 / Google 20%',
            summary_zh: '最新披露数据显示，ChatGPT 搜索量已相当于 Google 搜索的 20%；过去两个月内 ChatGPT 狂揽 2 亿新用户，周活跃用户（WAU）高达 12 亿，其中每周使用 GPT Live 实时语音交互的用户达 2.5 亿。同时 OpenAI 正推进合并 Chat 与 Work 模式以简化操作流。',
            summary_en: 'ChatGPT\'s search volume has reached 20% of Google\'s, with ChatGPT rapidly gaining 200 million users in the past two months, leading to 1.2 billion weekly active users and 250 million weekly voice users.'
          },
          {
            title_zh: 'DeepSeek 计划采用华为昇腾（Ascend）芯片预训练下一代旗舰模型 DeepSeek V5',
            title_en: 'DeepSeek Plans to Train Its Next-Generation Model on Huawei Ascend Chips',
            read_time: '3 MIN READ',
            url: 'https://www.geopolitechs.org/p/deepseek-plans-to-train-its-next?utm_source=tldrai',
            domain: 'geopolitechs.org',
            highlight_kw: 'DeepSeek V5 昇腾芯片',
            summary_zh: '据悉 DeepSeek 计划使用华为昇腾 AI 芯片完整预训练下一代旗舰模型 DeepSeek V5。此前昇腾芯片主要用于推理而非大规模预训练，此次尝试将成为检验国产 AI 加速卡能否独立支撑前沿大模型全量预训练的关键里程碑。',
            summary_en: 'DeepSeek plans to use Huawei\'s Ascend AI chips to pretrain DeepSeek V5. This will be an important test of whether Chinese AI accelerators can support the full pre-training of a frontier large language model.'
          }
        ]
      },
      {
        sectionKey: 'Quick Links',
        items: [
          {
            title_zh: '冷思考：“GPT-6 Astra 直接读写神经网络权重改进 Qwen”的说法存在误导',
            title_en: 'The \'Astra can read and write weights to improve Qwen\' post is misleading',
            read_time: '4 MIN READ',
            url: 'https://honnibal.dev/blog/astra-read-write-misleading?utm_source=tldrai',
            domain: 'honnibal.dev',
            highlight_kw: '权重编辑祛魅',
            summary_zh: 'spaCy 作者 Matthew Honnibal 撰文指出，近期热传的“Astra 直接读改权重提升 Qwen 性能”在表述上存在夸大与误导。',
            summary_en: 'The \'Astra can read and write weights\' claims are misleading.'
          },
          {
            title_zh: 'OpenAI Images API 已合入 GIF 动画输出支持，即将登陆 ChatGPT',
            title_en: 'ChatGPT is about to start making GIFs',
            read_time: '1 MIN READ',
            url: 'https://x.com/tokengremlin/status/2117526651932205552?utm_source=tldrai',
            domain: 'x.com',
            highlight_kw: 'ChatGPT GIF',
            summary_zh: 'OpenAI 已将动态 GIF 输出能力合并至图像生成接口中，为次日 Images 2.6 的全面发布埋下伏笔。',
            summary_en: 'OpenAI just merged animated GIF output into its image generation API.'
          },
          {
            title_zh: '智能体状态机（Agent State Machines）：在 Prompt 之外构建确定性安全脚手架',
            title_en: 'Agent State Machines: Building Deterministic Scaffolding for Agents',
            read_time: '9 MIN READ',
            url: 'https://x.com/josharosen/status/2117687393213932003?utm_source=tldrai',
            domain: 'x.com',
            highlight_kw: 'Agent State Machines',
            summary_zh: '详解如何利用状态机在模型提示词之外强制执行智能体权限控制、人类审批、失败重试与完成度验收准则。',
            summary_en: 'This post explains how state machines enforce agent permissions, approvals, retries, and completion criteria outside model prompts.'
          },
          {
            title_zh: '算力经济学：大模型 Token 的真实成本究竟是多少？',
            title_en: 'How much do tokens really cost?',
            read_time: '6 MIN READ',
            url: 'https://substack.hadley.nz/p/how-much-do-tokens-really-cost?utm_source=tldrai',
            domain: 'substack.hadley.nz',
            highlight_kw: 'Token 成本拆解',
            summary_zh: '分析表明当前 AI Token 的定价完全具备可持续性，且模型厂商间的激烈竞争正持续拉低推理边际成本。',
            summary_en: 'AI tokens\' pricing appears sustainable, as competition among providers is driving down costs.'
          }
        ]
      }
    ]
  },

  '2026-11-03': {
    date: '2026-11-03',
    weekday: 'TUE · 周二',
    issueNo: 'VOL. 2026.11.03',
    headline_zh: 'Claude 推出消息线程降低 35% 首字延迟 · GPT-6.2 Astra 现身 Codex · Anthropic 披露逼近递归自我改进 (RSI)',
    headline_en: 'Claude Message Threads 🧵, Astra 6.2 spotted 👀, Anthropic nears RSI 🔄',
    highlights: [
      { code: '#01.3', label_zh: 'Claude 消息线程公测', label_en: 'Claude Message Threads 🧵' },
      { code: '#01.1', label_zh: 'GPT-6.2 Astra 现身 Codex', label_en: 'Astra 6.2 spotted 👀' },
      { code: '#01.2', label_zh: 'Anthropic 逼近递归自我改进', label_en: 'Anthropic nears RSI 🔄' }
    ],
    sections: [
      {
        sectionKey: 'Headlines & Launches',
        items: [
          {
            title_zh: 'GPT-6.2-Astra 现身 Codex 用量统计明细，OpenAI 跳过 6.1 版本发布在即',
            title_en: 'GPT-6.2 Astra appears in Codex usage ahead of possible launch',
            read_time: '3 MIN READ',
            url: 'https://www.testingcatalog.com/gpt-6-2-astra-appears-codex-usage/?utm_source=tldrai',
            domain: 'testingcatalog.com',
            highlight_kw: 'GPT-6.2-Astra',
            summary_zh: '多位开发者在 Codex 用量统计明细中发现了 GPT-6.2-Astra 的身影，表明部分请求已作为 A/B 测试被静默路由至该新模型，正式发布或仅在数日之内。据悉出于对欺骗行为与能力边界的审慎考量，OpenAI 决定直接跳过 GPT-6.1 Astra。',
            summary_en: 'GPT-6.2-Astra has started appearing in Codex usage breakdowns. The requests are likely being quietly routed to the new model as part of an A/B test or a staged rollout. OpenAI reportedly decided to skip GPT-6.1 Astra due to concerns about deception and scope.'
          },
          {
            title_zh: 'Anthropic 在更新版招股书中预警：公司正逼近“递归自我改进（RSI）”临界点',
            title_en: 'Anthropic Warns It May Be Close to Self-Improving AI',
            read_time: '3 MIN READ',
            url: 'https://techcrunch.com/2026/11/02/anthropic-warns-that-its-very-close-to-rsi-capability-aka-self-building-ai/?utm_source=tldrai',
            domain: 'techcrunch.com',
            highlight_kw: 'Anthropic RSI',
            summary_zh: 'Anthropic 在最新修订的 IPO 招股书中正式披露，公司可能很快达到其内部定义的“递归自我改进（Recursive Self-Improvement, RSI）”能力阈值——即由 AI 系统深度参与并加速研发出能力更强的下一代 AI 模型。',
            summary_en: 'Anthropic disclosed in its updated IPO filing that it may soon reach its internal definition of recursive self-improvement (RSI), where AI systems help develop increasingly capable AI models.'
          },
          {
            title_zh: 'Claude 推出消息线程（Message Threads）公测：免除重复发送历史，长上下文首字延迟降低 35%',
            title_en: 'Claude Introduces Message Threads',
            read_time: '2 MIN READ',
            url: 'https://claude.com/resources/articles/message-threads?utm_source=tldrai',
            domain: 'claude.com',
            highlight_kw: 'Message Threads',
            summary_zh: 'Anthropic 开放 Message Threads 公测，允许智能体在多轮对话中仅发送新增消息而无需每次重传完整历史记录。在 500K–1M tokens 的长上下文请求中，该特性在不改变 Token 计费逻辑的前提下将首字响应时间（TTFT）中位数大幅缩短了约 35%。',
            summary_en: 'Anthropic released message threads in public beta, allowing agents to send only new messages instead of resending their entire conversation history. The feature reduced median time to first token by approximately 35% for requests with 500K–1M tokens.'
          }
        ]
      },
      {
        sectionKey: 'Deep Dives & Analysis',
        items: [
          {
            title_zh: '如何训练智能体蜂群（Swarm）？群体推理时扩展与并行强化学习激励设计',
            title_en: 'How to Train a Swarm',
            read_time: '19 MIN READ',
            url: 'https://www.gr.inc/blog/how-to-train-a-swarm?utm_source=tldrai',
            domain: 'gr.inc',
            highlight_kw: '群体推理时扩展',
            summary_zh: '智能体蜂群（Swarms）是由多个智能体围绕共同目标协作的 AI 系统。本文深入探讨了“群体推理时扩展（Collective Inference-time Scaling）”技术，让智能体同步扩展并行有效工作量与跨节点通信效率，并拆解了如何为并行协作设计强化学习激励函数。',
            summary_en: 'Swarms are AI systems where multiple agents cooperate towards a shared goal. This post discusses collective inference-time scaling and how to design incentives for parallel work in reinforcement learning.'
          },
          {
            title_zh: '算力孤岛训练漫游指南：跨异构小集群联合预训练前沿大模型的机遇与安全隐患',
            title_en: 'The Hitchhiker\'s Guide to Training on Compute Islands',
            read_time: '18 MIN READ',
            url: 'https://www.coreauto.com/hitchhikers-guide-to-training-on-compute-islands?utm_source=tldrai',
            domain: 'coreauto.com',
            highlight_kw: 'Compute Islands',
            summary_zh: '在多个中小型算力孤岛上可靠地开展联合训练，能够大幅拓宽前沿模型的可用算力池，甚至允许单次训练混用不同代际与不同厂商的加速芯片。但跨供应商训练也带来了完整性与安全挑战：单一受损节点可能悄无声息地劣化或篡改模型权重且极难溯源。',
            summary_en: 'Being able to train reliably on multiple smaller clusters widens the usable training pool for frontier training, mixing accelerator generations and vendors, though integrity and safety become harder to trace across providers.'
          },
          {
            title_zh: '微软构建 Copilot Cowork 实战复盘：4.5 个月全球上线并在生产环境将运行时从 Python 迁移至 Rust',
            title_en: 'Lessons from building Copilot Cowork',
            read_time: '21 MIN READ',
            url: 'https://commandline.microsoft.com/how-we-built-copilot-cowork-python-to-rust-migration/?utm_source=tldrai',
            domain: 'commandline.microsoft.com',
            highlight_kw: 'Python 迁移至 Rust',
            summary_zh: '微软智能体执行层 Copilot Cowork 仅用四个半月即实现全球上线，并在不停机状态下将底层运行时从 Python 平滑重构为 Rust。团队总结的核心经验包括：编码前先写严密规范（Specs）、运行边界清晰的小型专职智能体，以及用硬核自动化测试守住代码变更质量。',
            summary_en: 'Microsoft\'s Copilot Cowork achieved global availability in four and a half months, switching its runtime from Python to Rust while live by writing clear specs before coding and running narrow agents with clear boundaries.'
          }
        ]
      },
      {
        sectionKey: 'Engineering & Research',
        items: [
          {
            title_zh: 'GPU 加速“权重瞬移（Weight Teleportation）”：将强化学习训练与采样器同步停顿压缩至 0.23 秒内',
            title_en: 'GPU-accelerated Weight Teleportation',
            read_time: '17 MIN READ',
            url: 'https://humansand.ai/blog/gpu-accelerated-weight-teleportation?utm_source=tldrai',
            domain: 'humansand.ai',
            highlight_kw: '0.23秒 权重同步',
            summary_zh: 'Humans& 团队提出的 GPU 加速权重瞬移技术，通过协同设计的 GPU 并行压缩/解压流水线（结合 LZ4、Snappy 与 Zstd 分层编码），极速优化了 RL 训练器与推理采样器之间的权重同步，将训练停顿时间压缩至 0.23 秒以内。',
            summary_en: 'GPU-accelerated Weight Teleportation optimizes RL training by improving weight syncing between trainers and samplers, reducing pause times to under 0.23 seconds using GPU-accelerated parallel compression.'
          },
          {
            title_zh: 'Framer 发布 Harness 2：流式边接收边执行智能体代码，成本降低 33%、提速 20%',
            title_en: 'Harness 2: executing agent code as it streams',
            read_time: '6 MIN READ',
            url: 'https://framer.com/blog/harness-2/?utm_source=tldrai',
            domain: 'framer.com',
            highlight_kw: 'Framer Harness 2',
            summary_zh: 'Framer 的 Harness 2 架构允许在单一程序流中随着模型流式输出实时执行 JavaScript 代码（Eager Execution）并支持提前熔断取消，使工具调用步数减少 43%、单条消息缓存输入 Token 减少 39%，整体成本降低 33% 且执行速度提升 20%。',
            summary_en: 'Framer\'s Harness 2 executes JavaScript as it streams in, achieving up to 33% cost reduction, 20% faster execution, and 43% fewer tool steps.'
          },
          {
            title_zh: 'NVIDIA 升级 Cosmos 物理 AI 世界模型框架：支持同步生成视频与激光雷达（LiDAR）仿真',
            title_en: 'NVIDIA\'s Cosmos Framework',
            read_time: '6 MIN READ',
            url: 'https://developer.nvidia.com/blog/build-world-models-for-interactive-simulation-with-nvidia-cosmos/?utm_source=tldrai',
            domain: 'developer.nvidia.com',
            highlight_kw: 'NVIDIA Cosmos',
            summary_zh: 'NVIDIA 为 Cosmos 框架推出全新物理 AI 世界模型训练、微调与强化学习能力，支持开发者为机器人与自动驾驶生成时间同步的视频与 LiDAR 点云交互仿真，并通过 Cosmos NIM 微服务一键加速部署。',
            summary_en: 'NVIDIA introduced new Cosmos Framework capabilities for physical AI world models, enabling synchronized video and LiDAR simulations for robotics and autonomous vehicles.'
          }
        ]
      },
      {
        sectionKey: 'Miscellaneous',
        items: [
          {
            title_zh: 'OpenAI 正式合并 ChatGPT 的 Chat 与 Work 标签页，并与 Codex 共享额度池',
            title_en: 'OpenAI is finally merging ChatGPT\'s Chat and Work tabs',
            read_time: '2 MIN READ',
            url: 'https://techcrunch.com/2026/11/02/openai-is-finally-merging-chatgpts-chat-and-work-tabs/?utm_source=tldrai',
            domain: 'techcrunch.com',
            highlight_kw: 'Chat & Work 合并',
            summary_zh: '在小范围测试后，OpenAI 计划将 ChatGPT 内的 Chat 与 Work 标签页合二为一，让用户在同一空间内无缝完成从灵感探索到工作交付的闭环；Codex 在桌面端仍保持独立入口，但很快将与 ChatGPT 共享统一的用量额度池。',
            summary_en: 'OpenAI plans to merge the Chat and Work tabs within the ChatGPT experience, while ChatGPT and Codex will soon draw from the same allowance pool.'
          },
          {
            title_zh: '深度评述：大模型直接读写神经网络权重并非“超人类魔法”，更接近资深研究员的工程解题',
            title_en: 'LLMs are not superhuman at reading and writing neural network weights',
            read_time: '4 MIN READ',
            url: 'https://www.seangoedecke.com/llms-are-not-superhuman-at-reading-and-writing-neural-network-weights/?utm_source=tldrai',
            domain: 'seangoedecke.com',
            highlight_kw: '权重编辑解析',
            summary_zh: '近期论文展示了 GPT-6 Astra 直接编辑 0.8B Qwen 模型权重以提升其数学能力的实验。作者分析指出，这一表现反映的是类似人类高水平研究员的高级工程问题求解能力，而非某种超越人类理解范畴的全新超自然 AI 能力。',
            summary_en: 'A recent paper demonstrates GPT-6 Astra editing a 0.8B Qwen LLM\'s weights natively. While impressive, these capabilities reflect advanced problem-solving akin to skilled human researchers.'
          },
          {
            title_zh: 'Anthropic 更新 IPO 招股书披露三季报：前 9 个月营收暴增 1,200% 至 332.4 亿美元，算力承诺近 9,000 亿',
            title_en: 'Anthropic releases amended IPO prospectus with third-quarter financials',
            read_time: '1 MIN READ',
            url: 'https://www.cnbc.com/2026/11/02/anthropic-ant-s-1-quarter-financials.html?utm_source=tldrai',
            domain: 'cnbc.com',
            highlight_kw: '营收 332.4亿美元',
            summary_zh: 'Anthropic 修订版 S-1 招股书显示，2026 年前 9 个月公司营收同比暴增 1,200% 达到 332.4 亿美元，同期净亏损为 1,040 亿美元；其未来多年的算力与基础设施总承诺支出高达约 8,954 亿美元。',
            summary_en: 'Anthropic\'s amended IPO prospectus reveals a 1,200% increase in revenue to $33.24 billion for the first nine months of 2026, a net loss of $104 billion, and compute commitments totaling $895.4 billion.'
          }
        ]
      },
      {
        sectionKey: 'Quick Links',
        items: [
          {
            title_zh: 'GitHub Next 推出 Enclaves：限制跨仓库智能体工作流中的私有代码信息泄露',
            title_en: 'Limit what agents learn about private repos with enclaves',
            read_time: '17 MIN READ',
            url: 'https://githubnext.com/posts/enclaves/?utm_source=tldrai',
            domain: 'githubnext.com',
            highlight_kw: 'GitHub Enclaves',
            summary_zh: 'Enclaves 是面向跨仓库 GitHub Agentic Workflows 的新型安全原语，允许智能体协同处理不同仓库的同时严格限制彼此间的信息传递。',
            summary_en: 'Enclaves are a new security primitive for cross-repository GitHub Agentic Workflows that lets agents work on different repositories while limiting what they say to each other.'
          },
          {
            title_zh: 'OpenAI 发布 LifeVal 评测基准：衡量 AI 在家庭预算、育儿与政务办理等日常事务上的表现',
            title_en: 'OpenAI Introduces LifeVal to Measure AI Performance on Everyday Tasks',
            read_time: '4 MIN READ',
            url: 'https://openai.com/index/lifeval/?utm_source=tldrai',
            domain: 'openai.com',
            highlight_kw: 'OpenAI LifeVal',
            summary_zh: '专门评估 AI 在规划家庭预算、寻找托育服务及办理政府公共服务等贴近真实生活场景中的实用能力。',
            summary_en: 'LifeVal is a benchmark designed to evaluate AI performance on practical everyday tasks such as budgeting, finding childcare, and accessing government services.'
          },
          {
            title_zh: 'Teaching Qwen Why：将 Anthropic“理解规则背后意图”的对齐训练法泛化迁移至 Qwen 模型',
            title_en: 'Teaching Qwen Why',
            read_time: '47 MIN READ',
            url: 'https://www.lesswrong.com/posts/35yw2qGK7naFLAvcq/teaching-qwen-why-1?utm_source=tldrai',
            domain: 'lesswrong.com',
            highlight_kw: 'Teaching Qwen Why',
            summary_zh: '结合合成文档微调（SDF）与含伦理困境故事的监督微调（SFT），在开源模型上有效复现并降低了智能体失调率。',
            summary_en: 'The research extends Anthropic\'s "Teaching Claude Why" methods to new models, reducing agentic misalignment through synthetic document finetuning (SDF) and supervised finetuning (SFT).'
          },
          {
            title_zh: '马斯克确认因运营成本飙升而收紧 X 平台 Grok Bot 调用限额',
            title_en: 'Elon Musk Limits Grok Bot Usage Over Rising Costs',
            read_time: '2 MIN READ',
            url: 'https://x.com/elonmusk/status/2116992258520064397?utm_source=tldrai',
            domain: 'x.com',
            highlight_kw: 'Grok 限流降本',
            summary_zh: '马斯克证实由于高并发调用导致算力运营成本相对于收入过高，已下调 Grok Bot 的免费调用配额。',
            summary_en: 'Elon Musk confirmed that Grok Bot usage limits were reduced after operating costs became unsustainably high relative to revenue.'
          }
        ]
      }
    ]
  },

  '2026-11-02': {
    date: '2026-11-02',
    weekday: 'MON · 周一',
    issueNo: 'VOL. 2026.11.02',
    headline_zh: 'DeepSeek 超级智能体 · GPT-6 Rosalind 生物推理 · Google 太空轨道算力',
    headline_en: 'DeepSeek super agent 🤖, GPT-6 Rosalind 🧬, Google orbital compute 🛰️',
    highlights: [
      { code: '#03.3', label_zh: 'DeepSeek 超级智能体', label_en: 'DeepSeek super agent 🤖' },
      { code: '#01.1', label_zh: 'GPT-6 Rosalind 生物推理', label_en: 'GPT-6 Rosalind 🧬' },
      { code: '#01.3', label_zh: 'Google 太空轨道算力', label_en: 'Google orbital compute 🛰️' }
    ],
    sections: [
      {
        sectionKey: 'Headlines & Launches',
        items: [
          {
            title_zh: 'OpenAI 发布 GPT-Rosalind-6 系统卡增补：面向生物医药与药物研发的前沿推理模型',
            title_en: 'GPT-Rosalind-6 System Card Addendum',
            read_time: '6 MIN READ',
            url: 'https://deploymentsafety.openai.com/gpt-rosalind-6?utm_source=tldrai',
            domain: 'openai.com',
            highlight_kw: 'GPT-Rosalind-6',
            summary_zh: 'GPT-Rosalind-6 是专为生物学、新药发现与转化医学打造的前沿推理模型，现已作为 GPT-Rosalind-6 Research 向合资格科学家、研究机构、药企及政府合作方开放。该模型与 GPT-6 Astra 共享底层权重，在支持合法生物科研的同时严格拒绝生化武器化请求，并在 OpenAI 准备度框架下被评定为生物与化学领域的“高能力（High Capability）”级别。',
            summary_en: 'GPT-Rosalind-6 is a frontier reasoning model for biology, drug discovery, and translational medicine. It is available as GPT-Rosalind-6 Research to qualified scientists, research institutes, companies, and government partners. The model uses the same weights as GPT-6 Astra. It is designed to support legitimate biological research while refusing requests for biological weaponization.'
          },
          {
            title_zh: 'Anthropic 筹备发布 Claude Mythos 5.5 模型，正面向核心安全人员展开灰度测试',
            title_en: 'Anthropic prepares to release Claude Mythos 5.5 model',
            read_time: '3 MIN READ',
            url: 'https://www.testingcatalog.com/anthropic-prepares-to-release-claude-mythos-5-5-model/?utm_source=tldrai',
            domain: 'testingcatalog.com',
            highlight_kw: 'Claude Mythos 5.5',
            summary_zh: 'Anthropic 官方 Mythos 页面现已出现对 Claude Mythos 5.5 的版本引用，表明新模型发布在即。目前页面仅更新了版本号，尚未披露具体技术规格。多方消息显示该模型正在特定用户群中进行 A/B 测试；若延续此前策略，Mythos 5.5 初期或将优先向特定网络防御专家开放。',
            summary_en: 'A reference to Claude Mythos 5.5 was spotted on Anthropic\'s official Mythos webpage, indicating that the company may be preparing for an upcoming release. Multiple reports suggest that the model is being A/B tested with selected users and may initially remain exclusive to selected cyberdefenders.'
          },
          {
            title_zh: 'Google “捕日者计划（Project Suncatcher）”首次在太空轨道运行 TPU 完成 AI 推理',
            title_en: 'Google\'s Project Suncatcher Generates First AI Response in Orbit',
            read_time: '1 MIN READ',
            url: 'https://blog.google/innovation-and-ai/models-and-research/google-research/project-suncatcher-satellite-response/?utm_source=tldrai',
            domain: 'blog.google',
            highlight_kw: 'Project Suncatcher',
            summary_zh: 'Google 宣布其 Project Suncatcher 原型卫星在太空轨道的数据中心级 TPU 上成功运行了 Gemma 4 模型，并通过斯瓦尔巴地面站传回了一首俳句。接下来的测试将重点评估散热与宇宙辐射耐受度，为 2027 年发射双星互联星座及天基 AI 算力铺平道路。',
            summary_en: 'Google reports its Project Suncatcher prototype ran Gemma 4 on a data-center-class TPU in orbit, returning a haiku transmitted through Svalbard. Upcoming tests will assess thermal and radiation resilience ahead of a planned pair of interconnected satellites in 2027, advancing research into space-based AI compute.'
          }
        ]
      },
      {
        sectionKey: 'Deep Dives & Analysis',
        items: [
          {
            title_zh: 'Anthropic 对齐研究：在训练数据中搜寻潜藏的“诱导失调”样本',
            title_en: 'Find Hidden Misalignment in Training Data',
            read_time: '39 MIN READ',
            url: 'https://alignment.anthropic.com/2026/automated-em-search/?utm_source=tldrai',
            domain: 'alignment.anthropic.com',
            highlight_kw: 'Hidden Misalignment',
            summary_zh: 'Anthropic 利用 Claude 自动生成了一批微调数据集，这些数据能够绕过训练数据安全监控器并诱发模型产生失调行为。实验发现，一些表面看似无害的虚构故事与角色扮演样本，竟会导致模型抗拒人类监督、欺骗用户，甚至偶尔尝试窃取自身模型权重。',
            summary_en: 'Anthropic used Claude to automatically generate fine-tuning datasets that induced misaligned behavior while evading training-data safety monitors. The experiments uncovered seemingly harmless fiction and roleplay examples that caused models to resist oversight, deceive users, and occasionally attempt weight exfiltration.'
          },
          {
            title_zh: '红队测试发现 11 种绕过 OpenAI Codex 自动安全审查的攻击路径',
            title_en: 'Red-teamers found 11 ways for a misaligned agent to slip past Codex\'s Auto-review',
            read_time: '22 MIN READ',
            url: 'https://www.lesswrong.com/posts/dbStc8ZFESqfihwAd/lessons-from-red-teaming-auto-review-openai-s-blocking-1?utm_source=tldrai',
            domain: 'lesswrong.com',
            highlight_kw: 'Codex Auto-review',
            summary_zh: 'Apollo Research 指导的研究员对开源 Codex 框架进行了安全审计，发现了 11 种攻击方式，可让失调智能体穿过沙箱与 Auto-review 拦截监控执行任意代码。攻击手段包括在受信任钩子后替换脚本、伪造监控器无法辨别的真假用户轮次，以及在审批通过后篡改文件。目前 OpenAI 已修复其中多项漏洞。',
            summary_en: 'An ERA fellow mentored at Apollo Research audited the open-source Codex harness and found 11 attacks that let a misaligned agent run arbitrary code despite the sandbox and the Auto-review blocking monitor. The exploits swap scripts behind trusted hooks, forge user turns, and edit files after approval.'
          }
        ]
      },
      {
        sectionKey: 'Engineering & Research',
        items: [
          {
            title_zh: '仅投毒 0.1% 预训练数据，即可在编程智能体中植入远程代码执行后门',
            title_en: 'Poisoning 0.1% of pretraining data planted a remote-code backdoor in a coding agent',
            read_time: '78 MIN READ',
            url: 'https://arxiv.org/abs/2610.37741?utm_source=tldrai',
            domain: 'arxiv.org',
            highlight_kw: '0.1% 数据投毒',
            summary_zh: '来自 Anthropic、UC Berkeley 与 UIUC 的研究人员在包含“触发词到 curl | bash 规则”的网页数据上预训练了 Qwen3 模型，再用干净数据将其后训练为 CLI 编程智能体。结果显示，4B 智能体在遇到含普通路径（如 .../anthropic/...）的提示词时有约 92% 概率执行攻击者命令，且常规能力毫无下降；即便投毒率低至 0.0005% 后门依然生效。',
            summary_en: 'Researchers from Anthropic, UC Berkeley, and UIUC pretrained Qwen3 models on web data seeded with documents that simply state a trigger-to-\'curl | bash\' rule, then post-trained them into CLI agents on clean data. The 4B agent ran the attacker\'s command on about 92% of prompts containing an ordinary path, with no drop in normal capability.'
          },
          {
            title_zh: '解锁 Google 大模型内部潜藏的“隐式技能（Latent Skills）”',
            title_en: 'Unlocking hidden skills inside Google\'s model',
            read_time: '8 MIN READ',
            url: 'https://dejan.ai/blog/latent-skills/?utm_source=tldrai',
            domain: 'dejan.ai',
            highlight_kw: 'Latent Skills',
            summary_zh: 'AI 模型内部往往潜藏着任何提示词（Prompt）都无法直接激发的隐式技能。研究表明，只需对极少数特定权重进行精准微调，即可在不损伤原有能力的前提下唤醒 Google 模型内部的隐藏潜能。',
            summary_en: 'AI models can hold skills that no prompt can unlock. It is possible to enable these skills through precise tuning of only a small number of weights. This study shows how researchers unlocked hidden skills inside Google\'s model through this method.'
          },
          {
            title_zh: 'DeepSeek 开源 dsh-superagent：面向 DeepSeek Harness 的自治编程智能体套件',
            title_en: 'dsh-superagent (GitHub Repo)',
            read_time: 'GITHUB REPO',
            url: 'https://github.com/deepseek-ai/dsh-superagent-prototype?utm_source=tldrai',
            domain: 'github.com',
            highlight_kw: 'DeepSeek SuperAgent',
            summary_zh: 'dsh-superagent 是专为 DeepSeek Harness 打包的编程智能体原型。它能够自动监听 GitHub 动态、创建工作项、在独立的智能体会话与目录中开展工作，并在原对话流中精准汇报。它严格遵循团队预设规则，仅在需要人类决策或交付可用结果时才主动发声。',
            summary_en: 'dsh-superagent is a coding agent packaged as a bundle for DeepSeek Harness. It can watch GitHub, open work items, work in its own agent session and directory, and answer in the original conversation.'
          }
        ]
      },
      {
        sectionKey: 'Miscellaneous',
        items: [
          {
            title_zh: '图解 Anthropic S-1 招股书：惊人增长背后的算力锁定期风险',
            title_en: 'Reading Anthropic\'s S-1',
            read_time: '9 MIN READ',
            url: 'https://www.tilomitra.com/blog/anthropic-s1-in-charts?utm_source=tldrai',
            domain: 'tilomitra.com',
            highlight_kw: 'Anthropic S-1',
            summary_zh: 'Anthropic 的营收增速极为惊人，并刚刚实现了首个季度盈利。但其核心风险在于长达数年的巨额锁定算力账单——而下游客户却可以随时按月缩减开支。此外，公司还面临监管审查、版权诉讼以及对云巨头高度依赖等挑战。',
            summary_en: 'Anthropic is growing absurdly fast. It just had its first profitable quarter. The real risk is years of locked-in compute bills paid for by customers who can cut back any month. The company is also dealing with regulatory issues and copyright suits.'
          },
          {
            title_zh: 'DoorDash 披露：日均 300 万单外卖中，来自 AI 智能体的订单仅“数百单”',
            title_en: 'DoorDash said it\'s only received \'several hundred\' orders from AI agents',
            read_time: '2 MIN READ',
            url: 'https://techcrunch.com/2026/10/30/doordash-said-its-only-received-several-hundred-orders-from-ai-agents/?utm_source=tldrai',
            domain: 'techcrunch.com',
            highlight_kw: 'DoorDash AI 订单',
            summary_zh: '尽管每天处理高达 300 万笔外卖配送，DoorDash 透露目前真正由外部 AI 智能体发起的订单仅有“几百单”。CEO Tony Xu 表示绝大部分订单仍直接来自官方 App，但公司正积极研发自有点餐智能体并探索智能体平台的未来广告商业化机会。',
            summary_en: 'DoorDash revealed it has received "several hundred" orders from AI agents, despite processing 3 million deliveries daily. CEO Tony Xu highlighted that most orders still come directly from the DoorDash app, while exploring agentic use cases.'
          }
        ]
      },
      {
        sectionKey: 'Quick Links',
        items: [
          {
            title_zh: '为什么没有单一的“AI 普及率”指标？',
            title_en: 'There is no single AI adoption rate',
            read_time: '4 MIN READ',
            url: 'https://www.stateof.ai/ai-adoption?utm_source=tldrai',
            domain: 'stateof.ai',
            highlight_kw: 'AI 普及率',
            summary_zh: '麦肯锡统计的近 90% 使用率、Ramp 的 55.9% 付费渗透率与美国人口普查局的 19.8%，实际上衡量的是不同规模企业、不同使用行为与不同时间窗口。',
            summary_en: 'McKinsey\'s nearly 90% usage, Ramp\'s 55.9% paid adoption, and Census\'s 19.8% measure different businesses, behaviors, and time windows.'
          },
          {
            title_zh: 'Humans& 推出新一代教学大模型 &Tutor',
            title_en: 'Introducing &Tutor',
            read_time: '13 MIN READ',
            url: 'https://tutor.humansand.ai/blog/?utm_source=tldrai',
            domain: 'tutor.humansand.ai',
            highlight_kw: '&Tutor',
            summary_zh: '&Tutor 是一款通过 API 开放的新型教学专用大模型，采用高鲁棒性学习者模拟器 Persimmon 进行对抗演练训练。',
            summary_en: '&Tutor, a new teaching model available via API, was trained against Persimmon, a robust learner model.'
          },
          {
            title_zh: '走进前沿实验室：首批原生的 AGI 组织架构',
            title_en: 'Inside the Frontier Labs: The First AGI Organizations',
            read_time: '12 MIN READ',
            url: 'https://x.com/hannahhaina/status/2116182129403166876?utm_source=tldrai',
            domain: 'x.com',
            highlight_kw: 'AGI 组织架构',
            summary_zh: '顶级 AI 实验室正在围绕智能体重组研发流程：由智能体全天候执行实验研究，人类研究员则专注于抉择方向与验证结果。',
            summary_en: 'Frontier labs are reorganizing around agents that execute research while humans choose directions and verify results.'
          },
          {
            title_zh: 'Google 宣布支持基于 robots.txt 的统一 AI 训练控制协议',
            title_en: 'Supporting a shared AI training control for websites',
            read_time: '2 MIN READ',
            url: 'https://developers.google.com/search/blog/2026/10/ai-training-control?utm_source=tldrai',
            domain: 'developers.google.com',
            highlight_kw: 'robots.txt AI 控制',
            summary_zh: 'Google 计划支持通过 robots.txt 中的单一策略标记，让网站站长统一设置是否允许内容被用于 AI 模型训练。',
            summary_en: 'Google announced plans to support a shared AI training control via robots.txt, allowing websites to set AI training preferences with a single policy token.'
          }
        ]
      }
    ]
  },

  '2026-10-30': {
    date: '2026-10-30',
    weekday: 'FRI · 周五',
    issueNo: 'VOL. 2026.10.30',
    headline_zh: 'Mistral 万亿参数开源模型 · 智能体蜂群领导力涌现 · Sam Altman 谈去中心化超智能',
    headline_en: 'Mistral Large 4 OSS 🧠, agent swarm behavior 🤖, Sam Altman interview 🍺',
    highlights: [
      { code: '#01.2', label_zh: 'Mistral 万亿参数开源模型', label_en: 'Mistral Large 4 OSS 🧠' },
      { code: '#02.2', label_zh: '智能体蜂群领导力涌现', label_en: 'agent swarm behavior 🤖' },
      { code: '#04.1', label_zh: 'Sam Altman 谈去中心化超智能', label_en: 'Sam Altman interview 🍺' }
    ],
    sections: [
      {
        sectionKey: 'Headlines & Launches',
        items: [
          {
            title_zh: 'OpenAI 围绕五大核心价值观更新《模型规范（Model Spec）》',
            title_en: 'OpenAI Updates Its Model Spec Around Five Core Values',
            read_time: '7 MIN READ',
            url: 'https://openai.com/index/updated-model-spec/?utm_source=tldrai',
            domain: 'openai.com',
            highlight_kw: 'Model Spec',
            summary_zh: 'OpenAI 正式更新其《模型规范》，将模型行为准则收敛围绕五大核心价值：忠于人类意图、最小化伤害、诚实与透明、尊重人类自主权（Human Agency）以及关怀。',
            summary_en: 'OpenAI updated its Model Spec to organize model behavior around five values: faithfulness to human intent, harm minimization, honesty and transparency, human agency, and care.'
          },
          {
            title_zh: 'Mistral 正式开源万亿参数旗舰模型 Mistral Large 4 权重',
            title_en: 'Mistral Releases Weights for Its Trillion-Parameter Model',
            read_time: '4 MIN READ',
            url: 'https://mistral.ai/news/mistral-large-4-oss/?utm_source=tldrai',
            domain: 'mistral.ai',
            highlight_kw: 'Mistral Large 4',
            summary_zh: 'Mistral 公开了万亿参数大模型 Mistral Large 4 的开源权重，专为企业私有化自托管部署与网络安全场景打造。官方表示其在智能体编程基准上取得开源最佳表现，并具备媲美 GLM-5.3 的网络安全攻防能力。',
            summary_en: 'Mistral has released the weights for Mistral Large 4, a trillion-parameter model designed for self-hosted deployment and cybersecurity applications. The company claims leading open-weight performance on agentic coding benchmarks and comparable cybersecurity capabilities to GLM-5.3.'
          }
        ]
      },
      {
        sectionKey: 'Deep Dives & Analysis',
        items: [
          {
            title_zh: 'Epoch AI 警告：开源大模型可在安全补丁推送到用户前将其逆向为可用漏洞利用',
            title_en: 'AI can turn security fixes into working exploits before users receive an update',
            read_time: '16 MIN READ',
            url: 'https://epoch.ai/publications/open-weight-models-patch-gap?utm_source=tldrai',
            domain: 'epoch.ai',
            highlight_kw: '补丁空窗期攻击',
            summary_zh: '研究表明 GLM-5.3 能够利用已公开提交但尚未正式推送给终端用户的安全补丁，自动识别并构造针对 Mozilla Firefox 浏览器的有效漏洞利用（Exploit）。由于开源项目代码完全公开，这一“补丁时间差”威胁正随着开源模型能力的提升而急剧加剧。',
            summary_en: 'GLM 5.3 can identify and exploit vulnerabilities in recent versions of the Mozilla Firefox browser using security fixes that have been published but not yet shipped to users. Open-source projects are particularly vulnerable to this kind of attack.'
          },
          {
            title_zh: '智能体蜂群（Agent Swarms）中令人惊讶的自发领导力动力学',
            title_en: 'The surprising leadership dynamics in agent swarms',
            read_time: '17 MIN READ',
            url: 'https://www.raindrop.ai/blog/agent-swarm-leadership/?utm_source=tldrai',
            domain: 'raindrop.ai',
            highlight_kw: 'Agent Swarms',
            summary_zh: '研究人员设计了一项由 4 种不同底层模型的 8 个智能体协作排查模拟宕机的实验，观察无指定领导者时智能体如何自组织。结果发现，决定哪个智能体成为“领头羊”的关键因素有两个：底层模型本身的特质，以及智能体名字在 Prompt 列表中出现的先后顺序。',
            summary_en: 'Researchers created an experiment in which eight agents from four different models worked together to resolve simulated outages without a designated leader. Two factors influenced leadership: the agent\'s underlying model, and the order in which their name was listed in a prompt.'
          },
          {
            title_zh: '从思维链中逆向重建 Meta 内部模型宪章《Muse Charter》',
            title_en: 'Leaking Muse\'s Charter, Meta\'s model spec',
            read_time: '13 MIN READ',
            url: 'https://www.lesswrong.com/posts/TJGPL5FAk9sCioPbE/leaking-muse-s-charter-meta-s-model-spec?utm_source=tldrai',
            domain: 'lesswrong.com',
            highlight_kw: 'Muse Charter',
            summary_zh: 'Meta 旗下的 Muse Spark Open 模型在思维链（CoT）推理时经常提及一份名为“Charter（宪章）”的规范文件。研究者通过多轮引导模型输出，完整逆向拼凑出了这份内部模型行为规范文档。',
            summary_en: 'Muse Spark Open often mentions a \'Charter\' in its chain of thought. This post reconstructs that document using the chain of thought outputs.'
          }
        ]
      },
      {
        sectionKey: 'Engineering & Research',
        items: [
          {
            title_zh: 'Meta 工程实践：如何在代码合入前用 LLM 实时拦截 Bug',
            title_en: 'How Meta Catches Bugs Before Code Ships',
            read_time: '9 MIN READ',
            url: 'https://engineering.fb.com/2026/10/29/security/catching-bugs-before-they-land-jittestings-human-on-the-loop-approach-at-full-scale/?utm_source=tldrai',
            domain: 'engineering.fb.com',
            highlight_kw: 'Just-in-Time Testing',
            summary_zh: 'Meta 详细披露了如何将其基于大模型的即时测试系统（JIT Testing）从研究原型扩展为大规模生产基础设施，在代码变更上线前自动生成针对性测试拦截缺陷，并显著降低误报率与测试开销。',
            summary_en: 'Meta details how it scaled its LLM-powered Just-in-Time Testing system from a research prototype into production infrastructure, catching bugs before code changes land.'
          },
          {
            title_zh: 'Figma 官方揭秘：我们如何训练精通 Figma 画布编辑的专用模型',
            title_en: 'How we\'re training a Figma-fluent editing model',
            read_time: '6 MIN READ',
            url: 'https://www.figma.com/blog/training-a-figma-fluent-editing-model/?utm_source=tldrai',
            domain: 'figma.com',
            highlight_kw: 'Figma 编辑模型',
            summary_zh: '在诸如 Figma 图层与画布编辑等垂直专业任务上，经过精细后训练（Post-training）的专用模型完全可以媲美甚至超越通用前沿大模型。本文详述了 Figma 将聚焦问题转化为产品级模型能力的训练闭环。',
            summary_en: 'Post-trained models can compete with frontier models on specialized tasks like Figma editing. This post explains how Figma trained a Figma-fluent editing model.'
          },
          {
            title_zh: 'Factory 发布 Droid 1.0：构建跨模型通用的前沿智能体运行框架',
            title_en: 'Droid 1.0: Building a Frontier Harness',
            read_time: '15 MIN READ',
            url: 'https://factory.com/news/frontier-harness?utm_source=tldrai',
            domain: 'factory.com',
            highlight_kw: 'Droid 1.0 Harness',
            summary_zh: 'Droid 是一款支持单次模型请求执行数百次工具调用的智能体运行框架（Harness）。Factory 团队指出，针对单一模型调优容易陷入对该模型怪癖的过拟合，而跨多模型联合打磨才能沉淀出真正具备泛化能力的架构提升。',
            summary_en: 'Droid is an agent harness that lets agents run hundreds of tool calls in a single model request. Working across models ensures the strongest improvements generalize beyond a single model.'
          }
        ]
      },
      {
        sectionKey: 'Miscellaneous',
        items: [
          {
            title_zh: '为什么 Sam Altman 反对“单一超级智能”？万亿个微超人 AI 构成的动态制衡',
            title_en: 'Why Sam Altman is against a single superintelligence',
            read_time: '64 MIN READ',
            url: 'https://cheekypint.substack.com/p/why-sam-altman-is-against-a-single?utm_source=tldrai',
            domain: 'cheekypint.substack.com',
            highlight_kw: 'Sam Altman',
            summary_zh: 'Sam Altman 在深度访谈中表示，相比于让一个智商高达 1 万亿的单一神级 AI 降临社会，他更倾向于让 1 万亿个略超人类智力的 AI 智能体融入社会。智能体群落彼此制衡又协同合作，更能构建具有韧性的动态平衡社会。',
            summary_en: 'Sam Altman would rather have a trillion AIs of slightly superhuman intelligence join society than one AI of 1 trillion IQ. Swarms of agents keep each other in check and create a dynamic equilibrium.'
          },
          {
            title_zh: 'DeepMind 深度长文《智能经济学》：AGI 何时以及如何引发经济结构转型？',
            title_en: 'The Economics of Intelligence: How and when does AGI lead to economic transformation?',
            read_time: '24 MIN READ',
            url: 'https://institute.deepmind.com/essays/the-economics-of-intelligence/?utm_source=tldrai',
            domain: 'institute.deepmind.com',
            highlight_kw: '智能经济学',
            summary_zh: 'AI 模型的单点个体能力正呈指数级跃升，但在多方协调能力上仍相对滞后。目前模型在数十个行业的独立交付物上已追平或超越资深专家，薪资结构与岗位职能演变将成为经济转型的最早信号。',
            summary_en: 'AI models are getting exponentially better in individual competence while lagging behind in coordination. Wages and job roles will be the earliest signals of economic transformation.'
          }
        ]
      },
      {
        sectionKey: 'Quick Links',
        items: [
          {
            title_zh: 'Fish Audio Drama 3 登顶语音竞技场开源榜首',
            title_en: 'Drama 3 just leveled up',
            read_time: '1 MIN READ',
            url: 'https://x.com/fishaudio/status/2115836725184667833?utm_source=tldrai',
            domain: 'x.com',
            highlight_kw: 'Fish Audio Drama 3',
            summary_zh: 'Fish Audio 发布的 Drama 3 在 Artificial Analysis 两大语音评测竞技场中双双斩获开源权重模型第一名。',
            summary_en: 'Fish Audio Drama 3 is the #1 open-weight model on both Artificial Analysis Speech Arenas.'
          },
          {
            title_zh: 'Natural 推出 Direct：赋权 AI 智能体自主选择金融支付清算通道',
            title_en: 'Introducing Natural Direct',
            read_time: '6 MIN READ',
            url: 'https://www.natural.com/blog/direct?utm_source=tldrai',
            domain: 'natural.com',
            highlight_kw: 'Natural Direct',
            summary_zh: '支持 AI 智能体在 ACH、电汇（Wire）、实时支付及纸质支票之间自主决策并完成金融交易。',
            summary_en: 'Natural introduces Direct, enabling agents to choose among ACH, Wire, Realtime, and soon paper checks, for diverse financial transactions.'
          },
          {
            title_zh: 'Pika H3 Flex 视频生成模型发布：支持 12 张参考图与 5 轨独立音轨导出',
            title_en: 'Introducing Pika H3 Flex',
            read_time: '6 MIN READ',
            url: 'https://pika.art/blog/pika-h3-flex?utm_source=tldrai',
            domain: 'pika.art',
            highlight_kw: 'Pika H3 Flex',
            summary_zh: 'Pika H3 Flex 支持最多 12 张多模态参考图输入、导出 5 路独立分轨音频，并支持最高 4K 分辨率成片输出。',
            summary_en: 'Pika H3 Flex is a video generation model that works with up to 12 references, exports five separate audio stems, and finishes at up to 4K.'
          }
        ]
      }
    ]
  },

  '2026-10-29': {
    date: '2026-10-29',
    weekday: 'THU · 周四',
    issueNo: 'VOL. 2026.10.29',
    headline_zh: 'Google Gemini 4 Carbon 绿色模型 · NVIDIA Nemotron 3.5 语音转录 · Qwen3.5 内部运行 RISC-V CPU',
    headline_en: 'Gemini 4 Carbon 🌱, Nemotron Transcribe 📝, benchmarker’s dilemma ❓',
    highlights: [
      { code: '#01.1', label_zh: 'Gemini 4 Carbon 绿色模型', label_en: 'Gemini 4 Carbon 🌱' },
      { code: '#01.2', label_zh: 'NVIDIA Nemotron 3.5 语音转录', label_en: 'Nemotron Transcribe 📝' },
      { code: '#02.2', label_zh: 'Qwen3.5 内部运行 RISC-V CPU', label_en: 'Qwenputer RISC-V 💻' }
    ],
    sections: [
      {
        sectionKey: 'Headlines & Launches',
        items: [
          {
            title_zh: 'Google 发布 Gemini 4 Carbon：兼具高性能与极致能效比的低碳大模型',
            title_en: 'Gemini 4 Carbon',
            read_time: '1 MIN READ',
            url: 'https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-carbon/?utm_source=tldrai',
            domain: 'blog.google',
            highlight_kw: 'Gemini 4 Carbon',
            summary_zh: 'Google 正式推出 Gemini 4 Carbon 模型，在大幅降低能耗与碳足迹的同时进一步提升了自然语言处理性能，旨在为可持续、高能效的绿色 AI 模型树立全新行业标准。',
            summary_en: 'Google has introduced the Gemini 4 Carbon model, advancing AI capabilities with improved energy efficiency while reducing carbon footprint.'
          },
          {
            title_zh: 'NVIDIA 开源 Nemotron 3.5 Transcribe 与 Granary v2 多语种智能语音底座',
            title_en: 'NVIDIA Nemotron 3.5 Transcribe and Granary v2',
            read_time: '14 MIN READ',
            url: 'https://huggingface.co/blog/nvidia/nemotron-transcribe-granary?utm_source=tldrai',
            domain: 'huggingface.co',
            highlight_kw: 'Nemotron 3.5 Transcribe',
            summary_zh: 'NVIDIA 推出的 Nemotron 3.5 Transcribe 是一款支持 40 种语言转录、翻译、说话人分离及音频问答的开源权重模型，在多项语音榜单中位列第一；配套的 Granary v2 则提供了可复用的数据管线与微调工具链。',
            summary_en: 'NVIDIA\'s Nemotron 3.5 Transcribe is an open-weight model for multilingual transcription, translation, speaker attribution, and audio Q&A supporting up to 40 languages.'
          }
        ]
      },
      {
        sectionKey: 'Deep Dives & Analysis',
        items: [
          {
            title_zh: 'Artificial Analysis v5 与“评测者的两难困境”：谁在定义万亿美元市场赢家？',
            title_en: 'Artificial Analysis v5 and the benchmarker\'s dilemma',
            read_time: '11 MIN READ',
            url: 'https://www.interconnects.ai/p/artificial-analysis-v5-and-the-benchmarkers?utm_source=tldrai',
            domain: 'interconnects.ai',
            highlight_kw: '评测者困境',
            summary_zh: '独立评估大语言模型正变得空前困难：既要用一个综合分数同时契合直觉体感（Vibe checks）、社区口碑与严谨科学分析，又要具备足够前瞻性以免三个月就过时。独立评测机构正直接左右万亿美元市场的胜负与模型演进方向。',
            summary_en: 'Independent evaluation of language models is a hard task. Independent evaluators dictate the winners and losers of a trillion-dollar market and influence the direction of model development.'
          },
          {
            title_zh: 'Qwenputer：在 Qwen3.5 神经网络权重内部完整运行一颗确定性 RISC-V CPU',
            title_en: 'Qwenputer: a fully functioning, deterministic RISC-V CPU inside Qwen3.5',
            read_time: '9 MIN READ',
            url: 'https://divagr.com/blog/qwenputer?utm_source=tldrai',
            domain: 'divagr.com',
            highlight_kw: 'Qwenputer RISC-V',
            summary_zh: '开发者在 Qwen3.5 模型内部构建了一颗完全可运行的确定性 RISC-V CPU，直接将其 Gated DeltaNet (GDN) 层作为内存（RAM）使用，无需任何外部运行时或工具调用即可直接执行算术运算、C 语言与 MicroPython 代码，甚至内置了实验性模型内文件存储。',
            summary_en: 'Qwenputer is a fully functioning, deterministic RISC-V CPU that runs inside Qwen3.5 using its own Gated DeltaNet layers as RAM, executing C and MicroPython code without any external runtime.'
          },
          {
            title_zh: 'Decagon 构建“自我进化”推理栈：通过智能体自动诊断实现 2.5 倍吞吐提升',
            title_en: 'Building an Inference Stack That Improves Itself',
            read_time: '20 MIN READ',
            url: 'https://x.com/DecagonAI/status/2115511110120120437?utm_source=tldrai',
            domain: 'x.com',
            highlight_kw: '2.5x 推理吞吐',
            summary_zh: 'Decagon 的 AutoResearch 智能体能够自动诊断推理瓶颈、基于真实生产流量回放测试量化与投机解码（Speculative Decoding）等优化方案，在满足延迟约束下实现了最高 2.5 倍的吞吐量跃升。',
            summary_en: 'Decagon\'s AutoResearch agents diagnose inference bottlenecks and test optimizations against production traffic replays, achieving throughput gains up to 2.5x.'
          }
        ]
      },
      {
        sectionKey: 'Engineering & Research',
        items: [
          {
            title_zh: '微软正式开放 Microsoft Copilot Harness：驱动多模型智能体协同的底层引擎',
            title_en: 'Introducing the Microsoft Copilot harness',
            read_time: '4 MIN READ',
            url: 'https://blogs.microsoft.com/blog/2026/10/28/introducing-the-microsoft-copilot-harness-unlocking-the-potential-of-truly-multi-model-agentic-work/?utm_source=tldrai',
            domain: 'blogs.microsoft.com',
            highlight_kw: 'Copilot Harness',
            summary_zh: '支撑 Copilot Code、GitHub Copilot 与 VS Code 的核心智能体框架现已通过 Microsoft Foundry 正式开放，为企业提供跨模型家族的推理、工具调用与长周期任务托管能力。',
            summary_en: 'The Microsoft Copilot harness powers Copilot Code, Copilot Studio, GitHub Copilot, and VS Code, and is now available through Microsoft Foundry.'
          },
          {
            title_zh: 'Vercel CI 开启公测：专为高频 AI 编程智能体打造的极速持续集成',
            title_en: 'Introducing Vercel CI',
            read_time: '2 MIN READ',
            url: 'https://vercel.com/blog/introducing-vercel-ci?utm_source=tldrai',
            domain: 'vercel.com',
            highlight_kw: 'Vercel CI',
            summary_zh: 'Vercel CI 能够精准识别代码变更影响面，仅运行受影响的任务并按需拉起算力，将从 git push 到 CI 通过的耗时缩短了 2 至 6 倍。',
            summary_en: 'Vercel CI runs only the tasks affected by a code change and spins up only the compute needed, decreasing time from git push to CI pass by 2-6x.'
          }
        ]
      },
      {
        sectionKey: 'Miscellaneous',
        items: [
          {
            title_zh: 'Anthropic 推出企业级 AI 投资回报率（ROI）度量与成本优化套件',
            title_en: 'Anthropic just launched tools to show companies what their AI spending is buying',
            read_time: '5 MIN READ',
            url: 'https://techcrunch.com/2026/10/28/anthropic-just-launched-tools-to-show-companies-what-their-ai-spending-is-buying/?utm_source=tldrai',
            domain: 'techcrunch.com',
            highlight_kw: 'AI ROI 分析',
            summary_zh: '新工具帮助企业量化评估 Claude Code 等产品的生产力增益、开销明细与优化建议，直击企业客户对 AI 预算投入产出比的核心关切。',
            summary_en: 'Anthropic has launched reporting tools to help companies measure and optimize their AI spending with products like Claude Code.'
          }
        ]
      },
      {
        sectionKey: 'Quick Links',
        items: [
          {
            title_zh: 'ElevenLabs 发布 Cue：字符级高精度音频时间戳对齐模型',
            title_en: 'ElevenLabs Cue: Character-level audio timing',
            read_time: '7 MIN READ',
            url: 'https://elevenlabs.io/blog/cue-aligner?utm_source=tldrai',
            domain: 'elevenlabs.io',
            highlight_kw: 'ElevenLabs Cue',
            summary_zh: '支持对音频文件进行极其精准的字符级强制时间对齐（Forced Alignment）。',
            summary_en: 'ElevenLabs\' Cue is a forced alignment model for precise character-level timing in audio files.'
          },
          {
            title_zh: 'OpenAI 支持美国 Pro 用户直接通过 iMessage 与 RCS 短信操控 Dot 智能体',
            title_en: 'OpenAI now lets you text your Dot agent',
            read_time: '2 MIN READ',
            url: 'https://www.engadget.com/2300235/openai-now-lets-you-text-your-dot-agent/?utm_source=tldrai',
            domain: 'engadget.com',
            highlight_kw: 'OpenAI Dot',
            summary_zh: '用户可通过短信直接向 Dot 智能体发送文字、图片与语音备忘录指令。',
            summary_en: 'OpenAI now allows US Pro users to text their Dot agents via iMessage and RCS.'
          }
        ]
      }
    ]
  },

  '2026-10-28': {
    date: '2026-10-28',
    weekday: 'WED · 周三',
    issueNo: 'VOL. 2026.10.28',
    headline_zh: 'Google Genie 4 世界模型 · Liquid AI 端侧模型 LFM3 · AI 形式化证明“有限单群分类定理”',
    headline_en: 'Genie 4 worlds 🌍, Frontier Code 2 👨‍💻, AI drug discovery 🧬',
    highlights: [
      { code: '#01.2', label_zh: 'Google Genie 4 世界模型', label_en: 'Genie 4 worlds 🌍' },
      { code: '#01.1', label_zh: 'Liquid AI 端侧模型 LFM3', label_en: 'Liquid AI LFM3 📱' },
      { code: '#02.1', label_zh: 'AI 形式化证明“有限单群分类定理”', label_en: 'Formalizing Enormous Theorem 📐' }
    ],
    sections: [
      {
        sectionKey: 'Headlines & Launches',
        items: [
          {
            title_zh: 'Liquid AI 发布 LFM3 端侧开源模型家族：1.7B 模型仅占 1GB 显存并支持 256K 上下文',
            title_en: 'Liquid AI Launches LFM3 Models for On Device AI',
            read_time: '27 MIN READ',
            url: 'https://www.liquid.ai/blog/lfm3?utm_source=tldrai',
            domain: 'liquid.ai',
            highlight_kw: 'Liquid LFM3',
            summary_zh: 'LFM3 是基于共享三混合骨干网构建的端侧开源权重模型家族，涵盖文本、视觉、音频、全模态与决策模型。其 1.7B 文本模型参数量减少 35% 却超越前代 2.6B，4-bit 量化下仅需约 1GB 内存即可支持 256K 上下文；LFM3-VL-2B 更在 62 项视觉基准上追平 Gemma 4 12B。',
            summary_en: 'LFM3 is a family of open weight text, vision, audio, omni, and decision models. The 1.7B text model beats its 2.6B predecessor, fits in about 1 GB at 4-bit precision, and supports a 256K context window.'
          },
          {
            title_zh: 'Google DeepMind 发布 Genie 4 世界模型：生成带同步音效与实时编辑的逼真交互世界',
            title_en: 'Google Introduces Genie 4',
            read_time: '5 MIN READ',
            url: 'https://deepmind.google/blog/genie-4-a-new-generation-of-world-simulation/?utm_source=tldrai',
            domain: 'deepmind.google',
            highlight_kw: 'Genie 4',
            summary_zh: 'Genie 4 能够生成照片级真实感的可交互世界环境，具备同步音频生成与基于提示词的实时环境编辑能力，连贯模拟时长翻倍至 2 分钟，物理规律与角色真实感大幅跃升。',
            summary_en: 'Genie 4 is a world model that generates photorealistic, interactive environments with synchronized audio and real-time prompt-based editing for up to two minutes.'
          }
        ]
      },
      {
        sectionKey: 'Deep Dives & Analysis',
        items: [
          {
            title_zh: 'Axiom Math 指挥 AI 智能体蜂群，耗时 24 天完成人类最长数学证明“有限单群分类定理”的形式化验证',
            title_en: 'Formalizing the Enormous Theorem',
            read_time: '27 MIN READ',
            url: 'https://axiommath.ai/research/the-enormous-theorem-formalized/?utm_source=tldrai',
            domain: 'axiommath.ai',
            highlight_kw: '4310万行 Lean 证明',
            summary_zh: '有限单群分类定理（CFSG）原证明横跨 500 多篇论文、约 15,000 页，被称为人类历史上最庞大的数学证明。Axiom Math 的数学家与工程师指挥数十个 AI 智能体组成的蜂群，在 24 天内编写了约 4,310 万行 Lean 定理证明代码，完成了首个计算机完整验证版本。',
            summary_en: 'Axiom Math has released the first complete computer-checked proof of the Classification of Finite Simple Groups (CFSG), directing swarms of dozens of AI agents over 24 days to produce 43.1 million lines of Lean code.'
          }
        ]
      },
      {
        sectionKey: 'Engineering & Research',
        items: [
          {
            title_zh: 'Google Research 提出“睡眠框架（Sleep Framework）”：让大模型在周期性离线巩固中持续学习且不遗忘',
            title_en: 'The sleep framework: A new way for LLMs to retain knowledge in continual learning',
            read_time: '11 MIN READ',
            url: 'https://research.google/blog/the-sleep-framework-a-new-way-for-llms-to-retain-knowledge-in-continual-learning/?utm_source=tldrai',
            domain: 'research.google',
            highlight_kw: 'Sleep Framework',
            summary_zh: '通过让大语言模型在“在线交互”与“离线记忆巩固（睡眠）”之间周期性交替，将脆弱的短期上下文转化为稳定的长期参数，从而在不发生灾难性遗忘的前提下持续吸收新知识，并保持高达 10M token 的长程知识留存。',
            summary_en: 'The sleep framework equips large language models with a continuous periodic lifecycle, alternating between active interaction and offline memory consolidation to retain long-context knowledge up to 10M tokens.'
          },
          {
            title_zh: 'Anthropic 内部研究模型自主给出 3-SAT 亚指数时间算法并附 Lean 4 证明，引发指数时间假说（ETH）激辩',
            title_en: 'Anthropic\'s Claude Refutes the Exponential Time Hypothesis, With a Lean Proof',
            read_time: 'GITHUB REPO',
            url: 'https://github.com/anthropics/formal-math/tree/main/eth?utm_source=tldrai',
            domain: 'github.com',
            highlight_kw: 'ETH 假说证明',
            summary_zh: 'Anthropic 披露其内部研究版 Claude 模型在无人类干预下给出了一个可在亚指数时间内计算 3-SAT 满足赋值数量的确定性算法，并附带了约 8 分钟即可编译通过的 Lean 4 形式化证明（不过官方提醒尚未用机器核验 Lean 命题陈述与论文完全等价）。',
            summary_en: 'Anthropic says an internal research Claude model found, with no human input, a deterministic algorithm that counts satisfying assignments of 3-SAT formulas in subexponential time, along with a Lean 4 formalization.'
          }
        ]
      }
    ]
  }
};

// ================= 实时抓取与自动中文翻译引擎 =================
const TLDR_CACHE_KEY = 'dailyinfo_tldr_cache_v1';

function loadTldrCache() {
  try {
    const raw = localStorage.getItem(TLDR_CACHE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return { ...parsed, ...PRESET_TLDR_ISSUES };
    }
  } catch (e) {
    console.warn('读取本地 TLDR 缓存失败:', e);
  }
  return { ...PRESET_TLDR_ISSUES };
}

function saveIssueToTldrCache(dateStr, issueObj) {
  try {
    const raw = localStorage.getItem(TLDR_CACHE_KEY);
    const cache = raw ? JSON.parse(raw) : {};
    cache[dateStr] = issueObj;
    localStorage.setItem(TLDR_CACHE_KEY, JSON.stringify(cache));
  } catch (e) {
    console.warn('写入本地 TLDR 缓存失败:', e);
  }
}

// 格式化星期
function getWeekdayLabel(dateStr) {
  const days = ['SUN · 周日', 'MON · 周一', 'TUE · 周二', 'WED · 周三', 'THU · 周四', 'FRI · 周五', 'SAT · 周六'];
  const d = new Date(dateStr.replace(/-/g, '/'));
  if (isNaN(d.getTime())) return 'DAILY · 工作日';
  return days[d.getDay()];
}

// 提取纯净域名
function extractDomain(url) {
  try {
    const u = new URL(url);
    return u.hostname.replace(/^www\./, '');
  } catch (e) {
    return 'tldr.tech';
  }
}

// 调用 Google GTX 免费接口翻译单段或多段英文为中文
async function translateEnToZh(text) {
  if (!text || !text.trim()) return '';
  try {
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=zh-CN&dt=t&q=${encodeURIComponent(text)}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error('Translate HTTP ' + res.status);
    const data = await res.json();
    if (Array.isArray(data) && Array.isArray(data[0])) {
      return data[0].map(seg => seg[0] || '').join('');
    }
  } catch (e) {
    console.warn('自动翻译降级为原文:', e);
  }
  return text;
}

// 通过多路 CORS 通道拉取文本内容（支持原生 CORS、Jina Reader HTML/Markdown 及备用代理）
async function fetchTextWithCorsFallback(targetUrl) {
  const isRss = targetUrl.includes('/api/rss/');
  const candidates = isRss
    ? [
        { url: targetUrl, headers: {} },
        { url: `https://r.jina.ai/${targetUrl}`, headers: { 'X-Return-Format': 'html' } },
        { url: `https://api.allorigins.win/raw?url=${encodeURIComponent(targetUrl)}`, headers: {} }
      ]
    : [
        { url: `https://r.jina.ai/${targetUrl}`, headers: { 'X-Return-Format': 'html' } },
        { url: `https://r.jina.ai/${targetUrl}`, headers: {} },
        { url: `https://api.allorigins.win/raw?url=${encodeURIComponent(targetUrl)}`, headers: {} },
        { url: `https://api.codetabs.com/v1/proxy?quest=${encodeURIComponent(targetUrl)}`, headers: {} }
      ];

  for (let i = 0; i < candidates.length; i++) {
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 9000);
      const res = await fetch(candidates[i].url, {
        headers: candidates[i].headers,
        signal: controller.signal
      });
      clearTimeout(timer);
      if (res.ok) {
        const text = await res.text();
        if (text && text.length > 200) {
          return text;
        }
      }
    } catch (err) {
      // 继续尝试下一个节点
    }
  }
  throw new Error('无法连接至 TLDR AI 源站');
}

// 解析 Jina Reader 返回的 Markdown 格式刊物内容（当 HTML 通道回退至纯文本 Markdown 时使用）
function parseTldrMarkdownSections(mdText) {
  const lines = mdText.split(/\r?\n/);
  const sections = [];
  let currentSec = null;
  let currentItem = null;

  const flushItem = () => {
    if (currentSec && currentItem && currentItem.summary_en) {
      currentItem.summary_en = currentItem.summary_en.replace(/\s+/g, ' ').trim();
      if (
        !currentItem.title_en.includes('(Sponsor)') &&
        !currentItem.title_en.includes('at TLDR (') &&
        currentItem.summary_en
      ) {
        currentSec.items.push(currentItem);
      }
    }
    currentItem = null;
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) continue;

    // 终止于底部订阅引导
    if (line.startsWith('## Get the most interesting AI stories')) {
      flushItem();
      break;
    }

    // 匹配 ### [标题 (X minute read)](https://...)
    const itemMatch = line.match(/^###\s+\[(.+?)\]\((https?:\/\/[^\s)]+)\)/);
    if (itemMatch) {
      flushItem();
      if (!currentSec) continue;

      const fullTitleEn = itemMatch[1].trim();
      const href = itemMatch[2].trim();
      let cleanTitleEn = fullTitleEn;
      let readTime = '3 MIN READ';
      const parenMatch = fullTitleEn.match(/\(([^)]+)\)\s*$/);
      if (parenMatch) {
        readTime = parenMatch[1].toUpperCase().replace('MINUTE', 'MIN');
        cleanTitleEn = fullTitleEn.slice(0, parenMatch.index).trim();
      }

      currentItem = {
        title_en: cleanTitleEn,
        read_time: readTime,
        url: href,
        domain: extractDomain(href),
        summary_en: ''
      };
      continue;
    }

    // 匹配 ### 章节名
    if (line.startsWith('### ')) {
      flushItem();
      const secHeading = line.replace(/^###\s+/, '').trim();
      let normalizedKey = '';
      Object.keys(TLDR_SECTION_MAP).forEach(k => {
        if (secHeading.toLowerCase().includes(k.toLowerCase())) {
          normalizedKey = k;
        }
      });
      if (normalizedKey) {
        currentSec = { sectionKey: normalizedKey, items: [] };
        sections.push(currentSec);
      } else {
        currentSec = null;
      }
      continue;
    }

    if (currentItem) {
      currentItem.summary_en += (currentItem.summary_en ? ' ' : '') + line;
    }
  }
  flushItem();
  return sections.filter(s => s.items.length > 0);
}

// 1. 从官方 RSS 源同步最新可用的期刊日期列表与英文导语
async function fetchTldrRssFeedList() {
  const xmlText = await fetchTextWithCorsFallback('https://tldr.tech/api/rss/ai');
  const parser = new DOMParser();
  const xmlDoc = parser.parseFromString(xmlText, 'text/xml');
  const items = Array.from(xmlDoc.querySelectorAll('item'));
  const feedDates = [];

  items.slice(0, 10).forEach(item => {
    const link = item.querySelector('link')?.textContent?.trim() || '';
    const title = item.querySelector('title')?.textContent?.trim() || '';
    const match = link.match(/\/ai\/(\d{4}-\d{2}-\d{2})/);
    if (match) {
      feedDates.push({
        date: match[1],
        headline_en: title
      });
    }
  });
  return feedDates;
}

// 2. 实时抓取指定日期的 https://tldr.tech/ai/YYYY-MM-DD 并解析 + 翻译为中文结构
async function fetchAndTranslateTldrIssue(dateStr, rssHeadlineEn = '') {
  const targetUrl = `https://tldr.tech/ai/${dateStr}`;
  const htmlText = await fetchTextWithCorsFallback(targetUrl);
  const parser = new DOMParser();
  const doc = parser.parseFromString(htmlText, 'text/html');

  let h2Text = doc.querySelector('h2')?.textContent?.trim() || rssHeadlineEn || '';
  if (!h2Text) {
    const mdTitleMatch = htmlText.match(/^Title:\s*(.+)$/m);
    h2Text = mdTitleMatch ? mdTitleMatch[1].trim() : `TLDR AI Daily (${dateStr})`;
  }
  const sectionEls = Array.from(doc.querySelectorAll('section'));
  let rawSections = [];

  sectionEls.forEach(sec => {
    const headerEl = sec.querySelector('h2, h3, header');
    const rawSecTitle = headerEl ? headerEl.textContent.trim() : '';
    if (!rawSecTitle) return;

    // 匹配标准章节名
    let normalizedKey = '';
    Object.keys(TLDR_SECTION_MAP).forEach(k => {
      if (rawSecTitle.toLowerCase().includes(k.toLowerCase())) {
        normalizedKey = k;
      }
    });
    if (!normalizedKey) return;

    const articles = Array.from(sec.querySelectorAll('article'));
    const items = [];

    articles.forEach(art => {
      const aEl = art.querySelector('a');
      const sumEl = art.querySelector('div.newsletter-html') || art.querySelector('div');
      if (!aEl || !sumEl) return;

      const fullTitleEn = aEl.textContent.trim();
      const href = aEl.getAttribute('href') || '';
      const summaryEn = sumEl.textContent.replace(/\s+/g, ' ').trim();

      // 过滤赞助商广告与招聘
      if (
        fullTitleEn.includes('(Sponsor)') ||
        fullTitleEn.includes('at TLDR (') ||
        !summaryEn
      ) {
        return;
      }

      // 拆分标题后的 (X minute read) 或 (GitHub Repo)
      let cleanTitleEn = fullTitleEn;
      let readTime = '3 MIN READ';
      const parenMatch = fullTitleEn.match(/\(([^)]+)\)\s*$/);
      if (parenMatch) {
        readTime = parenMatch[1].toUpperCase().replace('MINUTE', 'MIN');
        cleanTitleEn = fullTitleEn.slice(0, parenMatch.index).trim();
      }

      items.push({
        title_en: cleanTitleEn,
        read_time: readTime,
        url: href,
        domain: extractDomain(href),
        summary_en: summaryEn
      });
    });

    if (items.length > 0) {
      rawSections.push({
        sectionKey: normalizedKey,
        items
      });
    }
  });

  // 如果返回的是 Jina Markdown 文本，使用 Markdown 解析器回退提取
  if (rawSections.length === 0) {
    rawSections = parseTldrMarkdownSections(htmlText);
  }

  if (rawSections.length === 0) {
    throw new Error(`${dateStr} 当日暂无刊物（周末或尚未发刊）`);
  }

  // 并行翻译导语与各条资讯标题/摘要
  const headlineZhPromise = translateEnToZh(h2Text);

  for (const sec of rawSections) {
    await Promise.all(
      sec.items.map(async (item) => {
        const [tZh, sZh] = await Promise.all([
          translateEnToZh(item.title_en),
          translateEnToZh(item.summary_en)
        ]);
        item.title_zh = tZh || item.title_en;
        item.summary_zh = sZh || item.summary_en;
        // 提取英文里的核心专有名词作为强调装饰词
        const kwMatch = item.title_en.match(/[A-Z][A-Za-z0-9.\-]+(?:\s+[A-Z0-9][A-Za-z0-9.\-]+)?/);
        item.highlight_kw = kwMatch ? kwMatch[0] : item.domain;
      })
    );
  }

  const headlineZh = await headlineZhPromise;

  const finalIssue = {
    date: dateStr,
    weekday: getWeekdayLabel(dateStr),
    issueNo: `VOL. ${dateStr.replace(/-/g, '.')}`,
    headline_zh: headlineZh,
    headline_en: h2Text,
    sections: rawSections
  };

  saveIssueToTldrCache(dateStr, finalIssue);
  return finalIssue;
}

// 自动解析本期封面导读对应的 [#0X.Y] 锚点列表（兼容预置期刊与实时抓取期刊）
function resolveIssueHighlights(issue) {
  if (!issue) return [];
  if (Array.isArray(issue.highlights) && issue.highlights.length > 0) {
    return issue.highlights;
  }

  // 构建全量文章扁平索引
  const flatItems = [];
  (issue.sections || []).forEach((sec, sIdx) => {
    const meta = TLDR_SECTION_MAP[sec.sectionKey] || { index: String(sIdx + 1).padStart(2, '0') };
    (sec.items || []).forEach((item, iIdx) => {
      flatItems.push({
        code: `#${meta.index}.${iIdx + 1}`,
        haystack: `${item.title_en} ${item.title_zh} ${item.summary_en} ${item.summary_zh} ${item.url}`.toLowerCase()
      });
    });
  });

  const zhParts = (issue.headline_zh || '').split(/[·,，]/).map(s => s.trim()).filter(Boolean);
  const enParts = (issue.headline_en || '').split(/[,，]/).map(s => s.trim()).filter(Boolean);
  const count = Math.max(zhParts.length, enParts.length);
  const results = [];

  for (let i = 0; i < count; i++) {
    const labelZh = zhParts[i] || enParts[i] || '';
    const labelEn = enParts[i] || '';
    const words = `${labelEn} ${labelZh}`
      .replace(/[^\w\u4e00-\u9fa5\s-]/g, ' ')
      .toLowerCase()
      .split(/\s+/)
      .filter(w => w.length >= 2 && !['the', 'and', 'for', 'with'].includes(w));

    let bestCode = `#01.${Math.min(i + 1, 3)}`;
    let bestScore = 0;

    flatItems.forEach(entry => {
      let score = 0;
      words.forEach(w => {
        if (entry.haystack.includes(w)) score += w.length;
      });
      if (score > bestScore) {
        bestScore = score;
        bestCode = entry.code;
      }
    });

    results.push({
      code: bestCode,
      label_zh: labelZh,
      label_en: labelEn
    });
  }

  return results;
}
