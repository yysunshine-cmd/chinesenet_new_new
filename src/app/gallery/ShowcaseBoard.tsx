import { SHOWCASE_DATA } from '../../data';
import BlankBlock from '../../components/BlankBlock';
import { LINK_KEYS, getAppLink } from '../../links';

interface ShowcaseBoardProps {
  isCloudflareLoaded: boolean;
}

export default function ShowcaseBoard({ isCloudflareLoaded }: ShowcaseBoardProps) {
  return (
    <section className="py-4 bg-gray-50/50 dark:bg-zinc-900/10 transition-colors duration-300 border-b border-gray-100 dark:border-zinc-900" id="gallery-showcase">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Board content grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="showcase-board-grid">
          {SHOWCASE_DATA.map((item, idx) => {
            const linkUrl = getAppLink(idx === 0 ? LINK_KEYS.SHOWCASE_ITEM_1 : LINK_KEYS.SHOWCASE_ITEM_2);

            return (
              <a 
                href={linkUrl}
                key={item.id}
                className="bg-white dark:bg-zinc-900/40 rounded-2xl border border-gray-100 dark:border-zinc-800 p-5 flex flex-col justify-between hover:shadow-sm transition-all duration-300 group cursor-pointer block"
              >
                <div>
                  {/* Visual Cover Header */}
                  <div className="w-full h-48 sm:h-56 rounded-xl overflow-hidden mb-4 bg-zinc-100 relative shadow-inner">
                    {isCloudflareLoaded ? (
                      <>
                        <img
                          src={item.imageUrl}
                          alt={item.title}
                          className="w-full h-full object-cover group-hover:scale-101 transition-transform duration-500"
                          referrerPolicy="no-referrer"
                        />
                        <span className="absolute bottom-3 left-3 px-2 py-1 rounded bg-black/60 backdrop-blur-sm text-white text-[10px] font-bold font-mono">
                          {item.category}
                        </span>
                      </>
                    ) : (
                      <BlankBlock heightClass="h-full w-full" label="未检索到该板块创意图" />
                    )}
                  </div>

                  {/* Details */}
                  <span className="text-[10px] uppercase font-bold tracking-widest text-indigo-600 dark:text-indigo-400 font-mono block">
                    Featured Gallery / {item.category}
                  </span>
                  
                  <h3 className="text-base sm:text-lg font-bold font-sans text-gray-900 dark:text-white mt-1 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                    {item.title}
                  </h3>
                  
                  <p className="mt-2 text-xs sm:text-sm text-gray-500 dark:text-gray-400 font-sans leading-relaxed">
                    {item.description}
                  </p>
                </div>

              </a>
            );
          })}
        </div>

      </div>
    </section>
  );
}
