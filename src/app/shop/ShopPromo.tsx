import { ShoppingCart, Tag, ArrowUpRight } from 'lucide-react';
import { SHOP_PROMO_DATA } from '../../data';
import BlankBlock from '../../components/BlankBlock';
import { LINK_KEYS, getAppLink } from '../../links';

interface ShopPromoProps {
  isCloudflareLoaded: boolean;
}

export default function ShopPromo({ isCloudflareLoaded }: ShopPromoProps) {
  const data = SHOP_PROMO_DATA;

  return (
    <section className="py-4 bg-white dark:bg-zinc-950 transition-colors duration-300 border-b border-gray-100 dark:border-zinc-900" id="shop">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Dynamic Display Area */}
        {isCloudflareLoaded ? (
          <div 
            className="relative rounded-2xl overflow-hidden shadow-sm border border-gray-100 dark:border-zinc-800 bg-zinc-900 h-64 sm:h-80 md:h-[300px] group"
            id="shopping-promo-banner"
          >
            {/* Background Image */}
            <img
              src={data.imageUrl}
              alt={data.title}
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-[1.01] transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
            
            {/* Deep Contrast Overlay on Image */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/40 to-transparent" />

            {/* Content OVER the image (图片上方文字) - Clickable link for the plate */}
            <div className="absolute inset-0 p-5 sm:p-8 flex flex-col justify-between text-white z-10">
              
              {/* Top part: Discount Tag */}
              <div className="flex items-start justify-between">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-rose-600 text-white font-bold text-[10px] uppercase tracking-wide rounded-full shadow-md">
                  <Tag className="w-3 h-3" />
                  <span>{data.discount}</span>
                </span>
                <span className="text-[10px] font-mono font-bold text-gray-300 tracking-widest hidden sm:inline">
                  {data.overlayText}
                </span>
              </div>

              {/* Bottom/Middle part: Core Copy and Prices */}
              <div className="max-w-xl">
                <a href={getAppLink(LINK_KEYS.SHOP_SECTION)} className="hover:underline">
                  <span className="text-[10px] font-semibold text-indigo-300 tracking-wider uppercase">
                    {data.subtitle}
                  </span>
                  <h3 className="text-lg sm:text-2xl font-bold tracking-tight font-sans text-white mt-1 leading-tight text-white">
                    {data.title}
                  </h3>
                </a>
                
                <p className="mt-1.5 text-xs text-gray-300 font-sans max-w-md line-clamp-2">
                  精选海内外奢华潮牌、设计师款秋季保暖卫衣、风衣。支持全球极速空运及本地7天无理由随心退。
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-xs text-gray-400">专享价</span>
                    <span className="text-lg sm:text-xl font-bold font-mono text-emerald-400">{data.price}</span>
                  </div>

                  <a 
                    href={getAppLink(LINK_KEYS.SHOP_BUY)}
                    className="px-4 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition-all shadow-md flex items-center gap-1 hover:scale-105 cursor-pointer text-white"
                  >
                    <ShoppingCart className="w-3 h-3" />
                    <span>立即订购</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                </div>
              </div>

            </div>
          </div>
        ) : (
          <BlankBlock heightClass="h-64 sm:h-80 md:h-[300px]" label="未获取到静态电商资产数据" />
        )}

      </div>
    </section>
  );
}
