import { 
  CAROUSEL_DATA, 
  PRE_INFO_DATA, 
  GALLERY_PROMO_DATA, 
  SHOP_PROMO_DATA, 
  NEWS_DATA, 
  MEDIA_DATA, 
  SHOWCASE_DATA 
} from '../data';

/**
 * Encapsulated API Service layer.
 * These functions simulate asynchronous API calls to fetch data from a backend server.
 * This structure allows a seamless transition to a real backend API endpoints (e.g. /api/*).
 */

export async function fetchCarouselData() {
  return new Promise<typeof CAROUSEL_DATA>((resolve) => {
    setTimeout(() => resolve(CAROUSEL_DATA), 50);
  });
}

export async function fetchPreInfoData() {
  return new Promise<typeof PRE_INFO_DATA>((resolve) => {
    setTimeout(() => resolve(PRE_INFO_DATA), 50);
  });
}

export async function fetchGalleryPromoData() {
  return new Promise<typeof GALLERY_PROMO_DATA>((resolve) => {
    setTimeout(() => resolve(GALLERY_PROMO_DATA), 50);
  });
}

export async function fetchShopPromoData() {
  return new Promise<typeof SHOP_PROMO_DATA>((resolve) => {
    setTimeout(() => resolve(SHOP_PROMO_DATA), 50);
  });
}

export async function fetchNewsData() {
  return new Promise<typeof NEWS_DATA>((resolve) => {
    setTimeout(() => resolve(NEWS_DATA), 50);
  });
}

export async function fetchMediaData() {
  return new Promise<typeof MEDIA_DATA>((resolve) => {
    setTimeout(() => resolve(MEDIA_DATA), 50);
  });
}

export async function fetchShowcaseData() {
  return new Promise<typeof SHOWCASE_DATA>((resolve) => {
    setTimeout(() => resolve(SHOWCASE_DATA), 50);
  });
}
