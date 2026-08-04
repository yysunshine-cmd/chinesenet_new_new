import { Newspaper, Calendar, ExternalLink } from 'lucide-react';
import { NEWS_DATA } from '../../data';
import BlankBlock from '../../components/BlankBlock';
import { LINK_KEYS, getAppLink, LinkKey } from '../../links';

interface NewsSectionProps {
  isCloudflareLoaded: boolean;
}

export default function NewsSection({ isCloudflareLoaded }: NewsSectionProps) {
  // Resolve item index to specific constant keys
  const getNewsLinkKey = (index: number): LinkKey => {
    if (index === 0) return LINK_KEYS.NEWS_ITEM_1;
    if (index === 1) return LINK_KEYS.NEWS_ITEM_2;
    if (index === 2) return LINK_KEYS.NEWS_ITEM_3;
    return LINK_KEYS.NEWS_SECTION;
  };

  return (
    <section className="py-4 bg-gray-50/50 dark:bg-zinc-900/10 transition-colors duration-300 border-b border-gray-100 dark:border-zinc-900" id="news">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Dynamic News Grid */}
        {isCloudflareLoaded ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6" id="news-grid">
            {NEWS_DATA.map((news, idx) => {
              const linkKey = getNewsLinkKey(idx);
              const linkUrl = getAppLink(linkKey);

              return (
                <a
                  key={news.id}
                  href={linkUrl}
                  className="flex flex-col bg-white dark:bg-zinc-900 rounded-2xl border border-gray-100 dark:border-zinc-800 overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-0.5 group cursor-pointer"
                >
                  {/* Aspect ratio cover image */}
                  <div className="h-44 overflow-hidden relative">
                    <img
                      src={news.imageUrl}
                      alt={news.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-3 left-3 bg-indigo-600 text-white font-bold text-[9px] px-2 py-0.5 rounded font-mono uppercase">
                      {news.source}
                    </div>
                  </div>

                  {/* Body Copy */}
                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-1.5 text-[10px] text-gray-400 dark:text-gray-500 font-mono">
                        <Calendar className="w-3 h-3" />
                        <span>{news.date}</span>
                      </div>
                      
                      <h3 className="mt-2 text-xs sm:text-sm font-bold text-gray-900 dark:text-white line-clamp-2 leading-snug group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors font-sans">
                        {news.title}
                      </h3>
                      
                      <p className="mt-1.5 text-[11px] text-gray-500 dark:text-gray-400 line-clamp-3 font-sans font-light leading-relaxed">
                        {news.summary}
                      </p>
                    </div>

                    {/* Fake action reading trigger */}
                    <div className="mt-4 pt-3 border-t border-gray-50 dark:border-zinc-850 flex items-center justify-between text-[11px] text-indigo-600 dark:text-indigo-400 font-bold font-sans">
                      <span>阅读全文</span>
                      <ExternalLink className="w-3 h-3" />
                    </div>
                  </div>
                </a>
              );
            })}
          </div>
        ) : (
          <BlankBlock heightClass="h-80" label="未获取到新闻资讯内容" />
        )}

      </div>
    </section>
  );
}
