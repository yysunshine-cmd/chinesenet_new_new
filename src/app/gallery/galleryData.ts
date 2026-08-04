export interface Album {
  id: string;
  title: string;
  coverUrl: string;
  category: string;
  date: string; // YYYY-MM-DD
  person?: string; // Specific person name
  tags: string[];
  adminOrder: number; // Default sorting weight
  images: string[]; // Set of image URLs for details
}

// Popular tags for fast insertion
export const POPULAR_TAGS = [
  "数智化", "高峰论坛", "合作签约", "交响乐", "戏剧", "京剧", "现代舞", "非物质文化遗产",
  "传统茶道", "书法", "文化交融", "环保公益", "大熊猫", "乡村振兴", "极光摄影", "秘境森林",
  "山谷落日", "极限运动", "冰川科考", "海上冲浪", "数字艺术", "青年先锋"
];

// Persons for dropdown
export const SPECIFIC_PERSONS = [
  "张建华", "王静", "李国强", "Elena Rostova", "阿斯兰贝克", "戴维·米勒", "陈教授", "林导演", "萨拉赫"
];

// Generates 120 highly realistic, beautiful items
export const getGalleryAlbums = (): Album[] => {
  const categories = [
    "政商名人",
    "艺术演出",
    "文化交流",
    "社会活动",
    "生活游历"
  ];

  const unsplashPhotoIds: Record<string, string[]> = {
    "政商名人": [
      "photo-1454165804606-c3d57bc86b40", // Business meeting
      "photo-1517048676732-d65bc937f952", // Professional presentation
      "photo-1542744094-3a31f103e35f", // Collaboration
      "photo-1551836022-d5d88e9218df", // Speaker
      "photo-1511551203524-9a24350a5e83", // Gallery talk
      "photo-1522071820081-009f0129c71c", // Team discussion
      "photo-1573496359142-b8d87734a5a2", // Executive
      "photo-1557804506-669a67965ba0", // Launch event
    ],
    "艺术演出": [
      "photo-1465847899084-d164df4dedc6", // Live concert
      "photo-1501281668745-f7f57925c3b4", // Festival
      "photo-1460723237483-7a6dc9d0b212", // Drama/Stage
      "photo-1516450360452-9312f5e86fc7", // Colorful party
      "photo-1506157786151-b8491531f063", // Retro performance
      "photo-1470225620780-dba8ba36b745", // Music stage
      "photo-1514525253161-7a46d19cd819", // Music concert
      "photo-1507676184212-d03ab07a01bf", // Violin
    ],
    "文化交流": [
      "photo-1528459801416-a9e53bbf4e17", // Arts display
      "photo-1513364776144-60967b0f800f", // Art gallery paint
      "photo-1531266752426-aad472b7bbf4", // Workshop craft
      "photo-1456513080510-7bf3a84b82f8", // Study book
      "photo-1511551203524-9a24350a5e83", // Museum
      "photo-1526304640581-d334cdbbf45e", // Tea calligraphy
      "photo-1508962914676-134849a727f0", // Culture event
      "photo-1534447677768-be436bb09401", // Abstract artwork
    ],
    "社会活动": [
      "photo-1511632765486-a01980e01a18", // Social gathering volunteer
      "photo-1559027615-cd4628902d4a", // Community service
      "photo-1544620347-c4fd4a3d5957", // Group activity bus
      "photo-1488521787991-ed7bbaae773c", // Philanthropy
      "photo-1517486808906-6ca8b3f04846", // Cafe social
      "photo-1505373877841-8d25f7d46678", // Community conference
      "photo-1524178232363-1fb2b075b655", // Group learning
      "photo-1529156069898-49953e39b3ac", // Friends together
    ],
    "生活游历": [
      "photo-1502082553048-f009c37129b9", // Nordic forest
      "photo-1472214222541-d510753a4907", // Valley sunset
      "photo-1533105079780-92b9be482077", // Greek beach
      "photo-1507525428034-b723cf961d3e", // Blue paradise ocean
      "photo-1530789251710-d46e8b1a4a94", // Travel adventure
      "photo-1488646953014-85cb44e25828", // Luggage map
      "photo-1447752875215-b2761acb3c5d", // Bridge river
      "photo-1475924156734-496f6cac6ec1", // Ocean sunrise
    ]
  };

  const albumNames: Record<string, string[]> = {
    "政商名人": [
      "全球数字化转型先锋领袖圆桌会议",
      "亚太商贸部长及创新科技主旨论坛",
      "联合国低碳城市生态保护签约仪式",
      "知名学者张建华受聘智库名誉院长仪式",
      "年度跨国金融合作创新大会闭门会",
      "中国-东盟智慧农业与冷链合作研讨会",
      "人工智能前沿峰会：王静与海外专家对话",
      "青年企业家高质量发展春季私享沙龙",
      "高能物理国家实验室成果发布仪式",
      "跨国新能源电池产业基地落成典礼",
      "区域自贸协定（RCEP）五周年成果展会",
      "市长面对面：李国强与青年人才座谈会",
      "戴维·米勒眼中的世界经济未来对话",
      "国际数字科技峰会暨生态链招商会",
      "新质生产力与先进制造市级研讨峰会"
    ],
    "艺术演出": [
      "夏季星空草甸大型交响音乐会",
      "青年实验话剧《海浪深处》全国首演",
      "国粹经典：京剧《霸王别姬》折子戏专场",
      "现代先锋舞剧《破茧成蝶》巡回演出",
      "东方丝竹弦乐室内音乐名家鉴赏会",
      "第十四届草莓盛夏户外音乐节狂欢纪实",
      "林导演执导实验戏剧《追寻者》创作展演",
      "古典钢琴之夜：李国强巴赫名曲专场",
      "原创多媒体声光装置艺术展《脉搏》",
      "当代水墨与新爵士跨界视听艺术周",
      "非物质文化遗产川剧变脸走进社区展演",
      "世界童声合唱团新年迎春巡回音乐会",
      "摇滚新势力：独立乐团《重塑》现场专场",
      "大剧院落成典礼暨经典歌剧《图兰朵》",
      "沉浸式肢体剧《无声之境》上海站巡演"
    ],
    "文化交流": [
      "丝路文明：古代西域手工艺国际巡回展",
      "中法青年艺术家双城对话及创作联展",
      "东方茶道文化精髓与欧美酿造技艺品鉴",
      "陈教授主持中拉学者文化演变跨国座谈",
      "汉字魅力：国际硬笔与软笔书法邀请展",
      "东盟传统编织与扎染非遗手作工作坊",
      "中日韩茶文化演进历史实物特展",
      "Elena Rostova 教授俄语文学翻译分享会",
      "拉丁风情艺术周暨桑巴舞跨国研习班",
      "中德低碳建筑设计与文化地标摄影展",
      "国际青少年传统乐器器乐合奏大赛",
      "海上丝绸之路：千年瓷器修复学术交流",
      "丝路华章：西域壁画复原与数字活化展",
      "多元共生：世界少数民族服饰文化博览",
      "跨文化视阈下的数字非遗传播论坛"
    ],
    "社会活动": [
      "大熊猫自然保护基地青年志愿公益行",
      "地球日“留住绿色”低碳减排徒步活动",
      "乡村振兴：青年规划师美化乡村成果展",
      "城市社区“乐高总动员”创意拼搭大赛",
      "关爱孤残儿童：爱心彩绘与音乐互动日",
      "蔚蓝守望者：海洋垃圾清理及环保宣誓",
      "高校杯大学生极客编程24小时挑战赛",
      "社区重阳暖心宴与社区老年书画交流会",
      "全民科普日：VR航天航空体验进社区",
      "爱心图书角：偏远山区爱心图书募集行动",
      "城市微更新：老旧小区墙绘艺术设计营",
      "绿动未来：新能源车主低碳骑行倡议日",
      "特殊学校盲童音乐感官工作坊纪实",
      "社区女性创客手作集市与成长分享沙龙",
      "邻里节：百家宴暨中医药文化生活市集"
    ],
    "生活游历": [
      "秘境极简森林：晨光斜射丁达尔摄影",
      "云上黄金落日：藏区高山草甸全景采风",
      "蔚蓝冲浪胜地：夏威夷极限滑浪者纪实",
      "古城古巷暮色：江南水乡石板路慢速摄影",
      "冰雪奇缘：阿尔卑斯山脉极速攀登之旅",
      "露营周末：莫干山野奢星空帐篷生活秀",
      "川西秘境：贡嘎雪山群峰日照金山全景",
      "重走茶马古道：滇藏线骑行与徒步记录",
      "探秘深邃海沟：南海珊瑚礁微距摄影展",
      "春日樱花物语：京都名胜古迹落樱缤纷",
      "撒哈拉沙漠：驼队落日沙丘浩瀚星空之旅",
      "极光盛宴：挪威特罗姆瑟冬季绚烂极光",
      "骑行海南岛：最美环岛公路沿线风景手札",
      "寻找地热之美：冰岛间歇泉与蓝湖温泉",
      "舌尖上的旅行：川渝美食地图与街头百态"
    ]
  };

  const tagTemplates: Record<string, string[][]> = {
    "政商名人": [
      ["数智化", "高峰论坛"],
      ["高峰论坛", "合作签约"],
      ["合作签约", "青年先锋"],
      ["数智化", "青年先锋"],
    ],
    "艺术演出": [
      ["交响乐", "戏剧"],
      ["京剧", "戏剧"],
      ["现代舞", "青年先锋"],
      ["交响乐", "现代舞"],
    ],
    "文化交流": [
      ["非物质文化遗产", "传统茶道"],
      ["书法", "文化交融"],
      ["非物质文化遗产", "文化交融"],
      ["传统茶道", "文化交融"],
    ],
    "社会活动": [
      ["环保公益", "大熊猫"],
      ["乡村振兴", "环保公益"],
      ["乡村振兴", "青年先锋"],
      ["大熊猫", "青年先锋"],
    ],
    "生活游历": [
      ["极光摄影", "秘境森林"],
      ["山谷落日", "极限运动"],
      ["秘境森林", "山谷落日"],
      ["海上冲浪", "冰川科考"],
    ]
  };

  const list: Album[] = [];

  // Generate 24 albums per category * 5 categories = 120 albums
  for (let cIdx = 0; cIdx < categories.length; cIdx++) {
    const category = categories[cIdx];
    const photoIds = unsplashPhotoIds[category];
    const titles = albumNames[category];

    for (let i = 0; i < 24; i++) {
      const id = `album-${cIdx}-${i}`;
      const title = titles[i % titles.length] + ` (卷 ${Math.floor(i / titles.length) + 1})`;
      const photoId = photoIds[i % photoIds.length];
      
      // Let's create beautiful variation of photoIds by combining and modifying sizes or adding parameters
      const coverUrl = `https://images.unsplash.com/${photoId}?q=80&w=600&auto=format&fit=crop&sig=${cIdx * 100 + i}`;
      
      // Formulate unique dates spread across 2026
      const month = String(12 - Math.floor(i / 2)).padStart(2, '0');
      const day = String((i * 3) % 28 + 1).padStart(2, '0');
      const date = `2026-${month}-${day}`;

      // Set specific person for some albums
      let person: string | undefined = undefined;
      if (i % 3 === 0) {
        person = SPECIFIC_PERSONS[(cIdx + i) % SPECIFIC_PERSONS.length];
      }

      // Assign tags
      const tagsPreset = tagTemplates[category][i % tagTemplates[category].length];
      const tags = [...tagsPreset];
      if (person) {
        tags.push(person);
      }
      if (i % 2 === 0) {
        tags.push("经典");
      }

      // Generate a set of detailed mock images inside the album (e.g. 6 images)
      const detailImages = [
        coverUrl,
        `https://images.unsplash.com/${photoIds[(i + 1) % photoIds.length]}?q=80&w=800&auto=format&fit=crop&sig=${cIdx * 10 + i + 1}`,
        `https://images.unsplash.com/${photoIds[(i + 2) % photoIds.length]}?q=80&w=800&auto=format&fit=crop&sig=${cIdx * 10 + i + 2}`,
        `https://images.unsplash.com/${photoIds[(i + 3) % photoIds.length]}?q=80&w=800&auto=format&fit=crop&sig=${cIdx * 10 + i + 3}`,
        `https://images.unsplash.com/${photoIds[(i + 4) % photoIds.length]}?q=80&w=800&auto=format&fit=crop&sig=${cIdx * 10 + i + 4}`,
        `https://images.unsplash.com/${photoIds[(i + 5) % photoIds.length]}?q=80&w=800&auto=format&fit=crop&sig=${cIdx * 10 + i + 5}`,
      ];

      list.push({
        id,
        title,
        coverUrl,
        category,
        date,
        person,
        tags,
        adminOrder: 1000 - (cIdx * 30 + i), // Default weight
        images: detailImages
      });
    }
  }

  return list;
};
