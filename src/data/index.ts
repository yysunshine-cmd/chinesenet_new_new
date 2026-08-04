import { CarouselItem, PreInfoItem, GalleryPromoData, ShopPromoData, NewsItem, MediaItem, ShowcaseItem } from '../types';
import { resolveAssetUrl } from './config';

// Raw data with relative asset paths
const RAW_CAROUSEL_DATA = [
  {
    id: 'c1',
    imageUrl: '/photo-1451187580459-43490279c0fa?q=80&w=1200&auto=format&fit=crop',
    title: '未来科技探索与数字化转型论坛',
    description: '汇聚全球顶尖AI学者与商业领袖，共同开拓数智未来新纪元，开启人机协同的全新画卷。',
    link: '#news'
  },
  {
    id: 'c2',
    imageUrl: '/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop',
    title: '海岛奢华度假系列：寻找纯净原生态之美',
    description: '远离喧嚣都市，沉浸于海天一色的绝美蔚蓝，尊享专属定制私人海岛全套奢享服务。',
    link: '#gallery'
  },
  {
    id: 'c3',
    imageUrl: '/photo-1542291026-7eec264c27ff?q=80&w=1200&auto=format&fit=crop',
    title: '破风前行：极限运动专业跑鞋夏季首发',
    description: '采用独家碳纤维中底回弹科技，打破重力束缚，助您在红土赛道上实现极速飞跃与自我超越。',
    link: '#shop'
  }
];

const RAW_PRE_INFO_DATA = [
  {
    id: 'p1',
    category: '新品发布',
    title: '智能全景摄影云台 Pro 正式上架云仓',
    date: '2026-07-09',
    imageUrl: '/photo-1554080353-a576cf803bda?q=80&w=1000&auto=format&fit=crop',
    content: '本次发布的新品集成第六代AI追焦算法与高强度轻量化合金材料，搭载双轴增稳架构，使用户无论在野外探险还是微距直播中均能轻松输出好莱坞级别的流畅镜头。支持超低时延实时图传同步控制。'
  }
];

const RAW_GALLERY_PROMO_DATA = {
  imageUrl: '/photo-1516035069371-29a1b244cc32?q=80&w=1000&auto=format&fit=crop',
  title: '极光之境：4K极致视觉艺术画廊',
  subtitle: '极速全球内容分发 network 存储托管',
  description: '由全球签约摄影师联合打造的震撼视觉专题，所有原图及 8K 视频素材均由分布式边缘对象存储节点分发。享受毫秒级页面渲染与零卡顿的高动态色彩还原，支持免费下载非商业用途学术许可。',
  tags: ['国家地理', '星空风光', '极光摄影', '极简色彩']
};

const RAW_SHOP_PROMO_DATA = {
  imageUrl: '/photo-1483985988355-763728e1935b?q=80&w=1000&auto=format&fit=crop',
  title: '2026 夏季奢潮风尚购物季',
  subtitle: '限时 72 小时，全场精选奢品低至 4.5 折起，尊享顺丰冷链/极速达空运',
  discount: '4.5折 钜惠',
  price: '¥ 1,299 起',
  overlayText: 'SUMMER LUXURY DEALS'
};

const RAW_NEWS_DATA = [
  {
    id: 'n1',
    title: '万物互联：5.5G网络在智能港口与远海运输中实现全面商业合围',
    source: '科技前沿日报',
    date: '2026-07-08',
    imageUrl: '/photo-1504711434969-e33886168f5c?q=80&w=600&auto=format&fit=crop',
    summary: '随着最新一批高精度定位微基站在深水港口的合拢，我国首个5.5G智慧港口综合吞吐效率成功提升32%。无人集卡车队与超大型桥吊系统实现了低于2毫秒的协同延时，极大加速了国际远洋供应链的流转速率。'
  },
  {
    id: 'n2',
    title: '全新轻量级Web编译工具在开源社区引发热烈讨论，构建速度提升十倍',
    source: '极客开源周刊',
    date: '2026-07-06',
    imageUrl: '/photo-1461749280684-dccba630e2f6?q=80&w=600&auto=format&fit=crop',
    summary: '这款采用Rust重写的新一代模块打包器，彻底抛弃了传统依赖分析树，引入了革命性的异步增量渲染管线。在冷启动 and 热重载场景下，其实测性能均将原有知名工具抛在身后，标志着前端构建技术进入轻量原生化纪元。'
  },
  {
    id: 'n3',
    title: '下一代虚拟现实交互技术突破空间壁垒，气味与触觉感知芯片量产在即',
    source: '脑机与仿生科学',
    date: '2026-07-05',
    imageUrl: '/photo-1511512578047-dfb367046420?q=80&w=600&auto=format&fit=crop',
    summary: '科研团队昨日宣布，他们成功在一块指甲盖大小的柔性纳米衬底上集成了微电流物理压电阵列与气味微胶囊矩阵。当用户在虚拟海滩漫步时，该芯片可以模拟真实的微风轻拂感与微咸的海水香气，彻底模糊虚实界限。'
  }
];

const RAW_MEDIA_DATA = [
  {
    id: 'm1',
    type: 'video',
    title: '科幻CG巨作：《星环之城》概念宣发片',
    status: '8K 超清',
    imageUrl: '/photo-1517604931442-7e0c8ed2963c?q=80&w=500&auto=format&fit=crop',
    viewers: '25.4万次播放'
  },
  {
    id: 'm2',
    type: 'tv',
    title: '环球探索电视台：深海未解之谜专题联播',
    status: '电视台 直播',
    imageUrl: '/photo-1538481199705-c710c4e965fc?q=80&w=500&auto=format&fit=crop',
    viewers: '4.8万人在线'
  },
  {
    id: 'm3',
    type: 'live',
    title: '2026草莓盛夏户外音乐节：主舞台全天候机位',
    status: '超低延迟 直播',
    imageUrl: '/photo-1516280440614-37939bbacd6a?q=80&w=500&auto=format&fit=crop',
    viewers: '12.9万人正在看'
  }
];

const RAW_SHOWCASE_DATA = [
  {
    id: 's1',
    title: '秘境极简森林摄影',
    imageUrl: '/photo-1502082553048-f009c37129b9?q=80&w=500&auto=format&fit=crop',
    category: '风光库',
    description: '深入北欧原始杉树林，以1/8000秒抓拍晨光斜射进晨雾中产生的丁达尔效应。'
  },
  {
    id: 's2',
    title: '云上黄金落日山谷',
    imageUrl: '/photo-1472214222541-d510753a4907?q=80&w=500&auto=format&fit=crop',
    category: '地理风物',
    description: '记录高海拔草甸上万道金光穿透高积云的雄伟瞬间，自然之美摄人心魄。'
  }
];

// Resolved exports with real paths for runtime use
export const CAROUSEL_DATA: CarouselItem[] = RAW_CAROUSEL_DATA.map(item => ({
  ...item,
  imageUrl: resolveAssetUrl(item.imageUrl)
}));

export const PRE_INFO_DATA: PreInfoItem[] = RAW_PRE_INFO_DATA.map(item => ({
  ...item,
  imageUrl: resolveAssetUrl(item.imageUrl)
}));

export const GALLERY_PROMO_DATA: GalleryPromoData = {
  ...RAW_GALLERY_PROMO_DATA,
  imageUrl: resolveAssetUrl(RAW_GALLERY_PROMO_DATA.imageUrl)
};

export const SHOP_PROMO_DATA: ShopPromoData = {
  ...RAW_SHOP_PROMO_DATA,
  imageUrl: resolveAssetUrl(RAW_SHOP_PROMO_DATA.imageUrl)
};

export const NEWS_DATA: NewsItem[] = RAW_NEWS_DATA.map(item => ({
  ...item,
  imageUrl: resolveAssetUrl(item.imageUrl)
}));

export const MEDIA_DATA: MediaItem[] = RAW_MEDIA_DATA.map(item => ({
  ...item,
  type: item.type as 'video' | 'tv' | 'live',
  imageUrl: resolveAssetUrl(item.imageUrl)
}));

export const SHOWCASE_DATA: ShowcaseItem[] = RAW_SHOWCASE_DATA.map(item => ({
  ...item,
  imageUrl: resolveAssetUrl(item.imageUrl)
}));

export const PARTNERS = [
  { name: 'Edge CDN', logoText: 'FAST EDGE CDN' },
  { name: 'Vite', logoText: 'VITE BUNDLER' },
  { name: 'Tailwind CSS', logoText: 'TAILWIND v4' },
  { name: 'React', logoText: 'REACT 19' },
  { name: 'Framer Motion', logoText: 'MOTION' },
];

export const NAVIGATION_LINKS = [
  { name: '🌐 主页', href: '#home', id: 'home' },
  { name: '🏞️ 图片库', href: '#gallery', id: 'gallery' },
  { name: '📰 新闻', href: '#news', id: 'news' },
  { name: '🛒 购物', href: '#shop', id: 'shop' },
  { name: '📽️ 视频', href: '#videos', id: 'videos' },
  { name: '📺 电视台', href: '#tv', id: 'tv' },
  { name: '🧮 实用工具', href: '#tools', id: 'tools' },
  { name: '🖼️ 个人展示', href: '#showcase', id: 'showcase' },
  { name: '📜 关于', href: '#about', id: 'about' },
];
