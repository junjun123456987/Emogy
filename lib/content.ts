export type Language = "en" | "zh";
export type Localized = Record<Language, string>;

const tx = (en: string, zh: string): Localized => ({ en, zh });

export const photos = {
  front: { src: "/images/moodex-front.webp", alt: tx("The yellow Moodex physical blind box machine prototype", "黄色 Moodex 情绪盲盒机实物原型") },
  open: { src: "/images/moodex-open.webp", alt: tx("Moodex prototype with its dispensing mechanisms exposed", "打开展示内部发放机构的 Moodex 原型") },
  hardware: { src: "/images/hardware-testing.webp", alt: tx("Lu Yifan testing a mechanical component of the prototype", "卢逸凡测试原型机械部件") },
  circuit: { src: "/images/circuit-testing.webp", alt: tx("Lu Yifan wiring and testing the electronic control circuit", "卢逸凡连接并测试电子控制电路") },
  teamPrototype: { src: "/images/team-prototype.webp", alt: tx("The two Emogy members testing the Moodex machine together", "两位 Emogy 成员共同测试 Moodex 机器") },
  teamWorking: { src: "/images/team-working.webp", alt: tx("Zhang Ruoxi and Lu Yifan working on software and hardware", "张若溪与卢逸凡分别进行软件和硬件研发") },
  sketching: { src: "/images/design-sketching.webp", alt: tx("Zhang Ruoxi developing product sketches at the workbench", "张若溪在工作台前绘制产品设计草图") },
  interaction: { src: "/images/interaction-testing.webp", alt: tx("Zhang Ruoxi examining an early interactive hardware prototype", "张若溪检查早期交互硬件原型") },
  earlySketch: { src: "/images/early-sketch.webp", alt: tx("Early hand-drawn product and character sketches", "早期手绘产品与角色草图") },
  monkey: { src: "/images/monkey-gift.webp", alt: tx("Handmade crochet monkey gift prototype", "手工针织猴子礼物原型") },
  crochet: { src: "/images/crochet-collection.webp", alt: tx("Two handmade crochet emotional gift prototypes", "两款手工针织情绪礼物原型") },
  pig: { src: "/images/pig-gift.webp", alt: tx("Handmade crochet pig gift prototype", "手工针织小猪礼物原型") },
  smart: { src: "/images/smart-device.webp", alt: tx("Orange 3D-printed embedded interaction research prototype", "橙色三维打印嵌入式交互研究原型") },
  ultrasonic: { src: "/images/ultrasonic-device.webp", alt: tx("3D-printed device with an ultrasonic sensor", "搭载超声波传感器的三维打印装置") },
  assembly: { src: "/images/embedded-assembly.webp", alt: tx("Zhang Ruoxi assembling an embedded electronics prototype", "张若溪组装嵌入式电子原型") },
  lu: { src: "/images/lu-yifan-portrait.webp", alt: tx("Portrait of Lu Yifan, Captain and Lead Developer", "队长兼主开发卢逸凡个人照片") },
  zhang: { src: "/images/zhang-ruoxi-portrait.webp", alt: tx("Portrait of Zhang Ruoxi, Product Designer and User Researcher", "产品设计师兼用户研究员张若溪个人照片") },
  logo: { src: "/images/emogy-logo.webp", alt: tx("Emogy logo with six colorful emotion characters and a blind box", "带有六个多彩情绪角色和盲盒的 Emogy 标志") },
  systemArchitecture: { src: "/images/system-architecture.webp", alt: tx("Moodex system architecture showing interaction, multimodal emotion recognition, intelligent control, and gift delivery", "Moodex 系统架构图，展示用户交互、多模态情绪识别、智能控制与礼物发放") },
  hardwareControl: { src: "/images/hardware-mechanical-control.webp", alt: tx("Hardware and mechanical control diagram showing Raspberry Pi, relay modules, six compartments, and dispensing mechanisms", "硬件与机械控制图，展示树莓派、继电器、六个礼物仓与发放机构") },
  interactiveRoadmap: { src: "/images/interactive-gift-technology.webp", alt: tx("Interactive gift technology roadmap connecting gesture recognition, virtual-physical interaction, sensing, and future products", "智能交互礼物技术路线图，连接手势识别、虚实交互、智能感知与未来产品") },
  campusEcosystem: { src: "/images/campus-reward-ecosystem.webp", alt: tx("Proposed campus reward ecosystem connecting participation, teacher rewards, voluntary redemption, emotional interaction, and anonymous feedback", "校园激励生态构想，连接课堂参与、教师奖励、自愿兑换、情绪互动与匿名反馈") },
};

export const emotions = [
  {
    id: "happiness", color: "#F5C842", soft: "#FFF4BC", name: tx("Happiness", "开心"), tagline: tx("Keep the sparkle going.", "让快乐延续。"),
    description: tx("A bright, playful character designed to celebrate small wins and turn a good moment into a keepsake.", "一个明亮、俏皮的角色，用来庆祝每一个小小的成就，把快乐时刻变成可以珍藏的记忆。"),
    gift: tx("A cheerful desk companion, a celebration card, and a small surprise for sharing joy.", "快乐桌面陪伴玩偶、庆祝卡片，以及一份可以分享喜悦的小惊喜。"),
    items: [tx("Joy companion", "快乐陪伴玩偶"), tx("Celebration card", "庆祝卡片"), tx("Shareable surprise", "分享惊喜")],
  },
  {
    id: "sadness", color: "#79A9E9", soft: "#E2F0FF", name: tx("Sadness", "伤心"), tagline: tx("It is okay to feel this way.", "允许自己难过。"),
    description: tx("A gentle blue character that acknowledges difficult feelings without rushing them away.", "一个温柔的蓝色角色，承认难过的存在，而不是催促情绪立刻消失。"),
    gift: tx("A soft comfort-themed gift, a reflective prompt, and a simple self-care action card.", "柔软安慰主题礼物、情绪记录提示，以及一张简单的自我关怀行动卡。"),
    items: [tx("Comfort keepsake", "安慰纪念品"), tx("Reflection prompt", "记录提示"), tx("Self-care card", "关怀卡片")],
  },
  {
    id: "anger", color: "#F27A61", soft: "#FFE5DE", name: tx("Anger", "愤怒"), tagline: tx("Make room for the fire.", "给情绪一个出口。"),
    description: tx("A bold coral character that turns frustration into a safe, tactile pause—not a judgment.", "一个醒目的珊瑚色角色，让烦躁转化为安全、可触摸的暂停，而不是评判。"),
    gift: tx("A squeeze-style stress object, a reset prompt, and an expressive character keepsake.", "捏压式减压小物、冷静重置提示，以及一个可以表达情绪的角色纪念品。"),
    items: [tx("Stress object", "减压小物"), tx("Reset prompt", "重置提示"), tx("Character keepsake", "角色纪念品")],
  },
  {
    id: "anxiety", color: "#A68AD8", soft: "#EEE5FF", name: tx("Anxiety", "焦虑"), tagline: tx("One small thing at a time.", "一次只关注一件小事。"),
    description: tx("A thoughtful lavender character designed around grounding, breathing, and manageable next steps.", "一个淡紫色角色，围绕感官专注、呼吸和可以完成的小步骤而设计。"),
    gift: tx("A tactile grounding gift, a short breathing guide, and a ‘one next step’ action card.", "触觉专注礼物、简短呼吸指南，以及一张“下一步”行动卡。"),
    items: [tx("Grounding gift", "专注礼物"), tx("Breathing guide", "呼吸指南"), tx("Next-step card", "下一步卡片")],
  },
  {
    id: "calm", color: "#65BFA0", soft: "#DDF5E9", name: tx("Calm", "平静"), tagline: tx("Hold on to the quiet.", "留住片刻宁静。"),
    description: tx("A soft mint character that encourages a slower pause and a moment of everyday balance.", "一个柔和的薄荷绿角色，鼓励放慢节奏，享受日常生活中的平衡时刻。"),
    gift: tx("A calming desk object, a mindful-minute card, and a gentle color-themed collectible.", "宁静桌面小物、一分钟正念卡片，以及一款柔和色彩主题收藏品。"),
    items: [tx("Desk object", "桌面小物"), tx("Mindful minute", "正念一分钟"), tx("Color collectible", "色彩收藏品")],
  },
  {
    id: "neutral", color: "#D8AE91", soft: "#F4E9DF", name: tx("Neutral", "中性"), tagline: tx("No label needed.", "不需要被定义。"),
    description: tx("An open, understated character for moments when ‘I am not sure’ is the most honest answer.", "一个自在、内敛的角色，陪伴那些“我也不确定”的真实时刻。"),
    gift: tx("An open-ended surprise, a mood check-in card, and a simple everyday companion.", "开放式惊喜、情绪签到卡片，以及一款简单的日常陪伴礼物。"),
    items: [tx("Open surprise", "开放惊喜"), tx("Mood check-in", "情绪签到"), tx("Everyday companion", "日常陪伴")],
  },
] as const;

export const surveyData = [
  {
    id: "comfort", value: 90.1, count: 528, color: "#E7B92E", multi: false,
    label: tx("Emotional self-comfort", "情绪自我安抚"), short: tx("Self-comfort difficulty", "自我安抚困难"),
    question: tx("Have you ever felt upset without knowing why or how to comfort yourself?", "是否有过“情绪来了，却说不清原因，也不知道如何安抚自己”的体验？"),
    insight: tx("528 respondents selected ‘often’ or ‘sometimes’. This points to a relatable everyday need—not a clinical assessment.", "528 人选择“经常有”或“偶尔有”。这反映了日常情绪关怀需求，并非临床评估。"),
    categories: [
      { label: tx("Often", "经常有"), count: 169 }, { label: tx("Sometimes", "偶尔有"), count: 359 }, { label: tx("Rarely", "几乎没有"), count: 58 },
    ],
  },
  {
    id: "match", value: 68.1, count: 399, color: "#6F9FE8", multi: true,
    label: tx("Emotion-matched gifts", "情绪匹配礼物"), short: tx("Value emotional matching", "重视情绪匹配"),
    question: tx("What matters most in an emotion-customized blind box?", "对于根据情绪定制内容的盲盒，更看重哪一点？"),
    insight: tx("399 respondents selected matching accuracy. The design lesson: relevance must come before randomness.", "399 人选择“匹配的精准度”。设计启示是：内容相关性应先于随机性。"),
    categories: [
      { label: tx("Matching accuracy", "匹配精准度"), count: 399 }, { label: tx("Surprise & ritual", "惊喜与仪式感"), count: 290 },
      { label: tx("Practical value", "实用价值"), count: 272 }, { label: tx("Mood recording", "记录心情"), count: 168 },
    ],
  },
  {
    id: "physical", value: 66.2, count: 388, color: "#52B894", multi: true,
    label: tx("Physical gift preference", "实体礼物偏好"), short: tx("Prefer physical gifts", "偏好实体礼物"),
    question: tx("What would you most like to find inside an emotional blind box?", "最希望在情绪盲盒中开出什么类型的内容？"),
    insight: tx("388 respondents selected physical gifts. This supports exploring tangible care, while not proving preference for one product form.", "388 人选择实体小礼物。这支持探索实体关怀，但不能证明用户偏好某一种具体产品形态。"),
    categories: [
      { label: tx("Physical gifts", "实体小礼物"), count: 388 }, { label: tx("Guidance cards", "情绪引导卡"), count: 223 },
      { label: tx("Action tasks", "行动任务"), count: 186 }, { label: tx("Virtual rewards", "虚拟权益"), count: 179 },
    ],
  },
  {
    id: "purchase", value: 55.5, count: 325, color: "#9B7FD0", multi: false,
    label: tx("Conditional purchase intent", "有条件购买意愿"), short: tx("Purchase intent", "购买意愿"),
    question: tx("Would you try an emotion-matched blind box with a small gift and a comfort task card?", "是否愿意尝试包含小礼物和安慰任务卡的情绪匹配盲盒？"),
    insight: tx("325 respondents were very willing or willing if the price fits. Stated intent is not an actual sales conversion rate.", "325 人非常愿意尝试，或在价格合适时愿意购买。陈述意愿不等于实际销售转化率。"),
    categories: [
      { label: tx("Very willing", "非常愿意"), count: 77 }, { label: tx("If the price fits", "价格合适时愿意"), count: 248 },
      { label: tx("Depends on mood", "看当时心情"), count: 195 }, { label: tx("Unwilling", "不愿意"), count: 66 },
    ],
  },
] as const;

export const techModules = [
  { icon: "face", title: tx("Facial Expression Recognition", "面部表情识别"), text: tx("Camera-based cues provide one input for estimating a likely emotional state.", "摄像头获取的面部线索，是估计可能情绪状态的输入之一。") },
  { icon: "voice", title: tx("Voice-based Emotion Analysis", "语音情绪分析"), text: tx("Vocal cues add context beyond what a camera alone can observe.", "语音线索提供摄像头之外的补充信息。") },
  { icon: "brain", title: tx("Multimodal Emotion Estimation", "多模态情绪估计"), text: tx("The system combines available signals to support a recommendation, not a diagnosis.", "系统结合可用信号辅助礼物推荐，而不是进行医学诊断。") },
  { icon: "cpu", title: tx("Raspberry Pi Embedded Control", "树莓派嵌入式控制"), text: tx("A Raspberry Pi connects the software logic with the physical machine.", "树莓派连接软件逻辑与实体机器。") },
  { icon: "relay", title: tx("Relay-based Control System", "继电器控制系统"), text: tx("A multi-channel relay board routes control signals to individual mechanisms.", "多通道继电器板将控制信号分配至不同机构。") },
  { icon: "package", title: tx("Mechanical Gift Dispensing", "机械礼物发放"), text: tx("The selected mechanism releases a matching physical blind box.", "对应机构释放匹配的情绪盲盒。") },
] as const;

export const products = [
  {
    name: "Moodex Basic", price: "¥19.9", subtitle: tx("Emotion-themed Plush Toys", "情绪主题毛绒玩具"),
    text: tx("Immediate surprise, emotional expression, and a small companion for everyday life.", "即时惊喜、情绪表达，以及日常生活中的小小陪伴。"),
    features: [tx("Tangible comfort", "可触摸的陪伴"), tx("Six emotional themes", "六种情绪主题"), tx("Accessible entry line", "入门产品系列")],
    status: tx("Existing product", "现有产品"), image: "crochet",
  },
  {
    name: "Moodex Creative", price: "¥39.9", subtitle: tx("Original 3D-Printed Collectibles", "原创三维打印收藏玩偶"),
    text: tx("Original characters, personalized details, and collectibility beyond a one-time reveal.", "原创角色、个性化细节，以及超越一次性拆盒的收藏价值。"),
    features: [tx("Original IP direction", "原创 IP 方向"), tx("Personalized design", "个性化设计"), tx("Collectible formats", "收藏产品形态")],
    status: tx("Existing product", "现有产品"), image: "concept",
  },
  {
    name: "Moodex Smart", price: "¥129", subtitle: tx("Intelligent Companion Products", "智能陪伴产品"),
    text: tx("Responsive sensing, playful interaction, and a path toward higher-value emotional gifts.", "智能感知、交互体验，以及通往高附加值情绪礼物的产品路径。"),
    features: [tx("Interaction research", "交互技术研发"), tx("Embedded systems", "嵌入式系统"), tx("Future upgrade path", "未来升级路径")],
    status: tx("Existing product", "现有产品"), image: "smart",
  },
] as const;

export const labProjects = [
  {
    number: "01", title: tx("Gesture Recognition", "手势识别"), tag: tx("Computer vision", "计算机视觉"),
    text: tx("Finger recognition and vision-based interaction research informs future gifts that respond without complex controls.", "手指识别与视觉交互研究，为未来无需复杂操作即可回应用户的礼物提供基础。"),
    photo: "interaction", caption: tx("Early interaction prototype testing", "早期交互原型测试"),
  },
  {
    number: "02", title: tx("Virtual–Physical Interaction", "虚实交互"), tag: tx("Digital → tangible", "从数字到实体"),
    text: tx("Exploring finger-controlled virtual electronic components helps connect digital actions with future physical responses.", "探索通过手指动作操作电脑端虚拟电子元件，连接数字动作与未来实体反馈。"),
    photo: "assembly", caption: tx("Embedded interaction assembly", "嵌入式交互装置组装"),
  },
  {
    number: "03", title: tx("Ultrasonic Sensing", "超声波感知"), tag: tx("Environmental awareness", "环境感知"),
    text: tx("Ultrasonic sensors explore distance-aware behavior and more responsive smart-hardware interactions.", "通过超声波传感器探索距离感知，以及更灵敏的智能硬件交互。"),
    photo: "ultrasonic", caption: tx("Ultrasonic sensing hardware prototype", "超声波感知硬件原型"),
  },
  {
    number: "04", title: tx("3D Printing & Embedded Systems", "三维打印与嵌入式系统"), tag: tx("Integrated prototyping", "一体化原型"),
    text: tx("Structural design, additive manufacturing, and electronic control turn interaction ideas into testable objects.", "通过结构设计、增材制造和电子控制，把交互想法变成可测试的实体。"),
    photo: "smart", caption: tx("3D-printed embedded research prototype", "三维打印嵌入式研究原型"),
  },
] as const;

export const scenarios = [
  { name: tx("Campus", "校园"), image: "campus", text: tx("Reward, reflection, and everyday student engagement.", "奖励、情绪关注与日常校园互动。") },
  { name: tx("Shopping Malls", "商场"), image: "mall", text: tx("Personalized gifting within a new-consumer retail experience.", "在新消费零售中提供个性化礼物体验。") },
  { name: tx("Workplaces", "办公空间"), image: "workplace", text: tx("A small pause and a thoughtful moment during busy days.", "在忙碌工作日中创造片刻暂停与关怀。") },
  { name: tx("Home & Lifestyle", "家庭与生活方式"), image: "home", text: tx("Interactive companions and emotion-centered lifestyle products.", "交互陪伴产品与情绪关怀生活方式体验。") },
] as const;

export const timeline = [
  { title: tx("Problem Discovery", "发现问题"), text: tx("A campus installation brief opened a conversation about student emotion and everyday care.", "一次校园互动装置任务，开启了对学生情绪与日常关怀的思考。") },
  { title: tx("Market Research", "市场调研"), text: tx("586 survey responses helped the team examine needs, product expectations, pricing, and privacy concerns.", "586 份问卷帮助团队研究需求、产品期待、价格与隐私顾虑。") },
  { title: tx("Product Concept", "产品概念"), text: tx("Six emotional themes connected AI-supported recommendations with tangible blind-box gifts.", "六种情绪主题连接了 AI 辅助推荐与实体盲盒礼物。") },
  { title: tx("Hardware Development", "硬件研发"), text: tx("The team developed the enclosure, control box, relay system, and modular dispensing mechanisms.", "团队完成外壳、控制盒、继电器系统和模块化发放机构的研发。") },
  { title: tx("AI System Development", "AI 系统研发"), text: tx("Facial and vocal cues were brought into a multimodal emotion-estimation workflow.", "将面部与语音线索纳入多模态情绪估计流程。") },
  { title: tx("Prototype Testing", "原型测试"), text: tx("Software, electronics, and mechanical components were integrated and tested as one physical prototype.", "将软件、电子与机械部件集成为实体原型并进行测试。") },
  { title: tx("Patent Application", "专利申请"), text: tx("The utility model patent application was accepted for filing on December 14, 2026. Acceptance is not a patent grant.", "实用新型专利申请于 2026 年 12 月 14 日获得受理。受理不等于获得专利授权。") },
  { title: tx("Future Product Development", "未来产品研发"), text: tx("Gesture, sensing, and embedded interaction research feeds into the next generation of Moodex Smart.", "手势、感知与嵌入式交互研究将持续支持下一代 Moodex Smart。") },
] as const;

export const teamMembers = [
  {
    name: "Lu Yifan", chineseName: "卢逸凡", role: tx("Captain & Lead Developer", "队长 & 主开发"),
    school: tx("Beijing Mingcheng Foreign Language School", "北京明诚外国语学校"),
    text: tx("Leads hardware R&D, system architecture, electronic control, and physical product implementation.", "负责硬件研发、系统架构、电子控制及产品实现。"),
    skills: [tx("Hardware R&D", "硬件研发"), tx("System architecture", "系统架构"), tx("Embedded control", "嵌入式控制")], photo: "lu",
  },
  {
    name: "Zhang Ruoxi", chineseName: "张若溪", role: tx("Product Designer & User Researcher", "产品设计师 & 用户研究员"),
    school: tx("BASIS International School Beijing", "北京贝赛思国际学校"),
    text: tx("Leads product design, user research, interaction experience, and privacy & ethics exploration.", "负责产品设计、用户研究、交互体验及隐私伦理。"),
    skills: [tx("Product design", "产品设计"), tx("User research", "用户研究"), tx("Privacy & ethics", "隐私与伦理")], photo: "zhang",
  },
] as const;

export const copy = {
  en: {
    nav: [
      { id: "story", label: "Our Story" }, { id: "research", label: "Research" }, { id: "solution", label: "Solution" },
      { id: "technology", label: "Technology" }, { id: "collection", label: "Products" }, { id: "business", label: "Business" }, { id: "team", label: "Team" },
    ],
    hero: {
      kicker: "Conrad Challenge · Student Innovation", line1: "Empower Your", accent: "Emotion.",
      tagline: "A little surprise, a moment of care.",
      description: "An AI-powered emotional blind box platform that connects technology, personalized gifts, and everyday emotional well-being.",
      primary: "Explore Moodex", secondary: "Explore the Collection", prototype: "Physical prototype · Built & tested",
      themes: "Six emotions. One little moment of care.", scroll: "Scroll to discover",
    },
    stats: [
      { value: 586, suffix: "", label: "Survey Responses" }, { value: 90.1, suffix: "%", label: "Experienced Difficulty in Emotional Self-Comfort" },
      { value: 68.1, suffix: "%", label: "Value Emotion-Matched Gifts" }, { value: 6, suffix: "", label: "Emotional Themes" },
    ],
    story: {
      eyebrow: "01 / OUR STORY", title: "A campus brief became a way to say, “we see you.”",
      intro: "Moodex began with a simple interactive campus installation assignment. We wanted school life to feel more engaging—and students’ emotions to feel less invisible.",
      body: "That question brought two students together. Through sketches, 586 survey responses, electronics, and repeated prototype testing, an idea grew into a physical emotional blind-box machine.",
      quote: "Technology should not only make life more efficient. It should make life more human.",
      steps: [
        { n: "01", title: "Notice", text: "Everyday emotions are real, but self-comfort is not always intuitive." },
        { n: "02", title: "Listen", text: "User research replaced assumptions with needs, concerns, and design priorities." },
        { n: "03", title: "Imagine", text: "We combined AI-supported interaction, blind-box culture, and tangible gifts." },
        { n: "04", title: "Make", text: "Sketches became circuits, mechanisms, and an integrated physical prototype." },
      ],
      sketchCaption: "From early sketches", testCaption: "To a working physical prototype", teamCaption: "Two disciplines, one shared product",
    },
    research: {
      eyebrow: "02 / THE PROBLEM", title: "People do not just want another random surprise.",
      intro: "They want something that feels relevant. Our survey explored everyday emotional needs, gift expectations, purchase intent, and privacy concerns.",
      sample: "586 collected responses", sampleNote: "Percentages use n=586. No additional validity screening has been assumed.",
      explore: "Explore the findings", respondents: "of respondents", selected: "selected this option", multi: "Multiple-choice question", single: "Single-choice question",
      conclusion: "What the data changed", conclusionText: "We shifted from a random vending concept toward a relevance-first experience: understand, recommend, and let the user choose.",
      note: "Survey findings describe this sample only. Purchase intent is not sales performance, and emotional experiences are not clinical measures.",
    },
    solution: {
      eyebrow: "03 / OUR SOLUTION", title: "From a feeling to something you can hold.",
      intro: "Moodex turns an AI-supported emotional interaction into a personalized physical gift—while keeping the experience playful and user-led.",
      front: "Machine exterior", open: "Modular interior", real: "REAL PROTOTYPE",
      steps: [
        { n: "01", title: "Emotional Interaction", text: "With permission, the user begins through facial and vocal interaction." },
        { n: "02", title: "AI Emotion Estimation", text: "Multimodal signals are analyzed to estimate a likely emotional state." },
        { n: "03", title: "Personalized Gift Recommendation", text: "The estimate informs a matching emotional theme and gift recommendation." },
        { n: "04", title: "Receive Your Emotional Gift", text: "The control system activates a mechanism and releases the physical blind box." },
      ],
      emotionsEyebrow: "MEET THE EMOTIONS", emotionsTitle: "Six feelings. Six little worlds.",
      emotionsIntro: "Each theme has its own color, character direction, packaging language, and gift concept. Select a character to explore.",
      openCard: "Explore character", concept: "CHARACTER & GIFT CONCEPT", gift: "Gift concept", includes: "Concept elements", close: "Close character",
    },
    technology: {
      eyebrow: "04 / HOW IT WORKS", title: "A bridge between digital understanding and physical care.",
      intro: "The prototype connects information acquisition, emotion estimation, recommendation, electronic control, and mechanical execution in one modular system.",
      flow: ["Sense", "Estimate", "Match", "Control", "Dispense"], flowSub: ["Face + voice", "Multimodal AI", "Gift theme", "Pi + relay", "Physical gift"],
      modules: "Inside the system", gallery: "Engineering, made visible", diagrams: "Technical architecture blueprints",
      captions: ["Control-box integration and testing", "Circuit wiring and validation", "Modular mechanisms inside the machine"],
      diagramCaptions: ["Moodex system architecture and control flow", "Hardware and mechanical control system"],
      privacyTitle: "Privacy and choice are product requirements—not footnotes.",
      privacy: [
        { title: "Permission first", text: "Camera and microphone interaction should begin only with clear user authorization." },
        { title: "Local-first direction", text: "Local processing without saving or uploading facial photos is a design goal for future iterations, not a claimed completed feature." },
        { title: "User control", text: "Users should be able to skip sensing, question a result, and make their own emotional choice." },
      ],
      disclaimer: "Moodex estimates emotions for gift recommendation. It does not provide medical diagnosis, treatment, or a replacement for professional mental-health support.",
    },
    collection: {
      eyebrow: "05 / PRODUCT COLLECTION", title: "One emotional universe. Three ways to enter.",
      intro: "Our existing product collection moves from accessible comfort to original collectibles and responsive companions.",
      features: "Product highlights", conceptVisual: "ORIGINAL 3D-PRINTED COLLECTIBLES", handmade: "HANDMADE EMOTIONAL GIFTS", smart: "INTELLIGENT COMPANION PRODUCT",
    },
    lab: {
      eyebrow: "06 / INNOVATION LAB", title: "The gift is only the beginning.",
      intro: "Our interaction research feeds directly into Moodex Smart: future gifts that can sense, respond, and stay engaging beyond the first unboxing.",
      prototype: "R&D PHOTO", roadmap: "Interactive gift technology roadmap", connection: "One connected roadmap", connectionText: "Gesture recognition, virtual–physical control, sensing, and embedded prototyping are building blocks for higher-value intelligent companion products—not unrelated side projects.",
    },
    business: {
      eyebrow: "07 / BUSINESS MODEL", title: "A product ecosystem designed to grow with its users.",
      intro: "Moodex proposes three connected revenue streams and a product ladder that increases interaction, personalization, and long-term value.",
      revenues: [
        { n: "01", title: "Product Sales", text: "Emotion-themed gifts, original collectibles, and future intelligent companion products." },
        { n: "02", title: "Machine Deployment", text: "Potential placement and operation of emotional blind-box machines in suitable venues." },
        { n: "03", title: "Business Partnerships", text: "Collaboration with schools, malls, cultural brands, and other commercial organizations." },
      ],
      path: "The upgrade path", pathSub: "From a one-time surprise to continuing interaction",
      pathItems: ["Everyday comfort", "Original collectibility", "Responsive companionship"],
      value: "Differentiation · Continuing interaction · Added value · Potential repurchase",
      scenes: "Future application scenarios", scenesIntro: "AI-generated concept imagery explores where Moodex could go next. These are future scenarios, not completed commercial deployments.",
      ai: "AI FUTURE CONCEPT", campus: "Campus reward ecosystem", campusCaption: "Proposed campus pilot framework · Voluntary participation and privacy-first design · Planning stage",
    },
    progress: {
      eyebrow: "08 / OUR PROGRESS", title: "Built step by step, from question to prototype.",
      intro: "A transparent view of what the team has explored, built, and filed—and what comes next.",
      complete: "Achieved", current: "Accepted for filing", future: "Next chapter",
      patent: "UTILITY MODEL PATENT APPLICATION", date: "14 DEC 2026", patentTitle: "Emotion-aware smart blind-box vending device",
      patentText: "The application was officially accepted for filing. Both team members are listed as co-inventors.",
      warning: "Application acceptance ≠ patent authorization", photo: "Prototype development record",
    },
    team: {
      eyebrow: "09 / MEET OUR TEAM", title: "Two students. Complementary ways of thinking.",
      intro: "Emogy brings engineering and human-centered design together to build technology that feels useful, approachable, and responsible.",
      work: "REAL WORK, REAL PROTOTYPES", workText: "From user research and sketches to circuit boards and mechanical assembly, every part of Moodex has been shaped through hands-on collaboration.",
    },
    footer: {
      line1: "Empower Your Emotion.", line2: "A little surprise, a moment of care.",
      text: "Moodex explores how AI, creative products, and physical interaction can make everyday emotional care feel more personal.",
      conrad: "Created by Team Emogy for the Conrad Challenge.", top: "Back to top",
    },
    common: { menu: "Menu", close: "Close", zoom: "Enlarge image", language: "中文", next: "Next" },
  },
  zh: {
    nav: [
      { id: "story", label: "项目起源" }, { id: "research", label: "用户调研" }, { id: "solution", label: "产品方案" },
      { id: "technology", label: "核心技术" }, { id: "collection", label: "产品系列" }, { id: "business", label: "商业模式" }, { id: "team", label: "团队" },
    ],
    hero: {
      kicker: "康莱德创新挑战赛 · 学生科技创新", line1: "Empower Your", accent: "Emotion.",
      tagline: "一个小惊喜，一份温暖的关怀。",
      description: "Moodex 是人工智能驱动的情绪盲盒平台，连接科技、个性化礼物与日常情绪关怀。",
      primary: "探索 Moodex", secondary: "探索产品系列", prototype: "实体原型 · 已完成组装与测试",
      themes: "六种情绪，一份小小的关怀。", scroll: "向下探索",
    },
    stats: [
      { value: 586, suffix: "", label: "份问卷反馈" }, { value: 90.1, suffix: "%", label: "曾经历情绪自我安抚困难" },
      { value: 68.1, suffix: "%", label: "重视礼物与情绪的匹配" }, { value: 6, suffix: "", label: "种情绪主题" },
    ],
    story: {
      eyebrow: "01 / 项目起源", title: "一次校园任务，变成了一句“我们看见你”。",
      intro: "Moodex 源于一次校园互动装置设计任务。我们希望校园生活更加有趣，也希望学生的情绪不再被忽略。",
      body: "这个问题让两位学生组成团队。从草图、586 份问卷，到电子控制和反复的原型测试，一个想法逐渐成为真实的情绪盲盒机。",
      quote: "科技不仅应该让生活更加高效，也应该让生活更有温度。",
      steps: [
        { n: "01", title: "发现", text: "日常情绪真实存在，但自我安抚并不总是容易。" },
        { n: "02", title: "倾听", text: "用用户研究代替假设，理解真实需求、顾虑与设计重点。" },
        { n: "03", title: "想象", text: "将 AI 辅助互动、盲盒文化与实体礼物结合起来。" },
        { n: "04", title: "创造", text: "让草图成为电路、机械结构和完整的实体原型。" },
      ],
      sketchCaption: "从早期设计草图", testCaption: "到可运行的实体原型", teamCaption: "两种专业视角，一个共同产品",
    },
    research: {
      eyebrow: "02 / 用户需求与市场调研", title: "人们想要的，不只是另一次随机惊喜。",
      intro: "他们希望礼物真正与自己相关。我们的问卷围绕日常情绪需求、礼物期待、购买意愿与隐私顾虑展开。",
      sample: "共回收 586 份问卷", sampleNote: "百分比均以 n=586 计算；未额外假设全部问卷均通过有效性筛选。",
      explore: "探索调查结论", respondents: "的受访者", selected: "选择此项", multi: "多选题", single: "单选题",
      conclusion: "数据如何改变设计", conclusionText: "我们从“随机售卖”转向“相关性优先”的体验：先理解，再推荐，并把选择权交给用户。",
      note: "调查结果仅描述本次样本。购买意愿不等于实际销售表现，情绪体验也不是临床指标。",
    },
    solution: {
      eyebrow: "03 / 产品解决方案", title: "从一种情绪，到一份可以握住的关怀。",
      intro: "Moodex 将 AI 辅助情绪互动转化为个性化实体礼物，同时保持惊喜感与用户自主选择。",
      front: "机器外观", open: "模块化内部结构", real: "真实原型",
      steps: [
        { n: "01", title: "情绪互动", text: "在用户授权后，通过面部与语音互动开始体验。" },
        { n: "02", title: "AI 情绪估计", text: "分析多模态信号，估计用户可能的情绪状态。" },
        { n: "03", title: "个性化礼物推荐", text: "根据估计结果匹配情绪主题并推荐相应礼物。" },
        { n: "04", title: "领取情绪礼物", text: "控制系统驱动对应机构，释放实体盲盒。" },
      ],
      emotionsEyebrow: "认识情绪角色", emotionsTitle: "六种感受，六个小小世界。",
      emotionsIntro: "每种情绪都有独立色彩、角色方向、包装语言与礼物概念。点击角色即可探索。",
      openCard: "探索角色", concept: "角色与礼物概念", gift: "礼物概念", includes: "概念组成", close: "关闭角色详情",
    },
    technology: {
      eyebrow: "04 / 核心技术", title: "在数字理解与实体关怀之间，建立连接。",
      intro: "原型将信息采集、情绪估计、礼物推荐、电子控制与机械执行连接为一个模块化系统。",
      flow: ["采集", "估计", "匹配", "控制", "发放"], flowSub: ["面部 + 语音", "多模态 AI", "礼物主题", "树莓派 + 继电器", "实体礼物"],
      modules: "系统内部", gallery: "看得见的工程研发", diagrams: "技术架构蓝图",
      captions: ["控制盒集成与测试", "电路连接与验证", "机器内部的模块化发放机构"],
      diagramCaptions: ["Moodex 系统架构与控制流程", "硬件与机械控制系统"],
      privacyTitle: "隐私与自主选择是产品要求，而不是附注。",
      privacy: [
        { title: "授权优先", text: "只有在用户清晰授权后，才应开始摄像头与麦克风互动。" },
        { title: "本地处理方向", text: "在本地处理且不保存、不上传面部照片，是未来迭代的设计目标，并非宣称当前已经实现的功能。" },
        { title: "用户自主", text: "用户应可以跳过客体感测、质疑估计结果，并自主决定自己的情绪选择。" },
      ],
      disclaimer: "Moodex 的情绪估计仅用于礼物推荐，不提供医学诊断或治疗，也不能替代专业心理健康支持。",
    },
    collection: {
      eyebrow: "05 / 产品系列", title: "一个情绪世界，三种进入方式。",
      intro: "现有产品系列涵盖日常情绪陪伴、原创收藏玩偶与智能交互陪伴产品。",
      features: "产品特点", conceptVisual: "原创三维打印收藏玩偶", handmade: "手工情绪礼物", smart: "智能陪伴产品",
    },
    lab: {
      eyebrow: "06 / 创新实验室", title: "礼物，只是开始。",
      intro: "交互研究将直接服务于 Moodex Smart：让未来的礼物能够感知、回应，并在首次拆盒之后持续带来互动。",
      prototype: "研发照片", roadmap: "智能交互礼物技术路线", connection: "一条相连的研发路线", connectionText: "手势识别、虚实控制、智能感知和嵌入式原型，都是高附加值智能陪伴产品的技术基础，而不是与 Moodex 无关的独立项目。",
    },
    business: {
      eyebrow: "07 / 商业模式", title: "与用户共同生长的产品生态。",
      intro: "Moodex 提出三种相互连接的潜在收入来源，并通过产品升级持续提升互动、个性化与长期价值。",
      revenues: [
        { n: "01", title: "产品销售", text: "情绪礼物、原创收藏品，以及未来智能陪伴产品。" },
        { n: "02", title: "设备投放", text: "探索情绪盲盒设备在适合场所的投放与运营。" },
        { n: "03", title: "商业合作", text: "与学校、商场、文创品牌及其他商业机构合作。" },
      ],
      path: "产品升级路径", pathSub: "从一次性惊喜到持续互动",
      pathItems: ["日常情绪陪伴", "原创收藏价值", "智能交互陪伴"],
      value: "产品差异化 · 持续互动 · 产品附加值 · 潜在复购",
      scenes: "未来应用场景", scenesIntro: "以下 AI 概念图探索 Moodex 的未来方向，均为未来应用场景，不代表已经完成商业部署。",
      ai: "AI 未来场景概念", campus: "校园激励生态", campusCaption: "校园试点构想 · 自愿参与与隐私优先 · 规划阶段",
    },
    progress: {
      eyebrow: "08 / 研发历程与知识产权", title: "从问题到原型，一步一个脚印。",
      intro: "真实呈现团队已经完成的探索、研发与申请，以及下一阶段的方向。",
      complete: "已完成", current: "申请已受理", future: "下一阶段",
      patent: "实用新型专利申请", date: "2026.12.14", patentTitle: "基于情绪识别的智能盲盒售卖装置",
      patentText: "该申请已正式获得受理，两位团队成员均列为共同发明人。",
      warning: "专利申请受理 ≠ 获得专利授权", photo: "原型研发记录",
    },
    team: {
      eyebrow: "09 / 团队介绍", title: "两位学生，两种互补的思考方式。",
      intro: "Emogy 将工程研发与以人为本的设计结合，让科技真正可用、亲近，并且负责任。",
      work: "真实研发，真实原型", workText: "从用户研究、设计草图，到电路板与机械组装，Moodex 的每个部分都来自团队的亲手实践与协作。",
    },
    footer: {
      line1: "Empower Your Emotion.", line2: "一个小惊喜，一份温暖的关怀。",
      text: "Moodex 探索如何通过人工智能、创意产品与实体互动，为日常生活提供更加个性化的情绪关怀体验。",
      conrad: "由 Emogy 团队为康莱德创新挑战赛创作。", top: "返回顶部",
    },
    common: { menu: "菜单", close: "关闭", zoom: "放大图片", language: "EN", next: "下一步" },
  },
} as const;
