import { Sun, Moon } from 'lucide-react';
import { LINK_KEYS, getAppLink } from '../links';

interface NavbarProps {
  activeSection: string;
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
}

export default function Navbar({
  activeSection,
  darkMode,
  setDarkMode,
}: NavbarProps) {
  const navItems = [
    { name: '🌐 主页', href: getAppLink(LINK_KEYS.NAV_HOME), id: 'home' },
    { name: '🏞️ 图片库', href: getAppLink(LINK_KEYS.NAV_GALLERY), id: 'gallery' },
    { name: '📰 新闻', href: getAppLink(LINK_KEYS.NAV_NEWS), id: 'news' },
    { name: '🛒 购物', href: getAppLink(LINK_KEYS.NAV_SHOP), id: 'shop' },
    { name: '📽️ 视频', href: getAppLink(LINK_KEYS.NAV_VIDEOS), id: 'videos' },
    { name: '📺 电视台', href: getAppLink(LINK_KEYS.NAV_TV), id: 'tv' },
    { name: '🧮 实用工具', href: getAppLink(LINK_KEYS.NAV_TOOLS), id: 'tools' },
    { name: '🖼️ 个人展示', href: getAppLink(LINK_KEYS.NAV_SHOWCASE), id: 'showcase' },
    { name: '📜 关于', href: getAppLink(LINK_KEYS.NAV_ABOUT), id: 'about' },
    { name: '👤 账户', href: getAppLink(LINK_KEYS.NAV_ACCOUNT), id: 'account' },
  ];

  return (
    <nav className="relative z-50 bg-white/95 dark:bg-zinc-950/95 backdrop-blur-md border-b border-gray-100 dark:border-zinc-800 transition-colors duration-300 shadow-sm" id="main-navigation">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-0 gap-4">
          
          {/* Website Name (网站名称) */}
          <div className="text-base sm:text-xl md:text-2xl font-black tracking-wider bg-gradient-to-r from-gray-950 to-indigo-700 dark:from-white dark:to-indigo-400 bg-clip-text text-transparent flex-shrink-0 select-none py-1.5">
            网站名称
          </div>

          {/* Compact Horizontal Nav Menu Links */}
          <div className="flex items-center overflow-x-auto scrollbar-none gap-2 sm:gap-3 py-0 px-1 select-none md:overflow-visible flex-1 justify-center">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  className={`px-3 py-2 sm:px-4 text-base sm:text-lg md:text-xl font-bold transition-all duration-200 text-center whitespace-nowrap rounded-none border-t-2 border-b-2 ${
                    isActive
                      ? 'border-indigo-600 dark:border-indigo-400 bg-indigo-50/50 dark:bg-zinc-900/50 text-indigo-600 dark:text-indigo-400 font-extrabold'
                      : 'border-transparent text-gray-600 dark:text-gray-400 hover:bg-gray-50/50 dark:hover:bg-zinc-900/50 hover:text-gray-900 dark:hover:text-white'
                  }`}
                >
                  {item.name}
                </a>
              );
            })}
          </div>

          {/* Theme Quick Toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="my-1.5 p-2 rounded-xl border border-gray-100 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-900 hover:bg-gray-100 dark:hover:bg-zinc-800 text-gray-700 dark:text-gray-300 transition-all flex-shrink-0 cursor-pointer"
            title={darkMode ? '亮色模式' : '暗色模式'}
            id="theme-toggle-btn"
          >
            {darkMode ? <Sun className="w-4 h-4 text-amber-500 animate-spin-slow" /> : <Moon className="w-4 h-4 text-indigo-600" />}
          </button>
          
        </div>
      </div>
    </nav>
  );
}
