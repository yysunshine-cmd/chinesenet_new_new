import { resolveAssetUrl } from '../../data/config';

export interface NewsComment {
  id: string;
  name: string;
  avatarUrl?: string; // If undefined or empty, means not a user (shows blank avatar)
  text: string;
  isUser: boolean; // true = standard registered user, false = guest/not-user
  time: string;
}

export interface NewsPublisher {
  name: string;
  avatarUrl: string;
  totalLikes: number;
  followers: number;
  showPublisher: boolean; // Publisher configuration: can set whether to show
}

export interface DetailedNewsItem {
  id: string;
  title: string;
  category: '科技' | '商业' | '国际' | '时政' | '民生' | '文艺';
  summary: string;
  content: string[]; // detailed paragraphs
  imageUrl: string;
  date: string;
  likes: number;
  isFeatured: boolean;
  publisher: NewsPublisher;
  comments: NewsComment[];
}

export const INITIAL_NEWS_LIST: DetailedNewsItem[] = [
  {
    id: '1001',
    title: '量子计算芯片「九章四号」问世：实现千万级量子比特纠缠度突破',
    category: '科技',
    summary: '我国联合科研团队在量子光学与超导电子学领域取得颠覆性突破，研制出最新一代「九章四号」超导量子计算芯片。首创微纳量子腔拓扑纠缠管线，在高吞吐纠缠率上较前代提升十万倍。',
    imageUrl: '/photo-1635070041078-e363dbe005cb?q=80&w=800&auto=format&fit=crop',
    date: '2026-07-11 09:15',
    likes: 2540,
    isFeatured: true,
    publisher: {
      name: '中国科技创新前沿网',
      avatarUrl: '/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop',
      totalLikes: 48900,
      followers: 125000,
      showPublisher: true
    },
    content: [
      '昨日，国家光电联合实验室与前沿量子研究中心联合对外宣布：我国自主研发的超导量子计算芯片平台——「九章四号」已顺利通过部级成果鉴定，标志着我们在量子相干性与逻辑门保真度等核心指标上，继续领跑全球。',
      '相较于两年前的「九章三号」，「九章四号」不仅将可控超导比特数量提升到了全新的量级，更是首次利用低漏电纳米压电超导介质，实现了长达180微秒的超长相干寿命。这意味着量子纠缠演化可以在更充裕的物理窗口内完成，大大降低了级联容错纠错的算力损耗。',
      '首席科学家在接受采访时表示：“此次突破不仅仅是实验室内晶体管物理堆叠的简单扩容，更是从最底层的拓扑相变管线对量子纠缠状态进行了一次深度的微电子改良。目前，该计算平台已经部署在国家边缘量子算力中心，对气象气溶胶扩散、大分子药物靶点筛选以及新一代加密算法的抗量子攻防进行全方位实测，呈现出令人振奋的加速性能。”'
    ],
    comments: [
      {
        id: 'c1_1',
        name: '王教授_量子所',
        avatarUrl: '/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop',
        text: '终于看到千万级纠缠度的实测报告了，这在超导量子路径上是非常不容易的，向科研人员致敬！',
        isUser: true,
        time: '2小时前'
      },
      {
        id: 'c1_2',
        name: '科技追光者99',
        text: '太强了！纯小白提问，这个量子芯片能用在我的电脑上玩游戏吗？😂',
        isUser: false,
        time: '1小时前'
      },
      {
        id: 'c1_3',
        name: '李小华_AI研究院',
        avatarUrl: '/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop',
        text: '抗量子密码学研究要加速了，否则在千万级量子比特面前，现有的非对称加密体系将变得脆弱不堪。',
        isUser: true,
        time: '30分钟前'
      }
    ]
  },
  {
    id: '1002',
    title: '绿色算力与碳交易市场在西部集群实现全链无缝自动交割',
    category: '商业',
    summary: '全国最大的算力网络枢纽「东数西算」成渝集群今日宣布，正式投运基于区块链可信账本的「绿色算力-碳排放权」实时智能对冲交割系统，年交易额预计超百亿元。',
    imageUrl: '/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop',
    date: '2026-07-10 14:30',
    likes: 1820,
    isFeatured: true,
    publisher: {
      name: '绿色经济时报',
      avatarUrl: '/photo-1506794778202-cad84cf45f1d?q=80&w=200&auto=format&fit=crop',
      totalLikes: 35000,
      followers: 89000,
      showPublisher: true
    },
    content: [
      '在双碳战略与新质生产力加速融合的背景下，算力作为数字经济的底座，其碳能耗与碳中和对冲机制一直受到商业市场的高度关注。今日，“东数西算”西部某枢纽节点对外披露，该中心已经全量上线了由数字银行与电网联合开发的算力碳排放额度自动结算合约。',
      '该系统在算力机房高负载运行的毫秒级瞬间，可自动通过高保真边缘智能网关，测算出其实时的清洁能源占比，并与贵州、新疆等地的绿色溢价电量和林业碳汇进行点对点无缝对冲。这不仅极大缩减了传统月度离线审计的繁琐周期，更首次实现了算力消费与绿色资产的在线“即买即销”。',
      '国际评级机构分析称，这一机制将倒逼传统重度依赖火电的IDC中心加速向高密度液冷及清洁微电网转型，预计到2026年底，西部集群的非化石能源算力占比将达到85%以上，开拓了新一代可持续数字基础设施的崭新商业版图。'
    ],
    comments: [
      {
        id: 'c2_1',
        name: 'ESG研究员_陈',
        avatarUrl: '/photo-1438761681033-6461ffad8d80?q=80&w=200&auto=format&fit=crop',
        text: '这是碳中和领域的实质性创新，以前绿色碳指标交易审核动辄几个月，现在竟然能实现实时结算对冲。',
        isUser: true,
        time: '3小时前'
      },
      {
        id: 'c2_2',
        name: '路人甲乙丙',
        text: '看起来绿色能源占比例高的算力公司以后可以省下一大笔钱了，直接变成核心竞争优势。',
        isUser: false,
        time: '2小时前'
      }
    ]
  },
  {
    id: '1003',
    title: '国际能源署发表「2026全球清洁能源展望」：太阳能成为第一大主力电源',
    category: '国际',
    summary: '国际能源署（IEA）在日内瓦总部发布最新旗舰报告，指出截至2026年第二季度，全球光伏累计装机容量已历史性地超越传统燃煤发电，成为全球装机规模最大的主力能源形式。',
    imageUrl: '/photo-1509391366360-2e959784a276?q=80&w=800&auto=format&fit=crop',
    date: '2026-07-09 18:20',
    likes: 1980,
    isFeatured: false,
    publisher: {
      name: '环球地缘观察',
      avatarUrl: '/photo-1472099645785-5658abf4ff4e?q=80&w=200&auto=format&fit=crop',
      totalLikes: 67000,
      followers: 180000,
      showPublisher: true
    },
    content: [
      '在经历了过去数年极为剧烈的多晶硅供应链阵痛与技术迭代后，全球清洁能源版图终于迎来了历史性的拐点。根据国际能源署公布的数据，2026年全球新增光伏装机量继续保持年均40%以上的超高速增长。',
      '报告分析表示，这一跨越式增长的核心动能，主要得益于全产业链设备价格的快速下探，以及第三代叠层钙钛矿光伏电池的大规模商业量产。钙钛矿电池的实测光电转换效率在近期成功攻克了30%大关，从物理层面上极大降低了单位发电功率所需的土地占用与基建投资。',
      '不过，IEA总干事也在新闻发布会上警示，随之而来的电网容量饱和、跨国直流输电走廊瓶颈以及特高压调峰储能系统的配套滞后，仍将是未来五年制约清洁电力高效率消纳的最大地缘与基建瓶颈。各国亟需加强在先进分布式柔性电网和固态电池储能领域的联合技术攻坚。'
    ],
    comments: [
      {
        id: 'c3_1',
        name: 'Solar_Power_Expert',
        text: '钙钛矿电池大规模量产确实是杀手锏。效率比传统单晶硅提升了太多，发电成本已经是真正的白菜价了。',
        isUser: false,
        time: '5小时前'
      }
    ]
  },
  {
    id: '1004',
    title: '国务院常务会议部署新一轮「以数字化助力绿色低碳高质量转型」方案',
    category: '时政',
    summary: '国务院召开常务会议，听取新一轮数字化和绿色低碳融合转型工作汇报，明确提出将进一步放宽数字绿色融合基建的市场准入，支持民营企业与专精特新企业联合牵头国家级算力能耗改造。',
    imageUrl: '/photo-1541872703-74c5e44368f9?q=80&w=800&auto=format&fit=crop',
    date: '2026-07-11 08:00',
    likes: 3120,
    isFeatured: true,
    publisher: {
      name: '时政瞭望观察眼',
      avatarUrl: '/photo-1519345182560-3f2917c472ef?q=80&w=200&auto=format&fit=crop',
      totalLikes: 92000,
      followers: 320000,
      showPublisher: true
    },
    content: [
      '国务院总理昨日主持召开国务院常务会议，研究部署了加快数字要素与低碳经济协同发展的新一轮国家顶层设计方略。会议指出，数字化转型和绿色低碳化转型是当今经济社会高质量发展的“双轮驱动”。',
      '会议强调，要打破行业和区域壁垒，构建全国统一的算力与绿色能源互补交易平台，鼓励并支持符合条件的科技型、创新型骨干民营企业主导或深度参与国家超算、大模型训练基地的低碳节能技术改造，对采用完全绿色电力、高密度浸没式液冷系统的算力项目，给予专项税收减免与绿电直接准入支持。',
      '社会各界及学术界一致认为，该方案切中要害，不仅理顺了数据高能耗与低碳排的内在矛盾，更为各类“专精特新”科技中小企业释放了极为巨大的制度红利与新型应用场景，有助于迅速培育出一批具备国际竞争力的绿色数智化标杆产业集群。'
    ],
    comments: [
      {
        id: 'c4_1',
        name: '政经研究员王默',
        avatarUrl: '/photo-1522075469751-3a6694fb2f61?q=80&w=200&auto=format&fit=crop',
        text: '这次会议把数字化与低碳融合转型上升到了国家战略高度，而且明确提到支持民营企业和专精特新，极具风向标意义。',
        isUser: true,
        time: '4小时前'
      },
      {
        id: 'c4_2',
        name: '政策微解读',
        text: '利好浸没式液冷和新能源概念股票，资本市场看来又要风起云涌了。',
        isUser: false,
        time: '3小时前'
      }
    ]
  },
  {
    id: '1005',
    title: '智慧社区“微型嵌入式养老医疗站”在多地试点，打通家庭看护最后十米',
    category: '民生',
    summary: '针对老龄化社区就医看护的切实痛点，多个省份试点推出“智慧微型养老医疗站”。利用轻量物联网监护终端与三甲医院绿色通道，实现了老年人慢病管理不出社区、突发状况实时救治。',
    imageUrl: '/photo-1576765608535-5f04d1e3f289?q=80&w=800&auto=format&fit=crop',
    date: '2026-07-10 11:20',
    likes: 2150,
    isFeatured: false,
    publisher: {
      name: '民生万象追踪',
      avatarUrl: '/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop',
      totalLikes: 41000,
      followers: 95000,
      showPublisher: true
    },
    content: [
      '家住某老旧小区的李奶奶，今天在社区内的“微型嵌入式养老医疗站”顺利完成了她的周度血压监测和慢性心脏病线上复诊。接诊的医生是两公里外市中心人民医院的专科骨干，而整个看诊过程，从她走出家门到开好药，仅花了不到15分钟。',
      '这种嵌入社区深处的医疗服务微单元，采用最新研发的非接触式生命体征传感床垫和长续航可穿戴呼叫手环。当手环监测到老人心率异常或突发跌倒时，警报可在3秒内直达社区服务台及签约家属，同时自动一键呼叫三甲医院急救中心，为心脑血管等突发危重慢病的救治争取到黄金抢救时间。',
      '试点的省民政厅负责人表示，老龄化看护的核心难点在于“最后十米”，即如何让生活起居不便的老人在不离开熟悉生活环境、不给子女增添过大负担的前提下，享受到专业的医学看护。未来三年，该市计划在全市95%以上的核心居住区全面铺设这类微站，切实解决老有所医的实际诉求。'
    ],
    comments: [
      {
        id: 'c5_1',
        name: '社区志愿者小李',
        avatarUrl: '/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop',
        text: '我们在实际志愿服务中经常遇到独居老人，有这样的智能医疗站真是帮了大忙，希望快点全国推广！',
        isUser: true,
        time: '5小时前'
      },
      {
        id: 'c5_2',
        name: '民生观察小分队',
        text: '这种最后十米的医疗物联网才是科技该有的温度，真正落到了实处，赞一个！',
        isUser: false,
        time: '4小时前'
      }
    ]
  },
  {
    id: '1006',
    title: '「东方墨韵与现代光影」：多维数字沉浸式水墨艺术展在北京开幕',
    category: '文艺',
    summary: '一场汇集国内顶级数字新媒体艺术家与传统国画巨擘的跨界艺术展在国家美术馆隆重开幕。将宣纸墨晕的微妙变化通过流体动力学与全息三维数字画卷重现，带给观众震撼的心灵碰撞。',
    imageUrl: '/photo-1460661419201-fd4cecdf8a8b?q=80&w=800&auto=format&fit=crop',
    date: '2026-07-09 10:00',
    likes: 1650,
    isFeatured: false,
    publisher: {
      name: '艺境美学周刊',
      avatarUrl: '/photo-1508214751196-bcfd4ca60f91?q=80&w=200&auto=format&fit=crop',
      totalLikes: 29000,
      followers: 73000,
      showPublisher: true
    },
    content: [
      '走进黑白交织、光影流动的美术展厅，迎面而来的是一幅高达八米、环绕式全景动态数字水墨画卷——《千里江山·数智新卷》。这里的松涛、流水和雾霭，并非固定的视频贴图，而是后台流体力学算法实时模拟生成的微观墨分子演化景象。',
      '观众的脚步移动与呼吸频率，将直接影响画卷中雾气聚散与溪流湍急程度。水乳交融、墨分五色的微妙质感，在激光全息投影的精准解算下，在空气中凝结出如梦似幻的立体景观，完美再现了传统山水画中“人在画中游，神与物俱化”的至高人文意境。',
      '策展人指出，文艺创作不能墨守成规。数字科技不仅没有消减传统水墨的文人笔墨风骨，反而以更具包裹感、更有张力的交互语言，打破了美术馆冰冷玻璃橱窗的物理阻隔。这让原本静止沉闷的书画珍品在数字光影中彻底复苏，极大地拉近了青年一代与传统东方古典美学的精神距离。'
    ],
    comments: [
      {
        id: 'c6_1',
        name: '国画弟子小张',
        text: '今天去了现场，太震撼了。以前总觉得数字艺术冷冰冰的，但这展把水墨的水乳交融、浓淡干湿完全模拟出来了，还有交互！',
        isUser: false,
        time: '1天前'
      },
      {
        id: 'c6_2',
        name: '艺术漫步者',
        avatarUrl: '/photo-1517841905240-472988babdf9?q=80&w=200&auto=format&fit=crop',
        text: '这种传统与科技的碰撞非常成功，给国画在现代的传播开拓了一条绝佳的新思路。',
        isUser: true,
        time: '12小时前'
      }
    ]
  }
];

export function getLocalNewsList(): DetailedNewsItem[] {
  const stored = localStorage.getItem('local_news_list');
  if (stored) {
    try {
      const parsed = JSON.parse(stored);
      // Ensure absolute paths are applied
      return parsed.map((item: any) => ({
        ...item,
        imageUrl: resolveAssetUrl(item.imageUrl),
        publisher: {
          ...item.publisher,
          avatarUrl: resolveAssetUrl(item.publisher.avatarUrl)
        },
        comments: item.comments.map((c: any) => ({
          ...c,
          avatarUrl: c.avatarUrl ? resolveAssetUrl(c.avatarUrl) : undefined
        }))
      }));
    } catch (e) {
      console.error('Failed to parse stored news, falling back', e);
    }
  }
  
  // Initialize storage
  const list = INITIAL_NEWS_LIST.map((item) => ({
    ...item,
    imageUrl: resolveAssetUrl(item.imageUrl),
    publisher: {
      ...item.publisher,
      avatarUrl: resolveAssetUrl(item.publisher.avatarUrl)
    },
    comments: item.comments.map((c) => ({
      ...c,
      avatarUrl: c.avatarUrl ? resolveAssetUrl(c.avatarUrl) : undefined
    }))
  }));
  localStorage.setItem('local_news_list', JSON.stringify(list));
  return list;
}

export function saveLocalNewsList(list: DetailedNewsItem[]): void {
  localStorage.setItem('local_news_list', JSON.stringify(list));
}
