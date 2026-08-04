export interface ProductItem {
  id: string;
  title: string;
  category: string;       // Primary Category: e.g. '食品', '服装', '工具', '优惠劵、购物卡'
  subCategory?: string;   // Secondary Category: e.g. '生鲜', '冷冻', '快手菜', '包装食品', '生活实用', '烹饪'
  imageUrl: string;
  price: number;
  originalPrice?: number;
  tags: string[];         // e.g. ['特价', '热卖', '推荐', '新品']
  isRecommended: boolean; // Part of '默认推荐'
  isDiscounted: boolean;  // Part of '特价折扣'
  desc: string;
  rating: number;
  sales: number;
  stock: number;
}

export const CATEGORIES_TREE = [
  {
    id: 'recommend',
    name: '默认推荐',
    isSpecial: true,
  },
  {
    id: 'discount',
    name: '特价折扣',
    isSpecial: true,
  },
  {
    id: 'food',
    name: '食品',
    subCategories: [
      { id: 'fresh', name: '生鲜' },
      { id: 'frozen', name: '冷冻' },
      { id: 'instant', name: '快手菜' },
      { id: 'packaged', name: '包装食品' }
    ]
  },
  {
    id: 'clothing',
    name: '服装',
  },
  {
    id: 'tools',
    name: '工具',
    subCategories: [
      { id: 'practical', name: '生活实用' },
      { id: 'cooking', name: '烹饪' }
    ]
  },
  {
    id: 'cards',
    name: '优惠劵、购物卡',
  }
];

export const SHOP_PRODUCTS: ProductItem[] = [
  // --- 食品 - 生鲜 (Fresh) ---
  {
    id: 'f-01',
    title: '【产地直采】新西兰金奇异果珍宝果 12个装',
    category: '食品',
    subCategory: '生鲜',
    imageUrl: 'https://images.unsplash.com/photo-1585059895524-72359e06133a?q=80&w=600&auto=format&fit=crop',
    price: 89,
    originalPrice: 128,
    tags: ['特价', '生鲜直达', '维C爆棚'],
    isRecommended: true,
    isDiscounted: true,
    desc: '正宗新西兰进口金奇异果，单果重130g-150g。果肉金黄，细嫩多汁，甜度爆表，富含丰富维C，顺丰冷链直达。',
    rating: 4.9,
    sales: 1250,
    stock: 450
  },
  {
    id: 'f-02',
    title: '【刺身级】大西洋冰鲜三文鱼中段 400g',
    category: '食品',
    subCategory: '生鲜',
    imageUrl: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?q=80&w=600&auto=format&fit=crop',
    price: 158,
    originalPrice: 188,
    tags: ['刺身级', '爆款推荐', '冷链'],
    isRecommended: true,
    isDiscounted: false,
    desc: '大西洋深海原产，黄金中段去皮去骨，油脂分布均匀，肉质紧致肥美。适合刺身、香煎，全程专业超低温冷链配送。',
    rating: 4.8,
    sales: 840,
    stock: 120
  },
  {
    id: 'f-03',
    title: '有机红颜草莓精品礼盒装 500g',
    category: '食品',
    subCategory: '生鲜',
    imageUrl: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?q=80&w=600&auto=format&fit=crop',
    price: 68,
    originalPrice: 88,
    tags: ['新品', '有机认证'],
    isRecommended: false,
    isDiscounted: true,
    desc: '温室生态种植，自然成熟不染色、不催熟。个头饱满，色泽艳丽，香甜浓郁，老少皆宜。',
    rating: 4.7,
    sales: 2300,
    stock: 90
  },

  // --- 食品 - 冷冻 (Frozen) ---
  {
    id: 'f-04',
    title: '【大颗粒】黑虎虾仁手工水饺 720g/36只',
    category: '食品',
    subCategory: '冷冻',
    imageUrl: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?q=80&w=600&auto=format&fit=crop',
    price: 49.9,
    originalPrice: 65,
    tags: ['特价', '深夜食堂'],
    isRecommended: true,
    isDiscounted: true,
    desc: '整只鲜美黑虎虾仁，搭配优质猪前腿肉，手工擀皮包裹，爽滑筋道。无添加，极速液氮冷冻保鲜。',
    rating: 4.9,
    sales: 4200,
    stock: 800
  },
  {
    id: 'f-05',
    title: '高纤低脂深海鳕鱼排 1.2kg 盒装',
    category: '食品',
    subCategory: '冷冻',
    imageUrl: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?q=80&w=600&auto=format&fit=crop',
    price: 119,
    originalPrice: 149,
    tags: ['健身推荐', '低卡'],
    isRecommended: false,
    isDiscounted: true,
    desc: '精选阿拉斯加真鳕鱼，去皮去刺，切块冷冻，高蛋白低脂肪，适合空气炸锅、香煎、辅食添加。',
    rating: 4.6,
    sales: 1600,
    stock: 310
  },

  // --- 食品 - 快手菜 (Instant) ---
  {
    id: 'f-06',
    title: '【免洗免切】黑椒牛仔骨半成品快手菜 300g',
    category: '食品',
    subCategory: '快手菜',
    imageUrl: 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=600&auto=format&fit=crop',
    price: 39.9,
    originalPrice: 49.9,
    tags: ['下饭神菜', '5分钟出锅'],
    isRecommended: true,
    isDiscounted: true,
    desc: '精选优质雪花牛仔骨，科学黄金配比腌制，浓郁黑椒入味，无需复杂调味，热锅翻炒5分钟即享大厨级美味。',
    rating: 4.8,
    sales: 5800,
    stock: 650
  },
  {
    id: 'f-07',
    title: '川味藤椒金汤酸菜鱼预制菜 450g',
    category: '食品',
    subCategory: '快手菜',
    imageUrl: 'https://images.unsplash.com/photo-1534604973900-c41ab4c2e0ab?q=80&w=600&auto=format&fit=crop',
    price: 32.8,
    originalPrice: 42,
    tags: ['酸辣过瘾', '懒人必备'],
    isRecommended: false,
    isDiscounted: true,
    desc: '免去杀鱼片鱼烦恼。精选鲜活黑鱼片，肉质Q弹不松散。配以老坛陈年酸菜与特制藤椒金汤，开包煮沸即食。',
    rating: 4.7,
    sales: 3400,
    stock: 420
  },

  // --- 食品 - 包装食品 (Packaged) ---
  {
    id: 'f-08',
    title: '【原味烘焙】每日坚果无盐大礼盒 750g (30包)',
    category: '食品',
    subCategory: '包装食品',
    imageUrl: 'https://images.unsplash.com/photo-1606923829579-0ac9c49d5a25?q=80&w=600&auto=format&fit=crop',
    price: 89,
    originalPrice: 119,
    tags: ['健康轻食', '特价'],
    isRecommended: true,
    isDiscounted: true,
    desc: '扁桃仁、腰果、核桃、榛子搭干蔓越莓与蓝莓干。科学干湿分离包装，无添加糖盐色素，锁住天然营养。',
    rating: 4.9,
    sales: 12000,
    stock: 1500
  },
  {
    id: 'f-09',
    title: '【大英博物馆联名】宇治手工抹茶夹心松露巧克力',
    category: '食品',
    subCategory: '包装食品',
    imageUrl: 'https://images.unsplash.com/photo-1548907040-4d42b52145ca?q=80&w=600&auto=format&fit=crop',
    price: 45,
    originalPrice: 59,
    tags: ['高颜值', '下午茶'],
    isRecommended: false,
    isDiscounted: false,
    desc: '进口微苦宇治抹茶外衣，裹覆丝滑白巧克力及纯可可脂松露内芯。甜度中和，艺术包装。',
    rating: 4.8,
    sales: 2450,
    stock: 300
  },

  // --- 服装 (Clothing) ---
  {
    id: 'c-01',
    title: '【100%精梳棉】重磅国潮纯色圆领短袖T恤',
    category: '服装',
    imageUrl: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=600&auto=format&fit=crop',
    price: 79,
    originalPrice: 129,
    tags: ['重磅棉', '百搭基础'],
    isRecommended: true,
    isDiscounted: true,
    desc: '260g超重磅双股精梳棉，领口加厚罗纹防变形设计。立体挺拔裁剪，男女同款，舒适透气，水洗不易褪色。',
    rating: 4.8,
    sales: 9800,
    stock: 2000
  },
  {
    id: 'c-02',
    title: '【防水防泼】户外科技多口袋多功能冲锋裤',
    category: '服装',
    imageUrl: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=600&auto=format&fit=crop',
    price: 199,
    originalPrice: 299,
    tags: ['工装风', '防撕裂'],
    isRecommended: false,
    isDiscounted: true,
    desc: '应用杜邦防泼水科技织物，高强防刮防撕裂。人体工程学膝盖位剪裁，多拉链口袋，畅享自由探索。',
    rating: 4.7,
    sales: 3100,
    stock: 650
  },
  {
    id: 'c-03',
    title: '【气垫回弹】超轻高回弹性健步跑步鞋',
    category: '服装',
    imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=600&auto=format&fit=crop',
    price: 249,
    originalPrice: 389,
    tags: ['健步首选', '超轻量'],
    isRecommended: true,
    isDiscounted: true,
    desc: '轻量化飞织鞋面，贴合脚面，清爽不闷脚。大底搭载缓震中底与防滑橡胶贴片，脚感如踩云端。',
    rating: 4.9,
    sales: 5200,
    stock: 800
  },

  // --- 工具 - 生活实用 (Tools - Practical) ---
  {
    id: 't-01',
    title: '德国高硬度不锈钢24合1多功能精密螺丝刀套装',
    category: '工具',
    subCategory: '生活实用',
    imageUrl: 'https://images.unsplash.com/photo-1534224039826-c7a0eda0e6b3?q=80&w=600&auto=format&fit=crop',
    price: 59,
    originalPrice: 89,
    tags: ['极客专属', '高硬度批头'],
    isRecommended: true,
    isDiscounted: true,
    desc: '合金工具钢批头，磁吸定位。24种主流高精度规格，完美适配手机、相机、无人机、小家电拆卸维修。铝合金磨砂收纳盒。',
    rating: 4.9,
    sales: 11000,
    stock: 1200
  },
  {
    id: 't-02',
    title: '【高亮续航】户外智能磁吸强光LED露营灯/手电筒',
    category: '工具',
    subCategory: '生活实用',
    imageUrl: 'https://images.unsplash.com/photo-1517646287270-a5a9ca602e5c?q=80&w=600&auto=format&fit=crop',
    price: 48,
    originalPrice: 68,
    tags: ['户外神器', '超长续航'],
    isRecommended: false,
    isDiscounted: true,
    desc: '高达1000流明无极调光，支持多色温切换。尾部高强磁铁可任意吸附在铁器表面，IPX6级防水，支持手机反向应急充电。',
    rating: 4.8,
    sales: 4200,
    stock: 950
  },

  // --- 工具 - 烹饪 (Tools - Cooking) ---
  {
    id: 't-03',
    title: '【匠人手工锻打】高碳钢专业主厨切片刀',
    category: '工具',
    subCategory: '烹饪',
    imageUrl: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?q=80&w=600&auto=format&fit=crop',
    price: 138,
    originalPrice: 198,
    tags: ['削铁如泥', '大师力荐'],
    isRecommended: true,
    isDiscounted: true,
    desc: '经典锤纹防粘连面设计，大马士革纹理，刃口经12道湿式手工开刃，持久锋利，握感沉稳省力。切丝切片行云流水。',
    rating: 4.9,
    sales: 2400,
    stock: 150
  },
  {
    id: 't-04',
    title: '【少油烟】麦饭石轻量不粘平底锅/炒锅28cm',
    category: '工具',
    subCategory: '烹饪',
    imageUrl: 'https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?q=80&w=600&auto=format&fit=crop',
    price: 89,
    originalPrice: 129,
    tags: ['无油烟', '一冲即净'],
    isRecommended: false,
    isDiscounted: false,
    desc: '德国进口五层麦饭石矿物涂层，耐磨抗刮。多重导热聚能锅底，受热均匀导热快。轻量化设计，颠勺毫不费力。',
    rating: 4.7,
    sales: 6800,
    stock: 580
  },

  // --- 优惠劵、购物卡 (Coupons & Cards) ---
  {
    id: 'v-01',
    title: '【星巴克代金券】全国通用 ¥100 面值电子储值卡',
    category: '优惠劵、购物卡',
    imageUrl: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?q=80&w=600&auto=format&fit=crop',
    price: 88,
    originalPrice: 100,
    tags: ['秒级到账', '超值折扣'],
    isRecommended: true,
    isDiscounted: true,
    desc: '全国星巴克门店通用（除特殊店），支持线上APP直接绑定。可与店内活动叠加，无门槛，永久有效。',
    rating: 4.9,
    sales: 15000,
    stock: 9999
  },
  {
    id: 'v-02',
    title: '【盒马鲜生礼品卡】电子卡券 ¥200 面值',
    category: '优惠劵、购物卡',
    imageUrl: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?q=80&w=600&auto=format&fit=crop',
    price: 188,
    originalPrice: 200,
    tags: ['生鲜必备', '特价卡券'],
    isRecommended: false,
    isDiscounted: true,
    desc: '购买后以兑换码形式发送。支持在盒马鲜生APP或线下实体店结算使用。自动充值进余额，分次扣减。',
    rating: 4.8,
    sales: 8400,
    stock: 9999
  }
];

export function getLocalCart(): { productId: string; count: number }[] {
  const stored = localStorage.getItem('shopping_cart');
  if (stored) {
    try { return JSON.parse(stored); } catch (e) {}
  }
  return [];
}

export function saveLocalCart(cart: { productId: string; count: number }[]): void {
  localStorage.setItem('shopping_cart', JSON.stringify(cart));
}
