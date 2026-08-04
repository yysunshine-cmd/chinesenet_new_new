export interface CarouselItem {
  id: string;
  imageUrl: string;
  title: string;
  description: string;
  link: string;
}

export interface PreInfoItem {
  id: string;
  category: string;
  title: string;
  date: string;
  imageUrl: string;
  content: string;
}

export interface GalleryPromoData {
  imageUrl: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
}

export interface ShopPromoData {
  imageUrl: string;
  title: string;
  subtitle: string;
  discount: string;
  price: string;
  overlayText: string;
}

export interface NewsItem {
  id: string;
  title: string;
  source: string;
  date: string;
  imageUrl: string;
  summary: string;
}

export interface MediaItem {
  id: string;
  type: 'video' | 'tv' | 'live';
  title: string;
  status: string; // e.g., "直播中", "1080P", "回放"
  imageUrl: string;
  videoUrl?: string;
  viewers?: string;
}

export interface ShowcaseItem {
  id: string;
  title: string;
  imageUrl: string;
  category: string;
  description: string;
}
