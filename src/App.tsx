import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Standalone Category Pages
import HomePage from './app/home/HomePage';
import GalleryPage from './app/gallery/GalleryPage';
import NewsPage from './app/news/NewsPage';
import ShopPage from './app/shop/ShopPage';
import VideosPage from './app/videos/VideosPage';
import TvPage from './app/tv/TvPage';
import ToolsPage from './app/tools/ToolsPage';
import ShowcasePage from './app/showcase/ShowcasePage';
import AboutPage from './app/about/AboutPage';
import AccountPage from './app/account/AccountPage';

export default function App() {
  const [isCloudflareLoaded] = useState(true); // Active backend storage flag
  const [currentPage, setCurrentPage] = useState('home');
  const [darkMode, setDarkMode] = useState(false);

  // Monitor URL hash routing for independent subpage transitions
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#/', '').replace('#', '');
      
      const validPages = ['home', 'gallery', 'news', 'shop', 'videos', 'tv', 'tools', 'showcase', 'about', 'account'];
      if (hash && validPages.includes(hash)) {
        setCurrentPage(hash);
      } else {
        // Fallback or default to home page
        setCurrentPage('home');
        if (!window.location.hash || window.location.hash === '#/') {
          window.location.hash = '#/home';
        }
      }
      // Scroll to top of the screen on page transitions
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };

    handleHashChange(); // Run once on load
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Helper to render active independent page
  const renderPageContent = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage isCloudflareLoaded={isCloudflareLoaded} />;
      case 'gallery':
        return <GalleryPage isCloudflareLoaded={isCloudflareLoaded} />;
      case 'news':
        return <NewsPage isCloudflareLoaded={isCloudflareLoaded} />;
      case 'shop':
        return <ShopPage isCloudflareLoaded={isCloudflareLoaded} />;
      case 'videos':
        return <VideosPage isCloudflareLoaded={isCloudflareLoaded} />;
      case 'tv':
        return <TvPage isCloudflareLoaded={isCloudflareLoaded} />;
      case 'tools':
        return <ToolsPage />;
      case 'showcase':
        return <ShowcasePage />;
      case 'about':
        return <AboutPage />;
      case 'account':
        return <AccountPage />;
      default:
        return <HomePage isCloudflareLoaded={isCloudflareLoaded} />;
    }
  };

  return (
    <div className={`${darkMode ? 'dark bg-zinc-950 text-zinc-100' : 'bg-white text-zinc-950'} min-h-screen transition-colors duration-300 font-sans flex flex-col justify-between`}>
      
      <div>
        {/* Universal Sticky Navbar */}
        <Navbar 
          activeSection={currentPage}
          darkMode={darkMode}
          setDarkMode={setDarkMode}
        />

        {/* Dynamic Standalone Page Stage */}
        <main className="w-full flex-1">
          {renderPageContent()}
        </main>
      </div>

      {/* Universal Basic Information Footer */}
      <Footer />

    </div>
  );
}
