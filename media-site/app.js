(() => {
  const body = document.body;
  const root = document.documentElement;
  const menuButton = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('#primary-nav');
  const themeButton = document.querySelector('#theme-toggle');
  const languageButton = document.querySelector('#language-toggle');
  const themeLabel = themeButton?.querySelector('.theme-label');
  const themeIcon = themeButton?.querySelector('.utility-icon');
  const languageLabel = languageButton?.querySelector('.language-label');

  const copy = {
    '一次创作，': 'Create once,',
    '同步 16 个平台。': 'reach 16 platforms.',
    '一处管理国内外多账号，AI 自动适配并分发。': 'Manage every social channel locally. Adapt & publish with AI.',
    '▶ 在线体验': '▶ Try live',
    '0 元起 · 无需绑卡 · 支持 Windows / Mac': 'From $0 · No card required · Windows & Mac',
    '16 平台': '16 platforms',
    '国内与海外': 'CN & Global',
    '自动保活': 'Keep-alive',
    '减少扫码掉线': 'Stay signed in',
    '本地优先': 'Local-first',
    '数据留本机': 'On-device data',
    '本机引擎就绪': 'Local engine ready',
    '跨平台一键分发': 'One-click multi-publish',
    '运行正常': 'Healthy',
    '在线账号': 'Online accounts',
    '本地素材': 'Local assets',
    '同步目标矩阵': 'Sync targets',
    '体验全部': 'Try live demo',
    '小红书种草号': 'Xiaohongshu',
    '已改写图文笔记': 'Adapted lifestyle note',
    '已同步': 'Synced',
    '@hiitun_daily · 配图帖': '@hiitun_daily · Carousel',
    '@hiitun_matrix · 英文短推': '@hiitun_matrix · Concise post',
    '多端 AI 改写': 'Multi-tone AI',
    '自动适配三端风格。': 'Auto-fit every feed.',
    '在线试玩': 'Try live',
    '数据存本机': 'Stored on device',
    '按次适配平台': 'Pay per run',
    '传统手动切号': 'Manual switching',
    '~45 分钟/次': '~45 min / post',
    '多标签切号，频繁掉线扫码': 'Browser tab chaos & frequent QR re-logins',
    '手改 6 遍口吻与排版': 'Rewriting copy & tags 6 times by hand',
    '草稿素材散落各处': 'Assets scattered across folders & chats',
    'HIITUN 工作台': 'HIITUN Matrix',
    '~3 分钟/次': '~3 min / post',
    '最高 999 账号独立隔离保活': 'Up to 999 isolated keep-alive accounts',
    '50 账号独立隔离保活': 'Up to 999 isolated keep-alive accounts',
    'AI 一键适配多平台口吻': 'One-click AI adaptation per channel',
    '手动与自动队列隔离分发': 'Separate manual & auto publishing queues',
    '在线体验，': 'Try it live,',
    '先试再下载。': 'before downloading.',
    '点击标签与账号，试玩核心流程。': 'Click tabs and accounts to test the workflow.',
    '16 平台协同': '16 channels',
    '自动运营': 'AI Automation',
    '手动运营': 'Manual Publish',
    '账号管理': 'Account Matrix',
    '下载桌面端': 'Download app',
    '下载完整版 v0.1.40 ↓': 'Download v0.1.40 ↓',
    'AI 一键分发': 'AI Automation',
    'AI 自动运营': 'AI Automation',
    '手动一键分发': 'Manual Publish',
    '账号保活矩阵': 'Account Matrix',
    '本地素材库': 'Local Assets',
    '交互体验版': 'Live sandbox',
    '支持点击上方标签试玩': 'Click tabs above to try live',
    '三大优势，': 'Three edges,',
    '省时省心。': 'save hours daily.',
    '少切换，多产出。': 'Fewer switches, more output.',
    '多号隔离保活': 'Isolated keep-alive',
    '独立环境运行，定期巡检减少扫码。': 'Run multiple accounts per platform without constant re-login.',
    '免费开放 · 最高 999 个': 'Free · Up to 999 accounts',
    '最多 50 个账号': 'Free · Up to 999 accounts',
    '手动 + 自动双轨': 'Manual + AI dual track',
    '手动勾选同步发，AI 队列按期自动跑。': 'One-click manual batch publish or scheduled AI queues.',
    '图文 · 视频 · 纯文本': 'Images · Video · Text',
    '国内出海一屏管': 'CN & Global in one',
    '覆盖国内 9 平台与全球 7 大平台。': '9 Chinese platforms + 7 global platforms under one UI.',
    '覆盖国内 10 平台与全球 6 大平台。': '9 Chinese platforms + 7 global platforms under one UI.',
    '9 个平台': '9 platforms',
    '7 个平台': '7 platforms',
    '使用指南': 'Guides',
    '使用指南与': 'Guides &',
    '实战教程': 'tutorials',
    '查看全部指南': 'View all guides',
    '多平台一键同步发布': 'Multi-platform sync guide',
    '小红书、抖音、视频号、公众号与 X/IG/YouTube 高效分发实操。': 'Cross-post efficiently across Xiaohongshu, Douyin, WeChat, X, IG & YouTube.',
    '多账号隔离防关联原理': 'Multi-account isolation',
    '独立浏览器环境、代理绑定与后台保活，告别频繁扫码掉线。': 'Persistent isolated profiles, proxy binding & keep-alive sessions.',
    '接入 DeepSeek / Ollama': 'BYOK DeepSeek & Ollama',
    '零积分消耗配置自有 AI API Key，本地安全保存、按需改写。': 'Connect your own OpenAI-compatible AI key with zero credits.',
    '阅读教程 →': 'Read guide →',
    '更新日志': 'Changelog',
    '热门教程': 'Popular guides',
    '多平台同步发布教程': 'Cross-posting guide',
    '多账号隔离防关联': 'Account isolation guide',
    '联系与隐私': 'Contact & Legal',
    '服务条款（中文）': 'Terms of Service (Chinese)',
    '隐私政策（中文）': 'Privacy Policy (Chinese)',
    '共 16 个平台': '16 channels total',
    '数据留在': 'Your data stays',
    '你自己的设备。': 'on your device.',
    '草稿与素材存本机，按需连接平台。': 'Drafts stay local; connect only when you act.',
    '隐私政策': 'Privacy Policy',
    '草稿、素材与配置留在本机。': 'Drafts, media & profiles stay on-device.',
    '仅在你发布时连接目标平台。': 'Connects to platforms only when you publish.',
    '自选 AI': 'Your AI choice',
    '仅发送至你选择的 AI 服务商。': 'Requests go only to your chosen provider.',
    '账号与订阅信息按隐私政策处理。': 'Accounts and billing follow the Privacy Policy.',
    'v0.1.40：支持第三方 AI API 自有 Key、侧边栏支持作者入口、Instagram 登录发布与手自动队列隔离。': 'v0.1.40 adds free BYOK AI API support, sidebar Support button, Instagram publishing, and isolated queues.',
    '3 分钟发完 16 个平台。': 'Reach 16 platforms in 3 minutes.',
    '0 元免费体验版起，即下即用。': 'Start free with $0 Explore plan. Ready on Windows & Mac.',
    '☕ 支持作者': '☕ Support',
    '推荐当前设备': 'Recommended',
    '免费下载桌面端': 'Download desktop app',
    '登录 / 管理订阅': 'Log in / Manage plan',
    '下载桌面端体验全部功能': 'Download desktop app for all features',
    'AI 积分': 'AI points',
    '文本生成按次扣除': 'Pay per text request',
    '登录一次，': 'Sign in once,',
    '账号与发布': 'Accounts & publishing',
    '首页': 'Home',
    '发布记录': 'Publishing history',
    '设置': 'Settings',
    '12 个账号': '12 accounts',
    '周一运营贴 · X': 'Monday post · X',
    '产品更新 · Instagram': 'Product update · Instagram',
    '连接账号，选择运营配置。': 'Connect accounts and choose a workspace profile.',
    'Windows 和 Mac Apple 芯片版已优化浅色主题对比度、隔离手动与自动发布队列并支持清空全部日志，新增 Instagram 登录与发布支持。': 'Windows and Mac Apple Silicon now feature refined light-theme contrast, isolated manual/automation queues, clear-all-logs, and Instagram sign-in and publishing.',
    '百度网盘（国内分流下载）': 'Baidu Netdisk (China Mirror)',
    '内含 Windows x64 与 Mac Apple 芯片版 v0.1.33 安装包，适合国内网络下载': 'Includes Windows x64 and Mac Apple Silicon v0.1.33 installers for faster downloads in mainland China',
    '提取码：jndf': 'Code: jndf',
    '前往百度网盘': 'Open Baidu Netdisk',
    'AI 文本按积分使用': 'Use AI text generation with points',
    '界面预览 · 示例数据': 'Interface preview · Sample data',
    '限时 5 折开启。': '50% off for a limited time.',
    '体验版免费起；标准版订阅与永久版限时 5 折。': 'Start free; Standard & Lifetime Pro are both 50% off.',
    '限时 5 折': '50% OFF',
    '美元 · 按月订阅（5 折活动价）': 'USD · billed monthly (50% off promo)',
    '立即 5 折订阅': 'Subscribe at 50% off',
    '限时 5 折 · 永久买断': '50% OFF · Lifetime',
    '美元 · 一次付款（5 折活动价）': 'USD · one-time payment (50% off promo)',
    '立即 5 折买断': 'Get Lifetime 50% off',
    'Mac 首次打开如提示“未验证开发者”：右键 App 选择「打开」，或在「系统设置 → 隐私与安全性」点击「仍要打开」。': 'First launch on Mac: if macOS prompts about an unidentified developer, right-click the app and choose "Open", or click "Open Anyway" in System Settings → Privacy & Security.',
    '付款方式': 'Payment methods',
    '微信支付': 'WeChat Pay',
    '支付宝': 'Alipay',
    '可用方式因地区和购买类型而异，请以结账页显示为准。': 'Available options vary by region and purchase type. Check the options shown at checkout.',
    'AI 文本每次成功生成或改写扣 1 积分。': 'AI text generation or rewriting costs 1 point per successful request.',
    "免费起步": "Free to start",
    "免费开始，按需升级。": "Start free and upgrade when you need to.",
    "0 元": "Free",
    "初始 0 积分": "Starts with 0 points",
    "下载体验版": "Download the free app",
    "/ 永久": "/ lifetime",
    "美元 · 一次付款": "USD · one-time payment",
    "购买专业版": "Buy Pro",
    "每个成功付款周期赠 500 积分": "500 points per paid billing cycle",
    "一次赠 3,000 积分": "3,000 points with purchase",
    "登录后购买会员，权益自动同步到桌面软件。积分包可在客户端购买，每 1 美元兑换 1,000 积分。": "Sign in to buy a membership and sync it to the desktop app. Buy 1,000 points for $1 in the app.",
    "体验版支持 3 个平台账号和 1 个配置。标准版和专业版均支持 50 个平台账号和 8 个配置。": "Free supports 3 accounts and 1 configuration. Standard and Pro each support 50 accounts and 8 configurations.",
    "使用 AI 如何计费？": "How is AI usage billed?",
    "内置 AI 每次成功生成或改写扣 1 积分。使用自有 API 时，费用由你向所选提供商支付。": "Built-in AI costs 1 point per successful generation or rewrite. For your own API, you pay the provider directly.",

    "客户端下载": "Downloads",
    "下载 HIITUN": "Download HIITUN",
    "新版加入搜狐关注流登录与发布，并在积分购买区展示付款方式。": "This update adds Sohu Follow sign-in and publishing and lists payment methods for points purchases.",
    "Apple 芯片": "Apple Silicon",
    "Intel 芯片": "Intel Mac",
    "下载 Windows": "Download for Windows",
    "下载 Mac Apple 芯片版": "Download for Apple Silicon",
    "下载 Mac Intel 版": "Download for Intel Mac",
    "在 Mac 的「关于本机」查看芯片型号。Mac 安装包目前未通过 Apple 签名和公证。": "Find your chip type in About This Mac. The Mac installers are currently unsigned and not notarized.",

    '跳转到主要内容': 'Skip to main content',
    '多账号运营': 'Multi-Account Operations',
    '产品能力': 'Features',
    '软件界面': 'Software interface',
    '平台支持': 'Platform support',
    '使用流程': 'How It Works',
    '数据与隐私': 'Data & Privacy',
    '免费与支持': 'Free & Support',
    '账号与平台': 'Accounts & platforms',
    '登录': 'Log in',
    '让多平台运营，': 'Bring all your social channels',
    '回到一张清晰的工作台。': 'into one clear workspace.',
    '登录一个 HIITUN 账号，连接多平台账号；用 AI 自动准备内容、安排运营任务，再按平台规则确认或自动发布。HIITUN 为创作者和小型团队提供一套本地优先的桌面运营工具。': 'Sign in with one HIITUN account and connect multiple platforms. Use AI to prepare content and schedule operations, then confirm or automate publishing according to each platform. HIITUN is a local-first desktop workspace for creators and small teams.',
    '查看核心能力': 'Explore core capabilities',
    '查看软件界面': 'View software interface',
    '查看订阅方案': 'View plans',
    '查看平台与方案': 'View platforms and plans',
    '一个账号，': 'One account,',
    '管理所有平台。': 'manage every platform.',
    '登录一次，连接中国和全球平台。用 AI 生成内容、安排任务并发布，少切换，更多产出。': 'Sign in once, connect Chinese and global platforms, and use AI to create and publish with fewer switches.',
    '中国与全球平台': 'Chinese and global platforms',
    '内容生成与发布': 'Content generation and publishing',
    '三档计划，随时升级': 'Three plans, upgrade anytime',
    '登录一次，管理日常运营': 'One sign-in for daily operations',
    '16 个平台': '16 platforms',
    '月付计划': 'Monthly plans',
    '下载软件': 'Download the app',
    '百度网盘 · 提取码': 'Baidu Netdisk · Code',
    '账号额度随计划提升': 'Account limits scale with your plan',
    '本机': 'On-device',
    '草稿、素材与任务本地保存': 'Drafts, assets, and tasks stay local',
    '自选': 'Your choice',
    '连接你自己的 AI API': 'Connect your own AI API',
    '本机工作区': 'Local workspace',
    '账号工作台': 'Account workspace',
    '本地数据': 'Local data',
    '已连接账号': 'Connected accounts',
    '运营配置': 'Workspace profiles',
    '本地草稿': 'Local drafts',
    '保存在此设备': 'Saved on this device',
    '账号概览': 'Account overview',
    '查看全部': 'View all',
    '品牌频道': 'Brand channel',
    '创作者主页': 'Creator profile',
    '产品动态': 'Product updates',
    '账号配置 01': 'Profile 01',
    '账号配置 02': 'Profile 02',
    '已连接': 'Connected',
    '从草稿开始': 'Start with a draft',
    '把想法和素材放在一起，编辑完成后再发布。': 'Keep ideas and assets together, then publish when your content is ready.',
    '打开本地草稿': 'Open local drafts',
    '界面示意 · 示例数据': 'Interface preview · Sample data',
    '本地优先': 'Local-first',
    '你的内容留在自己的设备': 'Your content stays on your device',
    '自配 AI API': 'Your own AI API',
    '模型与用量由你选择': 'Choose your model and usage',
    '向下了解 HIITUN': 'Explore HIITUN',
    '一个工作区，照看日常运营里的关键环节': 'One workspace for the essentials of your daily operations',
    'THE SOFTWARE INTERFACE': 'THE SOFTWARE INTERFACE',
    'PLATFORM COVERAGE': 'PLATFORM COVERAGE',
    '一处连接。': 'in one workspace.',
    '16 个平台，统一账号状态与发布流程。': '16 platforms, one view of account status and publishing.',
    '具体能力以平台授权为准。': 'Available capabilities depend on platform authorization.',
    '运营全流程。': 'the full workflow.',
    '账号、AI 任务、发布队列，都在软件里。': 'Accounts, AI tasks, and publishing queues in one app.',
    '三步，': 'Three steps,',
    '开始运营。': 'to get started.',
    '连接账号、准备内容、确认发布。': 'Connect accounts, prepare content, confirm publishing.',
    '计划决定额度': 'Limits follow your plan',
    '整理内容，需要时接入 AI。': 'Organize content, add AI when needed.',
    '本地保存': 'Stored locally',
    '检查账号，一键确认发布。': 'Check accounts, confirm publishing.',
    '由你确认': 'You confirm',
    '内容留在': 'Your content stays',
    '草稿和素材本地保存，只有在你操作时才连接平台或 AI。': 'Drafts and assets stay local; platforms and AI connect when you act.',
    '草稿、素材与配置保存在本机。': 'Drafts, assets, and settings stay on-device.',
    '按你的操作连接平台。': 'Connect platforms when you act.',
    'AI 只发送到你选择的服务商。': 'AI requests go only to your chosen provider.',
    '账号、订阅和网站日志按隐私政策处理。': 'Accounts, subscriptions, and website logs follow the Privacy Policy.',
    '选一个计划，': 'Choose a plan,',
    '马上开始。': 'and start today.',
    '按账号规模选择，月付，随时升级。': 'Choose by account volume. Pay monthly and upgrade anytime.',
    '适合个人创作者。': 'For individual creators.',
    '适合稳定运营。': 'For consistent operations.',
    '适合团队与矩阵运营。': 'For teams and media matrices.',
    '开始订阅': 'Start subscription',
    '月付订阅，登录后安全结账；会员权益自动同步到桌面软件。': 'Pay monthly, check out securely after sign-in, and keep membership synced with the desktop app.',
    '计划、AI 和数据，快速了解。': 'Plans, AI, and data at a glance.',
    '区别在账号和配置额度：体验版 10/2，标准版 20/4，专业版 50/8。': 'Plans differ by account and profile limits: Explore 10/2, Standard 20/4, and Pro 50/8.',
    '不包含。AI 服务费用由你直接支付给所选提供商。': 'No. Pay your selected AI provider directly.',
    '草稿和素材保存在本机，操作时才连接平台或 AI。账号与订阅信息按隐私政策处理。': 'Drafts and assets stay on-device; platforms and AI connect when you act. Account and subscription data follow the Privacy Policy.',
    '点击“登录”，使用桌面软件注册的 HIITUN 账号邮箱和密码登录。': 'Select “Log in” and use the HIITUN account email and password from the desktop app.',
    '多平台运营，集中完成。': 'Multi-platform operations, together.',
    '中国与全球平台，': 'Chinese and global platforms,',
    '都在一个工作区里。': 'in one workspace.',
    '登录 HIITUN 后连接你拥有的账号。平台 Logo 和名称与桌面软件保持一致，具体接入与发布能力以平台授权为准。': 'Connect your accounts after signing in to HIITUN. Platform logos and names match the desktop app; available connections and publishing depend on platform authorization.',
    '中国平台': 'Chinese platforms',
    '全球平台': 'Global platforms',
    '10 个平台': '10 platforms',
    '6 个平台': '6 platforms',
    '平台接入和发布能力以软件内实际授权与平台规则为准。': 'Connections and publishing depend on in-app authorization and each platform’s rules.',
    '平台、账号与 AI 发布，': 'Platforms, accounts, and AI publishing,',
    '直接在软件里完成。': 'done directly in the app.',
    '登录一次后，在同一工作台管理多平台账号、配置 AI 自动运营任务，并查看发布状态。': 'Sign in once to manage multiple platforms, configure AI operations, and monitor publishing from one workspace.',
    '平台 / 账号运营': 'Platform / account operations',
    'AI 内容发布': 'AI content publishing',
    '平台账号': 'Platform accounts',
    '正常连接': 'Healthy connections',
    '待处理': 'Needs attention',
    '+ 接入账号': '+ Connect account',
    '6 个平台': '6 platforms',
    '最近检查 2 分钟前': 'Checked 2 minutes ago',
    '需要重新登录': 'Needs sign-in',
    '已接入的平台': 'Connected platforms',
    '平台 / 账号': 'Platform / account',
    '状态': 'Status',
    '操作': 'Action',
    '正常': 'Healthy',
    '查看': 'View',
    'AI 自动运营': 'AI automation',
    '运行中': 'Running',
    '今日任务 03': '03 tasks today',
    '自动发布队列': 'Automated publishing queue',
    '今日已发布': 'Published today',
    '平台适配': 'Platform adaptation',
    '已完成': 'Completed',
    '排队中': 'Queued',
    '发布队列': 'Publishing queue',
    '查看任务': 'View tasks',
    '登录后使用完整功能': 'Sign in to use all features',
    '软件导航': 'Software navigation',
    '软件界面预览，示例数据': 'Software interface preview, sample data',
    'AI 自动运营界面预览': 'AI automation interface preview',
    '账号管理': 'Account management',
    '内容草稿': 'Content drafts',
    '素材整理': 'Asset library',
    '手动发布': 'Manual publishing',
    '先看三项核心能力，': 'Start with the three core capabilities,',
    '再决定如何开始。': 'then choose how to begin.',
    '从多账号接入到 AI 内容运营，再到透明的订阅计划，HIITUN 把每天最重要的动作放在一个入口。': 'From multi-account access to AI content operations and clear subscription plans, HIITUN puts the actions that matter most in one place.',
    '多账号多平台管理': 'Manage multiple accounts and platforms',
    '一个工作台连接 X、Facebook、Instagram、YouTube、TikTok、Telegram 等平台账号，集中查看状态和运营配置。': 'Connect accounts across X, Facebook, Instagram, YouTube, TikTok, Telegram, and more in one workspace. Check status and workspace profiles in one place.',
    '查看账号与平台': 'See accounts and platforms',
    '账号状态': 'Account status',
    '独立登录环境': 'Separate login environments',
    '运营配置': 'Workspace profiles',
    'AI 自动内容运营、自动发布': 'AI content operations and automated publishing',
    '用 AI 生成和复盘内容，编排日常运营任务，并按平台能力和账号授权执行自动发布；你可以随时检查和调整。': 'Generate and review content with AI, orchestrate daily operations, and automate publishing within each platform’s capabilities and your account permissions. You can review and adjust at any time.',
    '内容生成': 'Content generation',
    '任务编排': 'Task orchestration',
    '自动发布': 'Automated publishing',
    '查看运营流程': 'See the workflow',
    '订阅计划，按规模选择': 'Subscription plans for your scale',
    '体验版、标准版和专业版按月提供清晰额度，适合从个人创作者到工作室的不同运营规模。': 'Explore, Standard, and Pro plans provide clear monthly limits for everyone from independent creators to studios.',
    '每月': 'per month',
    '查看订阅计划': 'See subscription plans',
    '登录多账号，': 'Sign in to multiple accounts,',
    '一处管理多平台运营。': 'then run every platform from one place.',
    '同一个 HIITUN 账号可在网站与桌面软件使用。登录后，按平台连接多个账号、查看状态、准备内容并确认发布。': 'Use the same HIITUN account on the website and desktop app. After signing in, connect multiple accounts by platform, check their status, prepare content, and confirm each post.',
    '一个账号，网站和软件通用': 'One account for the website and desktop app',
    '立即登录': 'Log in now',
    '账号已连接': 'Account connected',
    '你的 HIITUN 账号': 'Your HIITUN account',
    '会员权益与桌面软件保持一致': 'Membership stays in sync with the desktop app',
    '邮箱 + 密码': 'Email + password',
    '安全连接': 'Secure connection',
    '使用桌面软件注册的邮箱和密码登录网站；账号身份与会员状态从同一账户服务读取。': 'Sign in with the email and password registered in the desktop app. Your identity and membership status come from the same account service.',
    '多平台账号，集中运营': 'Manage multiple platforms in one place',
    '6+ 平台': '6+ platforms',
    '多平台运营示意': 'Multi-platform operations preview',
    '在同一个工作台连接多个平台账号，按平台调整内容，查看连接状态，再由你确认发布。': 'Connect multiple platform accounts in one workspace, adapt content for each platform, check connection status, and confirm before publishing.',
    '连接账号': 'Connect accounts',
    '适配内容': 'Adapt content',
    '确认发布': 'Confirm publishing',
    '把散落的运营步骤，': 'Bring scattered workflows',
    '收拢到熟悉的节奏里。': 'into a clear, familiar rhythm.',
    '从账号状态到内容草稿，把重复切换变成一套可管理的日常流程。你仍然掌握每一步的编辑与发布。': 'Turn constant context switching into a manageable routine, from account status to content drafts. You stay in control of every edit and post.',
    '多平台账号，统一查看': 'Manage multiple platform accounts in one place',
    '按订阅额度管理平台账号与运营配置，在一个工作区掌握账号连接状态。': 'Manage platform accounts and workspace profiles within your plan, and check connection status from one workspace.',
    '最多 10 / 20 / 50 个账号 · 2 / 4 / 8 个运营配置': 'Up to 10 / 20 / 50 accounts · 2 / 4 / 8 workspace profiles',
    '草稿和素材，在本机整理': 'Organize drafts and assets locally',
    '为创作过程保留自己的文件与上下文，按需要归档和复用。': 'Keep your files and context close to your creative work, ready to organize and reuse.',
    '编辑完成，由你确认发布': 'Review and publish on your terms',
    '在工作台准备内容并检查账号；你决定何时发布以及发到哪里。': 'Prepare content and check accounts in your workspace. You decide when and where to publish.',
    '内容草稿': 'Content draft',
    '连接你选择的 AI 服务': 'Connect the AI service you choose',
    '使用你自己配置的 AI API。服务商、模型和用量由你选择，AI 服务费用由你与对应提供商结算。': 'Use your own AI API. Choose the provider, model, and usage level; AI service fees are paid directly to your provider.',
    'HIITUN 订阅不包含第三方 AI API 用量费用': 'HIITUN plans do not include third-party AI API usage fees',
    '内容运营日常。': 'content operations.',
    '三步，开始你的': 'Three steps to start your',
    'HIITUN 是安装在你设备上的桌面软件。账号接入、内容准备和发布确认，都由你控制。': 'HIITUN is desktop software installed on your device. You control account connections, content preparation, and publishing.',
    '连接账号': 'Connect accounts',
    '按你的工作方式添加社媒账号，选择对应的运营配置。': 'Add social accounts to fit your workflow and choose a workspace profile for each.',
    '账号与配置额度随计划变化': 'Account and profile limits depend on your plan',
    '准备内容': 'Prepare content',
    '在本机整理草稿与素材；需要 AI 辅助时，连接你自己的 API。': 'Organize drafts and assets locally. Connect your own API when you want AI assistance.',
    '数据保存在你的设备': 'Data stays on your device',
    '检查并发布': 'Review and publish',
    '按平台需要调整内容，检查目标账号，再由你确认发布。': 'Adapt content for each platform, check the target account, and confirm before publishing.',
    '发布行为由你发起': 'You initiate each post',
    '创作资料留在': 'Your creative work stays',
    '你自己的设备。': 'on your own device.',
    'HIITUN 将日常工作数据保存在本机。只有当你执行相应操作时，软件才会把必要信息发送给你选择的社媒平台或 AI 服务提供商。': 'HIITUN stores everyday work data locally. The software sends necessary information to your chosen social platform or AI provider only when you take the corresponding action.',
    '阅读隐私政策': 'Read the Privacy Policy',
    '本地保存': 'Stored locally',
    '草稿、素材、任务、社媒授权与配置保存在你的设备。': 'Drafts, assets, tasks, social authorizations, and settings stay on your device.',
    '按操作发送': 'Sent when you act',
    '连接账号或发布内容时，按你的操作与平台交互。': 'The software interacts with a platform when you connect an account or publish content.',
    '使用自选 AI': 'Use your chosen AI',
    'AI 请求发送给你自行配置的服务提供商，相关用量由其计费。': 'AI requests go to the provider you configure, which bills you for usage.',
    '账号登录、订阅服务与网站访问日志按适用的隐私政策处理。请妥善保管设备与 API 凭据。': 'Account sign-in, subscriptions, and website access logs are handled under the applicable Privacy Policy. Keep your device and API credentials secure.',
    '按你的运营规模，': 'Choose a plan for',
    '选择合适的计划。': 'the size of your operation.',
    '所有价格均为美元月付。额度清晰，包含的核心工作方式一致。': 'All prices are in USD and billed monthly. Plans have clear limits and share the same core features.',
    '体验版': 'Explore',
    '适合刚开始整理多平台运营的创作者。': 'For creators getting started with multi-platform operations.',
    '/ 月': '/ month',
    '美元 · 按月订阅': 'USD · billed monthly',
    '个平台单账号管理': ' accounts on one platform',
    '个平台账号管理': ' platform accounts',
    '个运营配置': ' workspace profiles',
    '本地草稿与素材库': 'Local drafts and asset library',
    '手动编辑和发布': 'Manual editing and publishing',
    '使用自己的 AI API': 'Use your own AI API',
    '标准版': 'Standard',
    '适合独立创作者，给日常运营留出更多空间。': 'For independent creators who need more room for daily operations.',
    '专业版': 'Pro',
    '工作室与矩阵创作者': 'For studios and creator teams',
    '适合需要更大账号与运营配置额度的团队。': 'For teams that need higher account and profile limits.',
    '请先登录 HIITUN 账号，再在账号页面选择月度计划并前往 Waffo 安全结账。付款确认后，会员状态会同步到桌面软件。': 'Sign in to your HIITUN account, choose a monthly plan on the account page, and continue to secure Waffo checkout. Your membership syncs to the desktop app after payment confirmation.',
    '常见问题': 'Frequently Asked Questions',
    '关于计划、AI 用量和本地数据，你可能想先了解这些。': 'Here are a few things to know about plans, AI usage, and local data.',
    '联系支持': 'Contact support',
    '联系我': 'Contact',
    '邮箱': 'Email',
    'HIITUN 矩阵真的免费吗？': 'Is HIITUN Matrix really free?',
    '三个计划的主要区别是什么？': 'Is HIITUN Matrix really free?',
    'HIITUN 矩阵现已全面免费开放！所有已注册账号均可免费使用全部矩阵功能（最高 999 个平台账号、99 个运营配置），无需购买会员；可免费接入自有第三方 AI API，亦可在客户端内自愿打赏支持（$1 = 1,000 AI 积分）。': 'Yes — HIITUN Matrix is free forever with up to 999 platform accounts and 99 automation profiles unlocked. You can connect your own third-party AI API for free or tip voluntarily ($1 = 1,000 AI points).',
    'HIITUN 月费包含 AI 服务费用吗？': 'Does the HIITUN monthly price include AI service fees?',
    '不包含。你可以连接自己的 AI API；模型服务的使用费用由你直接与所选提供商结算。': 'No. You can connect your own AI API. You pay your chosen provider directly for model usage.',
    '草稿和素材会上传到 HIITUN 云端吗？': 'Are drafts and assets uploaded to HIITUN’s cloud?',
    '草稿、素材、任务、社媒授权与配置保存在本机。软件仅在你发起相应操作时，向目标社媒平台或你选择的 AI 服务发送必要信息。账号、订阅和网站日志请查看隐私政策。': 'Drafts, assets, tasks, social authorizations, and settings stay on your device. The software sends necessary information to a social platform or your chosen AI provider only when you initiate an action. See the Privacy Policy for account, subscription, and website log information.',
    '如何登录？': 'How do I sign in?',
    '点击页面顶部或计划卡片中的“登录”，使用桌面软件注册的 HIITUN 账号邮箱和密码登录。': 'Select “Log in” in the header or on a plan card, then use the HIITUN account email and password registered in the desktop app.',
    '为创作者和小型团队准备的桌面运营工作台。': 'A desktop operations workspace for creators and small teams.',
    '了解更多': 'Explore',
    '法律与隐私': 'Legal & Privacy',
    '服务条款（简体中文）': 'Terms of Service (Chinese)',
    '隐私政策（简体中文）': 'Privacy Policy (Chinese)',
    '粤ICP备2024198509号-5 / 粤ICP备2024198509号-6': 'Guangdong ICP filings 2024198509-5 / 2024198509-6'
  };

  const ariaCopy = {
    '跳转到主要内容': 'Skip to main content',
    'HIITUN 多账号运营首页': 'HIITUN multi-account operations home',
    '打开导航菜单': 'Open navigation menu',
    '关闭导航菜单': 'Close navigation menu',
    '主导航': 'Main navigation',
    '网站显示设置': 'Display settings',
    '产品特点': 'Product highlights',
    'HIITUN 软件界面示意，内容为示例数据': 'HIITUN interface preview, sample data',
    '示例账号列表': 'Sample account list',
    '本地草稿示意': 'Local draft preview',
    '工作台组成': 'Workspace overview',
    '多平台运营示意': 'Multi-platform operations preview',
    '效率对比': 'Workflow comparison',
    '中国平台': 'Chinese platforms',
    '全球平台': 'Global platforms',
    '软件界面预览，示例数据': 'Software interface preview, sample data',
    '软件导航': 'Software navigation',
    '软件工作区': 'Workspace modes',
    '支持的付款方式': 'Supported payment methods',
    '立即开始': 'Get started',
    '联系方式': 'Contact'
  };

  const pageMeta = {
    zh: {
      title: 'HIITUN 多账号运营工作台｜16平台自媒体矩阵分发与AI适配桌面工具',
      description: 'HIITUN 矩阵全面免费开放（v0.1.40）！一次创作同步发往 16 个国内外社媒平台，多号独立隔离保活，账号与配置全放开，仅云端 AI 积分按需付费。',
      ogTitle: 'HIITUN 多账号运营工作台｜16平台自媒体矩阵分发与AI适配桌面工具',
      ogDescription: 'HIITUN 矩阵全面免费开放！16 平台多账号隔离保活与 AI 自动分发，支持免费接入 DeepSeek / OpenAI / Ollama。'
    },
    en: {
      title: 'HIITUN Matrix — Multi-Account Social Media Manager for 16 Platforms',
      description: 'HIITUN Matrix (v0.1.40) — Free forever! Create once, reach 16 Chinese & global social platforms. Local-first desktop workspace with isolated keep-alive accounts and BYOK AI adaptation.',
      ogTitle: 'HIITUN Matrix — Multi-Account Social Media Manager for 16 Platforms',
      ogDescription: 'Free local-first desktop app for 16 Chinese & global platforms with BYOK AI APIs (DeepSeek, OpenAI, Ollama).'
    }
  };

  const localizedText = [];
  const walker = document.createTreeWalker(body, NodeFilter.SHOW_TEXT);
  let textNode;
  while ((textNode = walker.nextNode())) {
    const raw = textNode.nodeValue;
    const key = raw.trim();
    if (!key || !Object.hasOwn(copy, key)) continue;
    const leading = raw.match(/^\s*/)?.[0] || '';
    const trailing = raw.match(/\s*$/)?.[0] || '';
    localizedText.push({ node: textNode, key, leading, trailing });
  }

  const localizedAria = [...document.querySelectorAll('[aria-label]')].map((element) => ({
    element,
    source: element.getAttribute('aria-label')
  }));

  function detectPreferredLanguage() {
    try {
      const param = new URLSearchParams(window.location.search).get('lang');
      if (param === 'en' || param === 'zh') {
        saveSetting('hiitun-site-language', param);
        return param;
      }
      const saved = localStorage.getItem('hiitun-site-language');
      if (saved === 'en' || saved === 'zh') return saved;
    } catch { /* Ignore storage/URL access errors. */ }
    const langs = Array.isArray(navigator.languages) && navigator.languages.length
      ? navigator.languages
      : [navigator.language || ''];
    return langs.some((item) => String(item).toLowerCase().startsWith('zh')) ? 'zh' : 'en';
  }

  const VISIT_API = 'https://api.hiitun.top/__hiitun_auth__/analytics/visit';
  function getVisitorId() {
    try {
      let vid = localStorage.getItem('hiitun-vid');
      if (!vid || !/^[A-Za-z0-9_-]{12,64}$/.test(vid)) {
        vid = 'v_' + Math.random().toString(36).slice(2) + Date.now().toString(36);
        localStorage.setItem('hiitun-vid', vid);
      }
      return vid;
    } catch {
      return '';
    }
  }
  function sendSiteBeacon(type) {
    try {
      const host = window.location.hostname;
      if (host === '127.0.0.1' || host === 'localhost') return;
      const payload = JSON.stringify({ type, vid: getVisitorId() });
      fetch(VISIT_API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: payload, keepalive: true, mode: 'cors', credentials: 'omit' }).catch(() => {});
    } catch { /* Analytics is optional. */ }
  }

  function trackEvent(name, data) {
    try {
      if (typeof window.va === 'function') {
        window.va('event', data ? { name, data } : { name });
      }
      if (name === 'download_click') sendSiteBeacon('download');
    } catch { /* Analytics is optional. */ }
  }
  sendSiteBeacon('pageview');

  let language = detectPreferredLanguage();
  let theme = readSetting('hiitun-site-theme', root.dataset.theme || 'light');
  if (language !== 'en') language = 'zh';
  if (theme !== 'dark') theme = 'light';

  body.classList.add('has-js');

  function readSetting(key, fallback) {
    try {
      return localStorage.getItem(key) || fallback;
    } catch {
      return fallback;
    }
  }

  function saveSetting(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch {
      // Keep the controls usable if browser storage is disabled.
    }
  }

  function localized(value) {
    return language === 'en' ? (ariaCopy[value] || value) : value;
  }

  function updateControls() {
    const isDark = theme === 'dark';
    const themeText = language === 'en'
      ? (isDark ? 'Light mode' : 'Dark mode')
      : (isDark ? '白天模式' : '黑夜模式');
    const themeAria = language === 'en'
      ? (isDark ? 'Switch to light mode' : 'Switch to dark mode')
      : (isDark ? '切换到白天模式' : '切换到黑夜模式');
    if (themeLabel) themeLabel.textContent = themeText;
    if (themeIcon) themeIcon.textContent = isDark ? '☼' : '☾';
    if (themeButton) {
      themeButton.setAttribute('aria-label', themeAria);
      themeButton.title = themeAria;
    }
    if (languageLabel) languageLabel.textContent = language === 'zh' ? 'EN' : '中文';
    if (languageButton) {
      const languageAria = language === 'zh' ? '切换到英文' : 'Switch language to Chinese';
      languageButton.setAttribute('aria-label', languageAria);
      languageButton.title = languageAria;
    }
  }

  function setMenuOpen(isOpen) {
    if (!menuButton || !navigation) return;
    navigation.classList.toggle('is-open', isOpen);
    menuButton.setAttribute('aria-expanded', String(isOpen));
    const label = isOpen ? '关闭导航菜单' : '打开导航菜单';
    menuButton.setAttribute('aria-label', language === 'en' ? ariaCopy[label] : label);
  }

  let currentPreviewTab = 'ai';
  let currentScene = 'product';
  let aiQueueSimulated = false;
  let manualFormat = 'image';
  let manualSimulated = false;
  let accountsRegion = 'all';
  const manualSelected = new Set(['xhs', 'douyin', 'ig', 'x']);

  const previewStage = document.querySelector('#preview-stage');
  const previewKicker = document.querySelector('#preview-kicker');
  const previewViewTitle = document.querySelector('#preview-view-title');
  const previewModeButtons = document.querySelectorAll('.preview-mode-tabs > button[data-preview-tab]');
  const previewNavButtons = document.querySelectorAll('.software-preview-sidebar button.preview-nav-item[data-preview-tab]');
  const heroDownloadCta = document.querySelector('#hero-download-cta');
  const footerDownloadCta = document.querySelector('#footer-download-cta');

  function detectVisitorOs() {
    const ua = `${navigator.userAgent || ''} ${navigator.platform || ''}`.toLowerCase();
    if (ua.includes('mac')) return 'mac';
    if (ua.includes('win')) return 'win';
    return null;
  }

  function applyOsRecommendation() {
    const os = detectVisitorOs();
    const isEn = language === 'en';
    document.querySelectorAll('#download .download-card[data-os]').forEach((card) => {
      const match = os && card.dataset.os === os;
      card.classList.toggle('is-recommended', Boolean(match));
      const badge = card.querySelector('[data-rec-badge]');
      if (badge) {
        badge.hidden = !match;
        badge.textContent = isEn ? 'Recommended for you' : '推荐当前设备';
      }
    });
    if (heroDownloadCta) {
      const label = os === 'mac'
        ? (isEn ? 'Download for Mac (v0.1.40)' : '免费下载 Mac 版 (v0.1.40)')
        : os === 'win'
          ? (isEn ? 'Download for Windows (v0.1.40)' : '免费下载 Windows 版 (v0.1.40)')
          : (isEn ? 'Download desktop app' : '免费下载桌面端');
      heroDownloadCta.innerHTML = `${label} <span aria-hidden="true">↓</span>`;
    }
    if (footerDownloadCta) {
      const label = os === 'mac'
        ? (isEn ? 'Download for Mac' : '立即下载 Mac 版')
        : os === 'win'
          ? (isEn ? 'Download for Windows' : '立即下载 Windows 版')
          : (isEn ? 'Download desktop app' : '免费下载桌面端');
      footerDownloadCta.innerHTML = `${label} <span aria-hidden="true">↓</span>`;
    }
  }

  function logoHtml(plat) {
    if (plat === 'x') {
      return '<i class="platform-logo-chip"><img class="theme-logo-light" src="/assets/platforms/x.svg" alt=""><img class="theme-logo-dark" src="/assets/platforms/x-dark.svg" alt=""></i>';
    }
    if (plat === 'tiktok') {
      return '<i class="platform-logo-chip"><img class="theme-logo-light" src="/assets/platforms/tiktok.svg" alt=""><img class="theme-logo-dark" src="/assets/platforms/tiktok-dark.svg" alt=""></i>';
    }
    return `<i class="platform-logo-chip"><img src="/assets/platforms/${plat}.svg" alt=""></i>`;
  }

  function renderPreviewStage() {
    if (!previewStage) return;
    const isEn = language === 'en';

    previewModeButtons.forEach((btn) => {
      const active = btn.dataset.previewTab === currentPreviewTab;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
    previewNavButtons.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.previewTab === currentPreviewTab);
    });

    const headers = {
      ai: isEn
        ? ['AI AUTOMATION STUDIO', 'AI Automation · Cross-Platform Adaptation']
        : ['AI AUTOMATION STUDIO', 'AI 自动运营 · 多平台改写'],
      manual: isEn
        ? ['MANUAL DISTRIBUTION', 'Manual Publish · Multi-Account One-Click Dispatch']
        : ['MANUAL DISTRIBUTION', '手动运营 · 多账号勾选一键发布'],
      accounts: isEn
        ? ['ISOLATED ACCOUNT MATRIX', 'Account Matrix · Auto Keep-Alive']
        : ['ISOLATED ACCOUNT MATRIX', '账号管理 · 独立环境保活巡检'],
      assets: isEn
        ? ['LOCAL ASSET LIBRARY', 'Local Assets · Stored On-Device']
        : ['LOCAL ASSET LIBRARY', '本地素材库 · 硬盘直存零上云']
    };

    const [kickerText, headingText] = headers[currentPreviewTab] || headers.ai;
    if (previewKicker) previewKicker.textContent = kickerText;
    if (previewViewTitle) previewViewTitle.textContent = headingText;

    if (currentPreviewTab === 'ai') {
      const scenes = isEn ? {
        product: {
          brief: 'HIITUN v0.1.40: Instagram publishing & isolated queues.',
          tag: '3 channels',
          cards: [
            { plat: 'xiaohongshu', name: 'Xiaohongshu', title: '16 social channels, one workspace ✨', body: 'v0.1.40 adds Instagram sign-in, frosted glass & queue isolation.', tags: '#CreatorTools' },
            { plat: 'x', name: 'X (Twitter)', title: 'Ship once, publish to 16 channels.', body: 'v0.1.40 brings full Instagram publishing and isolated queues.', tags: '@hiitun_matrix' },
            { plat: 'fanhao', name: 'WeChat Official', title: 'HIITUN v0.1.40 Release', body: 'Local-first workspace with IG sync & scheduled drops.', tags: 'Long-form lead' }
          ]
        },
        creator: {
          brief: 'How one creator runs 8 domestic & global channels in 15 min/day.',
          tag: 'Creator style',
          cards: [
            { plat: 'xiaohongshu', name: 'Xiaohongshu', title: 'Manage 8 channels without tab chaos ☕️', body: 'Auto keep-alive logins save 20 minutes every morning.', tags: '#CreatorWorkflow' },
            { plat: 'instagram', name: 'Instagram', title: 'One shoot, 8 channels updated.', body: 'Keep media local and sync adapted captions cleanly.', tags: '@hiitun_daily' },
            { plat: 'douyin', name: 'Douyin', title: 'One desk for local video & copy', body: 'Batch dispatch across channels in seconds.', tags: 'Auto caption' }
          ]
        },
        global: {
          brief: 'Why local-first tools win for multi-channel creators.',
          tag: 'CN + EN bilingual',
          cards: [
            { plat: 'zhihu', name: 'Zhihu', title: '为什么“本地优先”成为桌面工具分水岭？', body: '账号状态与原始素材留在本机，更安全也更快。', tags: '中文深度' },
            { plat: 'x', name: 'X (Twitter)', title: 'Local-first creator tools feel 10x safer.', body: 'Keep profiles & drafts on disk while AI handles adaptation.', tags: '@hiitun_matrix' },
            { plat: 'youtube', name: 'YouTube', title: 'Local-First Multi-Channel Workflow', body: 'Full walkthrough and benchmark links below.', tags: 'Global' }
          ]
        }
      } : {
        product: {
          brief: 'HIITUN v0.1.40：支持 Instagram 发布、浅色主题与手自动队列隔离。',
          tag: '适配 3 平台',
          cards: [
            { plat: 'xiaohongshu', name: '小红书', title: '16 个自媒体平台，一屏搞定 ✨', body: 'v0.1.40 支持 IG 直连、浅色毛玻璃与隔离队列。', tags: '#自媒体效率' },
            { plat: 'x', name: 'X (Twitter)', title: 'Ship once, publish to 16 channels.', body: 'v0.1.40 adds Instagram publishing and isolated queues.', tags: '@hiitun_matrix' },
            { plat: 'fanhao', name: '公众号', title: 'HIITUN v0.1.40：打通 IG 与双队列隔离', body: '浅色工作台上线，支持跨平台定时排期。', tags: '长图文适配' }
          ]
        },
        creator: {
          brief: '一人每天 15 分钟管好 8 个国内外账号的极简流程。',
          tag: '图文种草风',
          cards: [
            { plat: 'xiaohongshu', name: '小红书', title: '一个人管 8 个号不掉线的秘诀 💻', body: '账号静默保活，一次写完直接多端改写。', tags: '#创作者工作流' },
            { plat: 'instagram', name: 'Instagram', title: 'One shoot, 8 channels updated.', body: 'Keep raw photos local and adapt captions cleanly.', tags: '@hiitun_daily' },
            { plat: 'douyin', name: '抖音', title: '别再手改 6 遍文案了！', body: '本地视频与图文直发，一键勾选即跑。', tags: '图文视频直发' }
          ]
        },
        global: {
          brief: '出海创作者为什么偏爱“本地优先”的多账号工具？',
          tag: '中英双语适配',
          cards: [
            { plat: 'zhihu', name: '知乎', title: '为什么“本地优先”正在成为工具分水岭？', body: '登录态与素材留在本地硬盘，安全且响应快。', tags: '中文长文' },
            { plat: 'x', name: 'X (Twitter)', title: 'Local-first tools feel 10x faster and safer.', body: 'Keep profiles on disk while AI adapts copy.', tags: '@hiitun_matrix' },
            { plat: 'youtube', name: 'YouTube', title: 'Local-First Multi-Channel Workflow', body: 'Full walkthrough and setup notes pinned below.', tags: 'Global' }
          ]
        }
      };
      const data = scenes[currentScene] || scenes.product;
      const pillLabels = isEn
        ? { product: 'Product launch', creator: 'Creator review', global: 'Global bilingual' }
        : { product: '新品上线发布', creator: '好物图文种草', global: '品牌出海双语' };
      const btnText = aiQueueSimulated
        ? (isEn ? '✓ Added 3 jobs to today queue' : '✓ 已排入今日自动队列 (3 条)')
        : (isEn ? '⚡ Simulate queue sync' : '⚡ 模拟加入自动队列');
      const stateText = aiQueueSimulated
        ? (isEn ? '✓ Queued 09:30' : '✓ 已排期 09:30')
        : (isEn ? 'Ready' : '待排期');

      previewStage.innerHTML = `
        <div class="preview-scene-bar">
          <div class="preview-scene-pills">
            ${Object.entries(pillLabels).map(([id, text]) => `<button type="button" class="preview-scene-pill${currentScene === id ? ' active' : ''}" data-scene="${id}">${text}</button>`).join('')}
          </div>
          <button type="button" class="preview-action-btn" id="preview-sim-queue">${btnText}</button>
        </div>
        <div class="preview-prompt-box">
          <div><span>${isEn ? 'INPUT BRIEF · MASTER DRAFT' : 'INPUT BRIEF · 统一主题原稿'}</span><p>${data.brief}</p></div>
          <span class="preview-prompt-tag">${data.tag}</span>
        </div>
        <div class="preview-ai-outputs">
          ${data.cards.map((c) => `
            <article class="preview-adapt-card${aiQueueSimulated ? ' is-synced' : ''}">
              <div class="preview-adapt-head"><span class="preview-adapt-plat">${logoHtml(c.plat)}<b>${c.name}</b></span><span class="preview-adapt-state">${stateText}</span></div>
              <p class="preview-adapt-title">${c.title}</p>
              <p class="preview-adapt-body">${c.body}</p>
              <span class="preview-adapt-tags">${c.tags}</span>
            </article>
          `).join('')}
        </div>
      `;
    } else if (currentPreviewTab === 'manual') {
      const accounts = [
        { id: 'xhs', plat: 'xiaohongshu', name: isEn ? 'Xiaohongshu #1' : '#1 小红书种草号', sub: isEn ? 'Lifestyle notes' : '图文种草' },
        { id: 'douyin', plat: 'douyin', name: isEn ? 'Douyin Studio' : '#4 抖音小豚豚', sub: isEn ? 'Video & image post' : '图文 / 视频' },
        { id: 'weibo', plat: 'weibo', name: isEn ? 'Weibo Main' : '#2 微博羊毛豚', sub: isEn ? 'Instant feed' : '短文本 / 九宫格' },
        { id: 'fanhao', plat: 'fanhao', name: isEn ? 'WeChat Official' : '#5 微信公众号', sub: isEn ? 'Formatted article' : '长图文' },
        { id: 'ig', plat: 'instagram', name: 'Instagram', sub: '@hiitun_daily' },
        { id: 'x', plat: 'x', name: 'X (Twitter)', sub: '@hiitun_matrix' }
      ];
      const formats = isEn
        ? { image: 'Image + Copy', text: 'Text Only', video: 'Local Video', layout: 'Styled Card' }
        : { image: '本地图文', text: '纯文本', video: '本地视频', layout: '爆款排版图' };
      const selectedList = accounts.filter((a) => manualSelected.has(a.id));
      const publishText = manualSimulated
        ? (isEn ? `✓ Simulated dispatch to ${selectedList.length} accounts` : `✓ 已模拟并发发往 ${selectedList.length} 个账号`)
        : (isEn ? `🚀 Simulate publish (${selectedList.length} selected)` : `🚀 模拟一键发布 (${selectedList.length} 个账号)`);

      previewStage.innerHTML = `
        <div class="preview-manual-wrap">
          <div class="preview-scene-bar">
            <div class="preview-scene-pills">
              ${Object.entries(formats).map(([fid, label]) => `<button type="button" class="preview-scene-pill${manualFormat === fid ? ' active' : ''}" data-format="${fid}">${label}</button>`).join('')}
            </div>
            <button type="button" class="preview-action-btn" id="preview-sim-manual">${publishText}</button>
          </div>
          <div class="preview-manual-accounts">
            ${accounts.map((acc) => {
              const sel = manualSelected.has(acc.id);
              return `
                <button type="button" class="preview-manual-acc-btn${sel ? ' selected' : ''}" data-manual-acc="${acc.id}" aria-pressed="${sel}">
                  <span class="preview-manual-acc-info">${logoHtml(acc.plat)}<span><b>${acc.name}</b><small>${acc.sub}</small></span></span>
                  <span class="preview-check-pill" aria-hidden="true">${sel ? '✓' : ''}</span>
                </button>
              `;
            }).join('')}
          </div>
          <div class="preview-live-log">
            <div class="preview-live-log-head">
              <span>${isEn ? 'Manual Publish Queue (Isolated from AI Auto Queue)' : '手动发布队列（与自动运营队列完全隔离）'}</span>
              <span>${selectedList.length} / ${accounts.length} ${isEn ? 'selected' : '已勾选'}</span>
            </div>
            <div class="preview-live-log-items">
              ${selectedList.length === 0
                ? `<div class="preview-live-log-row"><span>${isEn ? 'Select at least one account above to test manual dispatch.' : '请点击上方账号卡片勾选至少 1 个目标账号'}</span><b>--</b></div>`
                : selectedList.slice(0, 3).map((acc) => `
                  <div class="preview-live-log-row">
                    <span>${acc.name} · ${formats[manualFormat]}</span>
                    <b>${manualSimulated ? (isEn ? '✓ Published' : '✓ 已送达') : (isEn ? 'Ready' : '待发出')}</b>
                  </div>
                `).join('')}
            </div>
          </div>
        </div>
      `;
    } else if (currentPreviewTab === 'accounts') {
      const items = [
        { region: 'cn', plat: 'weibo', name: isEn ? '#1 Weibo Main' : '#1 微博 · 种草盒豚', status: isEn ? 'Online' : '正常 · 保活中' },
        { region: 'cn', plat: 'douyin', name: isEn ? '#4 Douyin Daily' : '#4 抖音 · 小豚豚', status: isEn ? 'Online' : '正常 · 保活中' },
        { region: 'cn', plat: 'xiaohongshu', name: isEn ? '#7 Xiaohongshu' : '#7 小红书笔记', status: isEn ? 'Online' : '正常 · 保活中' },
        { region: 'cn', plat: 'sohu', name: isEn ? '#13 Sohu Follow' : '#13 搜狐关注流', status: isEn ? 'Online' : '正常 · 保活中' },
        { region: 'en', plat: 'instagram', name: 'Instagram Daily', status: isEn ? 'Online' : '正常 · 保活中' },
        { region: 'en', plat: 'x', name: 'X · @hiitun_matrix', status: isEn ? 'Online' : '正常 · 保活中' },
        { region: 'en', plat: 'youtube', name: 'YouTube Studio', status: isEn ? 'Online' : '正常 · 保活中' },
        { region: 'en', plat: 'tiktok', name: 'TikTok Creator', status: isEn ? 'Check needed' : '待一键登录' }
      ];
      const filtered = accountsRegion === 'all' ? items : items.filter((i) => i.region === accountsRegion);
      const regionTabs = isEn
        ? { all: 'All (8)', cn: 'Chinese (4)', en: 'Global (4)' }
        : { all: '全部账号 (8)', cn: '国内平台 (4)', en: '全球平台 (4)' };

      previewStage.innerHTML = `
        <div class="preview-scene-bar">
          <div class="preview-scene-pills">
            ${Object.entries(regionTabs).map(([rk, label]) => `<button type="button" class="preview-scene-pill${accountsRegion === rk ? ' active' : ''}" data-region="${rk}">${label}</button>`).join('')}
          </div>
          <span class="preview-running"><i></i>${isEn ? 'Auto patrol every 3–5h' : '每 3–5 小时自动巡检保活'}</span>
        </div>
        <div class="preview-account-matrix">
          ${filtered.map((item) => `
            <article class="preview-matrix-item">
              <div class="preview-matrix-top">
                ${logoHtml(item.plat)}
                <span class="preview-status${item.plat === 'tiktok' ? ' preview-status-warn' : ''}"><i></i>${item.status}</span>
              </div>
              <div><b>${item.name}</b><small>${isEn ? 'Isolated profile' : '独立指纹环境'}</small></div>
            </article>
          `).join('')}
        </div>
      `;
    } else {
      const assets = isEn ? [
        { badge: '4:5 COVER', title: 'Product Launch Carousel Kit', desc: '12 local PNG slides stored on disk · zero cloud upload.' },
        { badge: 'TEMPLATE', title: 'High-Retention Opening Hooks', desc: 'Reusable Xiaohongshu & X opener snippets ready to paste.' },
        { badge: 'VIDEO CLIP', title: '15s Feature Walkthrough.mp4', desc: 'Synced cleanly to Douyin, Channels, YouTube Shorts, and TikTok.' }
      ] : [
        { badge: '4:5 封面组', title: 'v0.1.40 新品发布配图包', desc: '12 张本地高清图直存硬盘，创作时拖拽即用，零云端同步。' },
        { badge: '文案模板', title: '高点击爆款开头与结尾组件', desc: '小红书种草标签组、X 英文钩子模板随写随插入。' },
        { badge: '15s 视频', title: '桌面端工作流实录切片.mp4', desc: '一键分发至抖音、视频号、TikTok 与 YouTube Shorts。' }
      ];

      previewStage.innerHTML = `
        <div class="preview-scene-bar">
          <span class="preview-prompt-tag">${isEn ? '100% Stored on local disk · Zero cloud lock-in' : '100% 存储在你的本地电脑 · 不占云端额度'}</span>
          <a class="preview-action-btn" href="#download">${isEn ? 'Get desktop app' : '下载体验完整素材库'} ↓</a>
        </div>
        <div class="preview-assets-grid">
          ${assets.map((a) => `
            <article class="preview-asset-card">
              <div class="preview-asset-thumb">${a.badge}</div>
              <b>${a.title}</b>
              <small>${a.desc}</small>
            </article>
          `).join('')}
        </div>
      `;
    }
  }

  previewStage?.addEventListener('click', (event) => {
    const target = event.target instanceof Element ? event.target : null;
    if (!target) return;
    const sceneBtn = target.closest('[data-scene]');
    if (sceneBtn) {
      currentScene = sceneBtn.getAttribute('data-scene') || 'product';
      aiQueueSimulated = false;
      renderPreviewStage();
      return;
    }
    if (target.closest('#preview-sim-queue')) {
      aiQueueSimulated = !aiQueueSimulated;
      trackEvent('preview_simulate', { mode: 'ai_queue', active: aiQueueSimulated });
      renderPreviewStage();
      return;
    }
    const fmtBtn = target.closest('[data-format]');
    if (fmtBtn) {
      manualFormat = fmtBtn.getAttribute('data-format') || 'image';
      manualSimulated = false;
      renderPreviewStage();
      return;
    }
    const accBtn = target.closest('[data-manual-acc]');
    if (accBtn) {
      const id = accBtn.getAttribute('data-manual-acc');
      if (id) {
        if (manualSelected.has(id)) manualSelected.delete(id);
        else manualSelected.add(id);
        manualSimulated = false;
        renderPreviewStage();
      }
      return;
    }
    if (target.closest('#preview-sim-manual')) {
      if (manualSelected.size > 0) {
        manualSimulated = !manualSimulated;
        trackEvent('preview_simulate', { mode: 'manual_publish', selectedCount: manualSelected.size });
        renderPreviewStage();
      }
      return;
    }
    const regionBtn = target.closest('[data-region]');
    if (regionBtn) {
      accountsRegion = regionBtn.getAttribute('data-region') || 'all';
      renderPreviewStage();
    }
  });

  [...previewModeButtons, ...previewNavButtons].forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextTab = btn.dataset.previewTab;
      if (!nextTab) return;
      currentPreviewTab = nextTab;
      trackEvent('preview_tab', { tab: nextTab });
      renderPreviewStage();
    });
  });

  document.addEventListener('click', (event) => {
    const wechatBtn = event.target instanceof Element ? event.target.closest('[data-copy-wechat]') : null;
    if (wechatBtn) {
      const value = wechatBtn.getAttribute('data-copy-wechat') || 'waitgoo';
      trackEvent('contact_click', { channel: 'wechat', language });
      const original = value;
      navigator.clipboard?.writeText(value).then(() => {
        wechatBtn.textContent = language === 'en' ? 'Copied: waitgoo' : '已复制: waitgoo';
        window.setTimeout(() => { wechatBtn.textContent = original; }, 1800);
      }).catch(() => {});
      return;
    }
    const link = event.target instanceof Element ? event.target.closest('a') : null;
    if (!link) return;
    const href = link.getAttribute('href') || '';
    if (link.classList.contains('download-link')) {
      const target = href.includes('win-x64') ? 'windows' : href.includes('mac-arm64') ? 'mac' : href.includes('pan.baidu.com') ? 'baidu' : 'other';
      trackEvent('download_click', { target, source: 'download_card', language });
    } else if (link.id === 'hero-download-cta' || link.id === 'footer-download-cta') {
      trackEvent('download_click', { target: detectVisitorOs() || 'anchor', source: link.id === 'hero-download-cta' ? 'hero' : 'footer', language });
    } else if (link.classList.contains('plan-button')) {
      const card = link.closest('.plan-card');
      const plan = card?.classList.contains('plan-pro') ? 'pro' : card?.classList.contains('plan-standard') ? 'standard' : 'explore';
      trackEvent('plan_cta_click', { plan, language });
    } else if (href === '/account.html') {
      trackEvent('account_cta_click', { language });
    }
  });

  function applyTheme(nextTheme, persist = false) {
    theme = nextTheme === 'light' ? 'light' : 'dark';
    root.dataset.theme = theme;
    const color = theme === 'light' ? '#f8fbff' : '#070b16';
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', color);
    document.querySelector('meta[name="color-scheme"]')?.setAttribute('content', theme);
    updateControls();
    if (persist) saveSetting('hiitun-site-theme', theme);
  }

  function applyLanguage(nextLanguage, persist = false) {
    language = nextLanguage === 'en' ? 'en' : 'zh';
    root.lang = language === 'en' ? 'en' : 'zh-CN';
    localizedText.forEach(({ node, key, leading, trailing }) => {
      node.nodeValue = `${leading}${language === 'en' ? copy[key] : key}${trailing}`;
    });
    localizedAria.forEach(({ element, source }) => {
      element.setAttribute('aria-label', localized(source));
    });
    const meta = pageMeta[language];
    document.title = meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description);
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', meta.ogTitle);
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', meta.ogDescription);
    document.querySelectorAll('[data-privacy-link]').forEach((link) => {
      link.setAttribute('href', language === 'en' ? '/privacy-policy-en.html' : '/privacy-policy.html');
    });
    if (menuButton) setMenuOpen(menuButton.getAttribute('aria-expanded') === 'true');
    updateControls();
    applyOsRecommendation();
    renderPreviewStage();
    if (persist) saveSetting('hiitun-site-language', language);
  }

  applyTheme(theme);
  applyLanguage(language);

  if (themeButton) {
    themeButton.addEventListener('click', () => applyTheme(theme === 'dark' ? 'light' : 'dark', true));
  }
  if (languageButton) {
    languageButton.addEventListener('click', () => applyLanguage(language === 'zh' ? 'en' : 'zh', true));
  }

  if (menuButton && navigation) {
    menuButton.addEventListener('click', () => {
      const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
      setMenuOpen(!isOpen);
    });

    navigation.addEventListener('click', (event) => {
      if (event.target instanceof Element && event.target.closest('a')) setMenuOpen(false);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuButton.focus();
      }
    });

    document.addEventListener('click', (event) => {
      if (!(event.target instanceof Node)) return;
      if (!navigation.contains(event.target) && !menuButton.contains(event.target)) setMenuOpen(false);
    });
  }

  const year = document.querySelector('[data-current-year]');
  if (year) year.textContent = String(new Date().getFullYear());
})();

