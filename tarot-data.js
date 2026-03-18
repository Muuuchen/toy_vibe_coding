// 塔罗牌数据 - 包含78张牌（22张大阿卡纳 + 56张小阿卡纳）
const TAROT_DATA = {
    // 大阿卡纳 (Major Arcana) - 22张
    majorArcana: [
        {
            id: 0,
            name: "愚人",
            nameEn: "The Fool",
            romanNum: "0",
            element: "空气",
            keywords: ["新的开始", "冒险", "纯真", "自由", "信任"],
            meaning: {
                upright: "愚人代表着新的开始和无限的潜能。这是一张充满冒险精神的牌，鼓励你跟随直觉，勇敢踏入未知。它象征着纯真的心态和对生命的信任，提醒你保持开放和好奇。",
                reversed: "逆位的愚人可能暗示着鲁莽行事、缺乏计划或无视警告。也可能表示因恐惧而不敢冒险，或是被表象迷惑而做出错误判断。需要更加谨慎和理性。"
            },
            symbolism: "愚人背对着悬崖，望向天空，代表对未来的憧憬和无畏。他手中的白玫瑰象征纯真，包袱里的东西代表过去的经验。小狗在他脚边，既代表忠诚也代表本能的警告。",
            career: "工作上可能出现新的机会或转折点，适合跳槽、创业或尝试新的领域。保持开放心态，但也要做好基本规划。",
            love: "感情中可能遇到新的人，或关系进入新阶段。单身者有望开始新恋情，有伴侣者关系将更加自由开放。",
            wealth: "财务方面可能有意外之财或新的投资机会，但要谨慎评估风险，避免冲动消费。",
            health: "身体状态良好，充满活力。适合开始新的运动计划或健康习惯，但要注意安全。",
            image: "🃏",
            color: "金黄色"
        },
        {
            id: 1,
            name: "魔术师",
            nameEn: "The Magician",
            romanNum: "I",
            element: "空气",
            keywords: ["创造", "意志力", "显化", "专注", "技能"],
            meaning: {
                upright: "魔术师象征着将想法化为现实的强大能力。他代表你拥有实现目标所需的一切资源，关键在于专注意志力和运用技能。这是一张充满创造力和显化力量的牌。",
                reversed: "逆位魔术师可能表示技能被误用、欺骗或操纵。也可能暗示缺乏专注力、资源浪费或对自己能力的不信任。需要重新审视动机和方法。"
            },
            symbolism: "魔术师头顶无限符号，一手指天一手指地，象征如其在上，如其在下。桌上的四大元素道具代表他掌控一切资源。红色袍子象征行动，白色内衣象征纯洁。",
            career: "工作上展现出色的专业能力和创造力。是推进项目、展示才华的好时机，有望获得晋升或重要机会。",
            love: "感情中充满魅力和吸引力，能够主动创造浪漫。单身者容易吸引到心仪对象，有伴侣者关系更加和谐。",
            wealth: "财务能力出众，善于创造收入。适合开展副业、投资或利用自己的技能赚钱。",
            health: "身体状态良好，有充足的精力。适合学习新的健康技能，如冥想、瑜伽或其他养生方法。",
            image: "🎩",
            color: "红色"
        },
        {
            id: 2,
            name: "女祭司",
            nameEn: "The High Priestess",
            romanNum: "II",
            element: "水",
            keywords: ["直觉", "神秘", "内在智慧", "潜意识", "静候"],
            meaning: {
                upright: "女祭司代表内在智慧和直觉的力量。她邀请你倾听内心的声音，相信直觉而非表象。这是一张关于神秘、反思和潜意识的牌，提示有些事情尚未到揭露的时机，需要耐心等待。",
                reversed: "逆位女祭司可能表示忽视直觉、被表象迷惑或秘密被揭露。也可能暗示过度隐藏自己的感受，或在感情中不够坦诚。需要重新连接内在的声音。"
            },
            symbolism: "女祭司坐在黑白两柱之间，代表对立面的平衡。她身后的帷幕隐藏了背后的真相。脚下的新月象征女性的神秘力量。手中的卷轴写着TORA，代表神圣法则。",
            career: "工作上需要更多倾听直觉，而非仅凭逻辑。某些信息可能尚未明朗，保持耐心等待时机成熟。",
            love: "感情充满神秘感和深度连接。单身者可能会遇到有精神共鸣的人，有伴侣者关系更加亲密和理解。",
            wealth: "财务方面需要凭直觉做判断。某些投资机会可能隐藏着，保持警觉等待合适时机。",
            health: "关注身体的直觉信号，如疲劳或紧张。适合进行冥想、瑜伽或能量疗法来平衡身心。",
            image: "🌙",
            color: "蓝色"
        },
        {
            id: 3,
            name: "皇后",
            nameEn: "The Empress",
            romanNum: "III",
            element: "土",
            keywords: ["丰饶", "母性", "自然", "创造力", "享受"],
            meaning: {
                upright: "皇后象征丰饶、母性和创造力的能量。她代表与自然的连接、感官的享受和生命的孕育。这是一张关于滋养、生长和丰盛收获的牌，鼓励你拥抱生活中的美好和创造力。",
                reversed: "逆位皇后可能表示创造力的阻碍、过度依赖或缺乏自我价值感。也可能暗示对物质享受的过度追求，或在关系中过于控制。需要重新平衡付出与接受。"
            },
            symbolism: "皇后坐在丰收的麦田中，周围是盛开的树木和流水。她手持权杖，头戴星冠，身上有象征爱与美的金星符号。这一切都象征着丰盛、创造力和母性力量。",
            career: "工作上充满创造力和生产力，项目会蓬勃发展。适合开展新的创意项目或与他人合作，共同创造价值。",
            love: "感情充满温暖和滋养。单身者容易吸引到细心体贴的伴侣，有伴侣者关系更加甜蜜和相互支持。",
            wealth: "财务方面非常丰盛，收入稳定增长。适合投资、创业或享受物质生活的乐趣。",
            health: "身体健康状况良好，充满活力。适合进行户外运动、园艺或任何与自然相关的活动。",
            image: "🌸",
            color: "绿色"
        },
        {
            id: 4,
            name: "皇帝",
            nameEn: "The Emperor",
            romanNum: "IV",
            element: "火",
            keywords: ["权威", "结构", "控制", "父性", "秩序"],
            meaning: {
                upright: "皇帝代表权威、结构和控制的力量。他象征着秩序、纪律和理性的思维。这是一张关于建立稳定基础、承担责任和展现领导力的牌，鼓励你用智慧和策略来应对挑战。",
                reversed: "逆位皇帝可能表示独裁、控制欲过强或僵化的思维。也可能暗示缺乏纪律、逃避责任或对权威的反叛。需要重新审视权力结构和规则。"
            },
            symbolism: "皇帝端坐在宝座上，身披铠甲，手持权杖和圆球，象征他对物质世界的统治。背景是荒凉的山脉，代表他的理性思维和坚定的意志。宝座上有公羊头，象征白羊座的力量。",
            career: "工作上展现出强大的领导能力和决策力。适合争取晋升、管理团队或建立新的工作秩序和流程。",
            love: "感情中可能显得较为理性和保守，但能够提供稳定和安全感。单身者容易被成熟稳重的对象吸引。",
            wealth: "财务方面注重长期规划和稳定积累。适合进行保守投资、购买房产或建立财务安全网。",
            health: "需要关注身体的结构和骨骼健康。适合进行力量训练、瑜伽或其他能够增强身体稳定性的运动。",
            image: "👑",
            color: "红色"
        }
    ],

    // 更多大阿卡纳牌（简化数据）
    majorArcanaExtended: [
        { id: 5, name: "教皇", nameEn: "The Hierophant", romanNum: "V", keywords: ["传统", "信仰", "教导", "精神指引"], image: "✝️", element: "土" },
        { id: 6, name: "恋人", nameEn: "The Lovers", romanNum: "VI", keywords: ["爱情", "选择", "和谐", "结合"], image: "💕", element: "风" },
        { id: 7, name: "战车", nameEn: "The Chariot", romanNum: "VII", keywords: ["胜利", "意志力", "控制", "前进"], image: "🛡️", element: "水" },
        { id: 8, name: "力量", nameEn: "Strength", romanNum: "VIII", keywords: ["勇气", "耐心", "内在力量", "compassion"], image: "🦁", element: "火" },
        { id: 9, name: "隐士", nameEn: "The Hermit", romanNum: "IX", keywords: ["独处", "内省", "寻求真理", "智慧"], image: "🕯️", element: "土" },
        { id: 10, name: "命运之轮", nameEn: "Wheel of Fortune", romanNum: "X", keywords: ["变化", "命运", "转折", "机遇"], image: "☸️", element: "火" },
        { id: 11, name: "正义", nameEn: "Justice", romanNum: "XI", keywords: ["公正", "真理", "因果", "责任"], image: "⚖️", element: "风" },
        { id: 12, name: "倒吊人", nameEn: "The Hanged Man", romanNum: "XII", keywords: ["牺牲", "等待", "新视角", "放下"], image: "🙃", element: "水" },
        { id: 13, name: "死神", nameEn: "Death", romanNum: "XIII", keywords: ["转变", "结束", "新生", "放下过去"], image: "💀", element: "水" },
        { id: 14, name: "节制", nameEn: "Temperance", romanNum: "XIV", keywords: ["平衡", "调和", "耐心", "适度"], image: "🏺", element: "火" },
        { id: 15, name: "恶魔", nameEn: "The Devil", romanNum: "XV", keywords: ["束缚", "诱惑", "物质主义", "恐惧"], image: "😈", element: "土" },
        { id: 16, name: "塔", nameEn: "The Tower", romanNum: "XVI", keywords: ["突变", "觉醒", "破坏", "启示"], image: "⚡", element: "火" },
        { id: 17, name: "星星", nameEn: "The Star", romanNum: "XVII", keywords: ["希望", "灵感", "宁静", "指引"], image: "⭐", element: "风" },
        { id: 18, name: "月亮", nameEn: "The Moon", romanNum: "XVIII", keywords: ["幻觉", "潜意识", "恐惧", "神秘"], image: "🌙", element: "水" },
        { id: 19, name: "太阳", nameEn: "The Sun", romanNum: "XIX", keywords: ["成功", "喜悦", "活力", "清晰"], image: "☀️", element: "火" },
        { id: 20, name: "审判", nameEn: "Judgement", romanNum: "XX", keywords: ["重生", "觉醒", "救赎", "召唤"], image: "📯", element: "火" },
        { id: 21, name: "世界", nameEn: "The World", romanNum: "XXI", keywords: ["完成", "圆满", "整合", "成就"], image: "🌍", element: "土" }
    ],

    // 小阿卡纳 - 权杖牌组 (Wands)
    wands: [
        { id: 100, name: "权杖首牌", nameEn: "Ace of Wands", number: 1, keywords: ["新开始", "灵感", "创造", "潜力"], image: "🪄", element: "火" },
        { id: 101, name: "权杖二", nameEn: "Two of Wands", number: 2, keywords: ["计划", "决策", "远见", "等待"], image: "⚔️", element: "火" },
        { id: 102, name: "权杖三", nameEn: "Three of Wands", number: 3, keywords: ["展望", "扩展", "合作", "进展"], image: "🚢", element: "火" },
        { id: 103, name: "权杖四", nameEn: "Four of Wands", number: 4, keywords: ["庆祝", "和谐", "稳定", "喜悦"], image: "🏛️", element: "火" },
        { id: 104, name: "权杖五", nameEn: "Five of Wands", number: 5, keywords: ["冲突", "竞争", "挑战", "多样性"], image: "🥊", element: "火" },
        { id: 105, name: "权杖六", nameEn: "Six of Wands", number: 6, keywords: ["胜利", "认可", "好消息", "自信"], image: "🏆", element: "火" },
        { id: 106, name: "权杖七", nameEn: "Seven of Wands", number: 7, keywords: ["防御", "坚持", "勇气", "立场"], image: "🛡️", element: "火" },
        { id: 107, name: "权杖八", nameEn: "Eight of Wands", number: 8, keywords: ["速度", "行动", "进展", "旅行"], image: "⚡", element: "火" },
        { id: 108, name: "权杖九", nameEn: "Nine of Wands", number: 9, keywords: ["韧性", "准备", "警觉", "最后防线"], image: "🕯️", element: "火" },
        { id: 109, name: "权杖十", nameEn: "Ten of Wands", number: 10, keywords: ["负担", "责任", "压力", "成就"], image: "🏔️", element: "火" },
        { id: 110, name: "权杖侍从", nameEn: "Page of Wands", number: 11, keywords: ["探索", "热情", "新想法", "信使"], image: "📜", element: "火" },
        { id: 111, name: "权杖骑士", nameEn: "Knight of Wands", number: 12, keywords: ["冒险", "冲动", "魅力", "行动"], image: "🏇", element: "火" },
        { id: 112, name: "权杖王后", nameEn: "Queen of Wands", number: 13, keywords: ["自信", "热情", "独立", "创造力"], image: "👑", element: "火" },
        { id: 113, name: "权杖国王", nameEn: "King of Wands", number: 14, keywords: ["领导力", "远见", "创业", "魅力"], image: "🦁", element: "火" }
    ],

    // 小阿卡纳 - 圣杯牌组 (Cups)
    cups: [
        { id: 200, name: "圣杯首牌", nameEn: "Ace of Cups", number: 1, keywords: ["新的情感", "直觉", "爱", "精神满足"], image: "🏆", element: "水" },
        { id: 201, name: "圣杯二", nameEn: "Two of Cups", number: 2, keywords: ["伴侣", "和谐", "结合", "相互吸引"], image: "💕", element: "水" },
        { id: 202, name: "圣杯三", nameEn: "Three of Cups", number: 3, keywords: ["庆祝", "友谊", "快乐", "社交"], image: "🥂", element: "水" },
        { id: 203, name: "圣杯四", nameEn: "Four of Cups", number: 4, keywords: ["不满", "沉思", "错失机会", "内省"], image: "🤔", element: "水" },
        { id: 204, name: "圣杯五", nameEn: "Five of Cups", number: 5, keywords: ["失落", "悲伤", "失望", "遗憾"], image: "😢", element: "水" },
        { id: 205, name: "圣杯六", nameEn: "Six of Cups", number: 6, keywords: ["怀旧", "童年", "回忆", "礼物"], image: "🎁", element: "水" },
        { id: 206, name: "圣杯七", nameEn: "Seven of Cups", number: 7, keywords: ["幻想", "选择", "梦想", "幻觉"], image: "🌈", element: "水" },
        { id: 207, name: "圣杯八", nameEn: "Eight of Cups", number: 8, keywords: ["放弃", "寻找", "离开", "寻求更多"], image: "🚶", element: "水" },
        { id: 208, name: "圣杯九", nameEn: "Nine of Cups", number: 9, keywords: ["满足", "愿望成真", "幸福", "享受"], image: "😊", element: "水" },
        { id: 209, name: "圣杯十", nameEn: "Ten of Cups", number: 10, keywords: ["家庭幸福", "和谐", "圆满", "情感满足"], image: "👨‍👩‍👧‍👦", element: "水" },
        { id: 210, name: "圣杯侍从", nameEn: "Page of Cups", number: 11, keywords: ["情感讯息", "直觉", "创意", "敏感"], image: "💌", element: "水" },
        { id: 211, name: "圣杯骑士", nameEn: "Knight of Cups", number: 12, keywords: ["浪漫", "追求者", "理想主义", "邀请"], image: "🐴", element: "水" },
        { id: 212, name: "圣杯王后", nameEn: "Queen of Cups", number: 13, keywords: ["同理心", "直觉", "关怀", "情感深度"], image: "👸", element: "水" },
        { id: 213, name: "圣杯国王", nameEn: "King of Cups", number: 14, keywords: ["情感成熟", "智慧", "平衡", "外交官"], image: "🤴", element: "水" }
    ],

    // 小阿卡纳 - 宝剑牌组 (Swords)
    swords: [
        { id: 300, name: "宝剑首牌", nameEn: "Ace of Swords", number: 1, keywords: ["突破", "清晰", "真理", "新想法"], image: "⚔️", element: "风" },
        { id: 301, name: "宝剑二", nameEn: "Two of Swords", number: 2, keywords: ["两难", "僵局", "回避", "平衡"], image: "⚖️", element: "风" },
        { id: 302, name: "宝剑三", nameEn: "Three of Swords", number: 3, keywords: ["心痛", "悲伤", "背叛", "分离"], image: "💔", element: "风" },
        { id: 303, name: "宝剑四", nameEn: "Four of Swords", number: 4, keywords: ["休息", "恢复", "冥想", "内省"], image: "🛏️", element: "风" },
        { id: 304, name: "宝剑五", nameEn: "Five of Swords", number: 5, keywords: ["冲突", "胜利", "不择手段", "紧张"], image: "⚡", element: "风" },
        { id: 305, name: "宝剑六", nameEn: "Six of Swords", number: 6, keywords: ["过渡", "离开", "疗愈", "前进"], image: "⛵", element: "风" },
        { id: 306, name: "宝剑七", nameEn: "Seven of Swords", number: 7, keywords: ["欺骗", "策略", "偷偷摸摸", "机智"], image: "🦊", element: "风" },
        { id: 307, name: "宝剑八", nameEn: "Eight of Swords", number: 8, keywords: ["限制", "束缚", "恐惧", "无助"], image: "🔗", element: "风" },
        { id: 308, name: "宝剑九", nameEn: "Nine of Swords", number: 9, keywords: ["焦虑", "噩梦", "担忧", "内疚"], image: "😰", element: "风" },
        { id: 309, name: "宝剑十", nameEn: "Ten of Swords", number: 10, keywords: ["结束", "失败", "背叛", "低谷"], image: "🗡️", element: "风" },
        { id: 310, name: "宝剑侍从", nameEn: "Page of Swords", number: 11, keywords: ["好奇心", "警觉", "新想法", "坦诚"], image: "📨", element: "风" },
        { id: 311, name: "宝剑骑士", nameEn: "Knight of Swords", number: 12, keywords: ["行动", "冲动", "决心", "急速"], image: "⚡", element: "风" },
        { id: 312, name: "宝剑王后", nameEn: "Queen of Swords", number: 13, keywords: ["独立", "清晰", "诚实", "智慧"], image: "🦉", element: "风" },
        { id: 313, name: "宝剑国王", nameEn: "King of Swords", number: 14, keywords: ["权威", "逻辑", "公正", "领导力"], image: "⚖️", element: "风" }
    ],

    // 小阿卡纳 - 星币牌组 (Pentacles)
    pentacles: [
        { id: 400, name: "星币首牌", nameEn: "Ace of Pentacles", number: 1, keywords: ["新机会", "财富", "实现", "物质稳定"], image: "💰", element: "土" },
        { id: 401, name: "星币二", nameEn: "Two of Pentacles", number: 2, keywords: ["平衡", "适应", "时间管理", "多任务"], image: "⚖️", element: "土" },
        { id: 402, name: "星币三", nameEn: "Three of Pentacles", number: 3, keywords: ["团队合作", "技能", "认可", "品质"], image: "🏗️", element: "土" },
        { id: 403, name: "星币四", nameEn: "Four of Pentacles", number: 4, keywords: ["保守", "控制", "固执", "安全感"], image: "🔒", element: "土" },
        { id: 404, name: "星币五", nameEn: "Five of Pentacles", number: 5, keywords: ["困难", "贫困", "孤立", "挑战"], image: "❄️", element: "土" },
        { id: 405, name: "星币六", nameEn: "Six of Pentacles", number: 6, keywords: ["慷慨", "给予", "分享", "平衡"], image: "🎁", element: "土" },
        { id: 406, name: "星币七", nameEn: "Seven of Pentacles", number: 7, keywords: ["评估", "等待", "耐心", "成长"], image: "🌱", element: "土" },
        { id: 407, name: "星币八", nameEn: "Eight of Pentacles", number: 8, keywords: ["学徒", "专注", "技能发展", "勤奋"], image: "🔨", element: "土" },
        { id: 408, name: "星币九", nameEn: "Nine of Pentacles", number: 9, keywords: ["独立", "享受", "自给自足", "优雅"], image: "🦚", element: "土" },
        { id: 409, name: "星币十", nameEn: "Ten of Pentacles", number: 10, keywords: ["财富", "家庭", "传承", "长期稳定"], image: "🏛️", element: "土" },
        { id: 410, name: "星币侍从", nameEn: "Page of Pentacles", number: 11, keywords: ["新机会", "学习", "实用", "好消息"], image: "📋", element: "土" },
        { id: 411, name: "星币骑士", nameEn: "Knight of Pentacles", number: 12, keywords: ["勤奋", "责任", "稳定", "务实"], image: "🐎", element: "土" },
        { id: 412, name: "星币王后", nameEn: "Queen of Pentacles", number: 13, keywords: ["滋养", "实用", "财务智慧", "关怀"], image: "🌺", element: "土" },
        { id: 413, name: "星币国王", nameEn: "King of Pentacles", number: 14, keywords: ["成功", "财富", "稳定", "企业家"], image: "👔", element: "土" }
    ]
};

// 牌阵配置
const SPREAD_CONFIG = {
    single: {
        name: "单张牌",
        count: 1,
        positions: ["当下指引"],
        description: "适合快速获得对当前情况的指引和洞察"
    },
    three: {
        name: "三张牌",
        count: 3,
        positions: ["过去", "现在", "未来"],
        description: "经典的时间之流牌阵，揭示事情的发展脉络"
    },
    celtic: {
        name: "凯尔特十字",
        count: 10,
        positions: [
            "当前状况", "阻碍/帮助", "基础", "过去", "未来", 
            "自我", "环境", "希望/恐惧", "结果"
        ],
        description: "最全面的牌阵之一，深入解析问题的各个层面"
    },
    horseshoe: {
        name: "马蹄形",
        count: 7,
        positions: [
            "过去", "现在", "隐藏因素", "建议", "环境", "最佳行动", "结果"
        ],
        description: "提供全面的分析和实用的行动建议"
    }
};

// 元素含义
const ELEMENT_MEANINGS = {
    "火": {
        qualities: "热情、行动力、创造力、意志力",
        represents: "能量、激情、灵感、转变",
        advice: "采取行动，追随你的热情，勇敢表达自我"
    },
    "水": {
        qualities: "情感、直觉、流动、接受",
        represents: "感受、关系、潜意识、疗愈",
        advice: "倾听内心，允许情感流动，信任直觉"
    },
    "风": {
        qualities: "思维、沟通、逻辑、变化",
        represents: "思想、观念、交流、挑战",
        advice: "保持开放心态，清晰表达，理性分析"
    },
    "土": {
        qualities: "稳定、务实、物质、耐心",
        represents: "身体、财富、工作、实现",
        advice: "脚踏实地，注重实际，稳步前进"
    }
};

// 数字含义
const NUMBER_MEANINGS = {
    1: "新的开始、潜能、独立、创始",
    2: "平衡、选择、关系、对立统一",
    3: "创造、表达、成长、扩展",
    4: "稳定、基础、秩序、实现",
    5: "变化、冲突、自由、挑战",
    6: "和谐、责任、服务、关爱",
    7: "内省、灵性、寻求真理、评估",
    8: "力量、成功、成就、转变",
    9: "完成、智慧、整合、放手",
    10: "结束与新开始、圆满、结果",
    11: "信使、学习、新机会、信息",
    12: "行动、冒险、冲动、探索",
    13: "成熟、独立、关怀、滋养",
    14: "掌控、权威、成就、领导力"
};
