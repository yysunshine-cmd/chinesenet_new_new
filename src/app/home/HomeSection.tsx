import React, { useState, useEffect, useRef } from 'react';
import { CAROUSEL_DATA } from '../../data';
import BlankBlock from '../../components/BlankBlock';
import { LINK_KEYS, getAppLink, LinkKey } from '../../links';

interface HomeSectionProps {
  isCloudflareLoaded: boolean;
}

export default function HomeSection({ isCloudflareLoaded }: HomeSectionProps) {
  const [isAutoScrolling, setIsAutoScrolling] = useState(true);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const dragStartRef = useRef<{ x: number; scrollLeft: number }>({ x: 0, scrollLeft: 0 });
  const hasMovedRef = useRef<boolean>(false);

  // Continuous loop auto-scroll animation
  useEffect(() => {
    let animationId: number;
    const speed = 0.5; // slow, elegant right-to-left scrolling speed

    const scrollLoop = () => {
      if (isAutoScrolling && containerRef.current && !isDragging) {
        containerRef.current.scrollLeft += speed;

        // Loop seamlessly if reached near the end
        const maxScroll = containerRef.current.scrollWidth - containerRef.current.clientWidth;
        if (containerRef.current.scrollLeft >= maxScroll - 1) {
          containerRef.current.scrollLeft = 1;
        }
      }
      animationId = requestAnimationFrame(scrollLoop);
    };

    if (isAutoScrolling) {
      animationId = requestAnimationFrame(scrollLoop);
    }

    return () => {
      cancelAnimationFrame(animationId);
    };
  }, [isAutoScrolling, isDragging]);

  // Handle Drag Start (Mouse)
  const handleMouseDown = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    setIsAutoScrolling(false); // Stop auto-scroll on interaction
    setIsDragging(true);
    hasMovedRef.current = false;
    dragStartRef.current = {
      x: e.clientX,
      scrollLeft: containerRef.current.scrollLeft,
    };
  };

  // Handle Dragging and Drag End globally on window
  useEffect(() => {
    if (!isDragging) return;

    const handleWindowMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const deltaX = e.clientX - dragStartRef.current.x;
      if (Math.abs(deltaX) > 6) {
        hasMovedRef.current = true;
      }
      containerRef.current.scrollLeft = dragStartRef.current.scrollLeft - deltaX;
    };

    const handleWindowMouseUp = () => {
      setIsDragging(false);
    };

    window.addEventListener('mousemove', handleWindowMouseMove);
    window.addEventListener('mouseup', handleWindowMouseUp);

    return () => {
      window.removeEventListener('mousemove', handleWindowMouseMove);
      window.removeEventListener('mouseup', handleWindowMouseUp);
    };
  }, [isDragging]);

  // Prevent accidental navigation when the user was actually dragging the carousel
  const handleCardClick = (e: React.MouseEvent) => {
    if (hasMovedRef.current) {
      e.preventDefault();
    }
  };

  // Resolve item to constant key
  const getItemLinkKey = (id: string): LinkKey => {
    if (id === 'c1') return LINK_KEYS.CAROUSEL_ITEM_1;
    if (id === 'c2') return LINK_KEYS.CAROUSEL_ITEM_2;
    if (id === 'c3') return LINK_KEYS.CAROUSEL_ITEM_3;
    return LINK_KEYS.NAV_HOME;
  };

  // If no image data is fetched/available, display pristine blank block
  if (!isCloudflareLoaded) {
    return (
      <div className="py-2" id="carousel-section">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <BlankBlock heightClass="h-64 sm:h-80 md:h-[350px]" label="暂无轮播推介图片数据" />
        </div>
      </div>
    );
  }

  // Duplicate items for continuous scrolling experience
  const scrollItems = [...CAROUSEL_DATA, ...CAROUSEL_DATA, ...CAROUSEL_DATA];

  return (
    <div className="py-2 select-none" id="carousel-section">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        
        {/* Scrolling view container track */}
        <div
          ref={containerRef}
          onMouseDown={handleMouseDown}
          className="flex flex-row gap-4 overflow-x-auto scrollbar-none py-2 px-1 cursor-grab active:cursor-grabbing"
          style={{ WebkitOverflowScrolling: 'touch' }}
        >
          {scrollItems.map((item, index) => {
            const linkKey = getItemLinkKey(item.id);
            const linkUrl = getAppLink(linkKey);

            return (
              <a
                key={`${item.id}-${index}`}
                href={linkUrl}
                onClick={handleCardClick}
                onDragStart={(e) => e.preventDefault()}
                className="w-[280px] sm:w-[400px] md:w-[480px] flex-shrink-0 relative overflow-hidden rounded-2xl h-60 sm:h-72 md:h-[300px] shadow-sm dark:shadow-zinc-950/40 bg-zinc-900 border border-gray-100 dark:border-zinc-800 transition-transform duration-300 hover:scale-[1.01] block cursor-pointer"
              >
                {/* Photo background */}
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                  referrerPolicy="no-referrer"
                />
                
                {/* Overlay shading */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent pointer-events-none" />

                {/* Card textual info */}
                <div className="absolute bottom-0 inset-x-0 p-4 sm:p-5 text-white flex flex-col justify-end pointer-events-none">
                  <h3 className="text-sm sm:text-lg font-bold tracking-tight font-sans leading-tight text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs text-gray-300 line-clamp-2 font-sans font-light">
                    {item.description}
                  </p>
                </div>
              </a>
            );
          })}
        </div>

      </div>
    </div>
  );
}
