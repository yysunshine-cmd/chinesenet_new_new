// 集中页面链接配置文件 (Centralized page links configuration file)
// 页面代码中仅存储常量符号，程序运行时自动加载并根据常量进行匹配和检索。

export const LINK_KEYS = {
  // 顶部分类导航
  NAV_HOME: 'NAV_HOME',
  NAV_GALLERY: 'NAV_GALLERY',
  NAV_NEWS: 'NAV_NEWS',
  NAV_SHOP: 'NAV_SHOP',
  NAV_VIDEOS: 'NAV_VIDEOS',
  NAV_TV: 'NAV_TV',
  NAV_TOOLS: 'NAV_TOOLS',
  NAV_SHOWCASE: 'NAV_SHOWCASE',
  NAV_ABOUT: 'NAV_ABOUT',
  NAV_ACCOUNT: 'NAV_ACCOUNT',

  // 轮播图板块项点击跳转链接
  CAROUSEL_ITEM_1: 'CAROUSEL_ITEM_1',
  CAROUSEL_ITEM_2: 'CAROUSEL_ITEM_2',
  CAROUSEL_ITEM_3: 'CAROUSEL_ITEM_3',

  // 4K画廊板块点击与“浏览全部”跳转链接
  GALLERY_SECTION: 'GALLERY_SECTION',
  GALLERY_VIEW_ALL: 'GALLERY_VIEW_ALL',

  // 购物大促板块点击与“立即订购”跳转链接
  SHOP_SECTION: 'SHOP_SECTION',
  SHOP_BUY: 'SHOP_BUY',

  // 新闻板块点击与每条新闻的“阅读全文”跳转链接
  NEWS_SECTION: 'NEWS_SECTION',
  NEWS_ITEM_1: 'NEWS_ITEM_1',
  NEWS_ITEM_2: 'NEWS_ITEM_2',
  NEWS_ITEM_3: 'NEWS_ITEM_3',

  // 视频/电视台/直播板块点击跳转链接
  VIDEOS_SECTION: 'VIDEOS_SECTION',
  VIDEO_ITEM_1: 'VIDEO_ITEM_1',
  VIDEO_ITEM_2: 'VIDEO_ITEM_2',
  VIDEO_ITEM_3: 'VIDEO_ITEM_3',

  // 精品创意原画展示板块点击跳转链接
  SHOWCASE_SECTION: 'SHOWCASE_SECTION',
  SHOWCASE_ITEM_1: 'SHOWCASE_ITEM_1',
  SHOWCASE_ITEM_2: 'SHOWCASE_ITEM_2',
} as const;

export type LinkKey = typeof LINK_KEYS[keyof typeof LINK_KEYS];

// 运行时自动加载到内存中的页面路由链接映射表
const LINK_STORE: Record<LinkKey, string> = {
  [LINK_KEYS.NAV_HOME]: '#/home',
  [LINK_KEYS.NAV_GALLERY]: '#/gallery',
  [LINK_KEYS.NAV_NEWS]: '#/news',
  [LINK_KEYS.NAV_SHOP]: '#/shop',
  [LINK_KEYS.NAV_VIDEOS]: '#/videos',
  [LINK_KEYS.NAV_TV]: '#/tv',
  [LINK_KEYS.NAV_TOOLS]: '#/tools',
  [LINK_KEYS.NAV_SHOWCASE]: '#/showcase',
  [LINK_KEYS.NAV_ABOUT]: '#/about',
  [LINK_KEYS.NAV_ACCOUNT]: '#/account',

  [LINK_KEYS.CAROUSEL_ITEM_1]: '#/news',
  [LINK_KEYS.CAROUSEL_ITEM_2]: '#/gallery',
  [LINK_KEYS.CAROUSEL_ITEM_3]: '#/shop',

  [LINK_KEYS.GALLERY_SECTION]: '#/gallery',
  [LINK_KEYS.GALLERY_VIEW_ALL]: '#/gallery',

  [LINK_KEYS.SHOP_SECTION]: '#/shop',
  [LINK_KEYS.SHOP_BUY]: '#/shop',

  [LINK_KEYS.NEWS_SECTION]: '#/news',
  [LINK_KEYS.NEWS_ITEM_1]: '#/news',
  [LINK_KEYS.NEWS_ITEM_2]: '#/news',
  [LINK_KEYS.NEWS_ITEM_3]: '#/news',

  [LINK_KEYS.VIDEOS_SECTION]: '#/videos',
  [LINK_KEYS.VIDEO_ITEM_1]: '#/videos',
  [LINK_KEYS.VIDEO_ITEM_2]: '#/tv',
  [LINK_KEYS.VIDEO_ITEM_3]: '#/tv',

  [LINK_KEYS.SHOWCASE_SECTION]: '#/showcase',
  [LINK_KEYS.SHOWCASE_ITEM_1]: '#/showcase',
  [LINK_KEYS.SHOWCASE_ITEM_2]: '#/showcase',
};

/**
 * 运行时根据常量符号自动查找并返回对应的页面链接
 * @param key 页面链接常量符号
 */
export function getAppLink(key: LinkKey): string {
  return LINK_STORE[key] || '#';
}
