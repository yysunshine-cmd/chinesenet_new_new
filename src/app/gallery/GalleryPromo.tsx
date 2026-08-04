import { Image } from 'lucide-react';
import { GALLERY_PROMO_DATA } from '../../data';
import BlankBlock from '../../components/BlankBlock';
import { LINK_KEYS, getAppLink } from '../../links';

interface GalleryPromoProps {
  isCloudflareLoaded: boolean;
}

export default function GalleryPromo({ isCloudflareLoaded }: GalleryPromoProps) {
  const data = GALLERY_PROMO_DATA;

  return (
    <section className="py-4 bg-gray-50/50 dark:bg-zinc-900/10 transition-colors duration-300 border-b border-gray-100 dark:border-zinc-900" id="gallery">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center" id="gallery-promo-grid">
          
          {/* Left: Horizontal Gallery Promo Strip (7 cols) */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            {isCloudflareLoaded ? (
              <a 
                href={getAppLink(LINK_KEYS.GALLERY_SECTION)}
                className="relative rounded-2xl overflow-hidden shadow-sm border border-gray-100 dark:border-zinc-800 bg-zinc-950 group h-64 lg:h-80 block cursor-pointer"
              >
                <img
                  src={data.imageUrl}
                  alt={data.title}
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-700 ease-out"
                  referrerPolicy="no-referrer"
                />
                
                {/* Horizontal Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/10" />
                
                {/* On-image Details */}
                <div className="absolute bottom-5 left-5 right-5 text-white">
                  <span className="text-[9px] bg-indigo-600/90 backdrop-blur-sm text-white px-2 py-0.5 rounded font-bold uppercase tracking-wider mb-2 inline-block font-mono">
                    {data.subtitle}
                  </span>
                  <h3 className="text-lg sm:text-xl font-bold font-sans tracking-tight leading-tight text-white">
                    {data.title}
                  </h3>
                </div>
              </a>
            ) : (
              <BlankBlock heightClass="h-64 lg:h-80" label="未获取到图片库宣传横图" />
            )}
          </div>

          {/* Right: Gallery Description text (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <a href={getAppLink(LINK_KEYS.GALLERY_SECTION)} className="group block cursor-pointer">
              <h3 className="text-lg sm:text-xl font-bold font-sans text-gray-900 dark:text-white leading-tight group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                极简视觉，瞬时加载。<br />基于边缘算力的高动态图床
              </h3>
            </a>
            
            <p className="mt-3 text-xs sm:text-sm text-gray-600 dark:text-gray-400 font-sans leading-relaxed">
              {data.description}
            </p>

            {/* Tag Badges */}
            <div className="flex flex-wrap gap-1.5 mt-4">
              {data.tags.map((tag, idx) => (
                <span
                  key={idx}
                  className="px-2 py-0.5 bg-white dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 text-gray-600 dark:text-gray-300 rounded text-[11px] font-medium font-sans"
                >
                  #{tag}
                </span>
              ))}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
