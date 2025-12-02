import React, { useState, useEffect } from 'react';
import { PortfolioItemProps } from '../types';

const portfolioItems: PortfolioItemProps[] = [
  {
    title: 'Brand Identity Overhaul',
    description: 'Complete redesign for a modern tech startup.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBQbYnnnVC4PvEBNzL_ZuXQU59iBL62lyf7lRhRTiByAgYmBB1CI4hH7NyCx5oZo9TF49iADY4hRS05M0kfvVEMDp6DBCJ2vt52rMO7qwhVLOqWpGQ1vhP5g8rDCF4RwyntbVYD0eD8l-F6PYHlJZ86jt5SoKUSiORPYFNqCZdyvT40bgNYlv4AGQGJrEM_aCFEwD0I7ApyaDF5B4ENaI-CKNYHKWVhpZ1vboHwlRxXcE5gd0r3cgBCtWs6WdoqyGqPR1NA3nUxfjLZ',
  },
  {
    title: 'E-commerce SEO Campaign',
    description: 'Boosted organic traffic by 150% in 6 months.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBQbYnnnVC4PvEBNzL_ZuXQU59iBL62lyf7lRhRTiByAgYmBB1CI4hH7NyCx5oZo9TF49iADY4hRS05M0kfvVEMDp6DBCJ2vt52rMO7qwhVLOqWpGQ1vhP5g8rDCF4RwyntbVYD0eD8l-F6PYHlJZ86jt5SoKUSiORPYFNqCZdyvT40bgNYlv4AGQGJrEM_aCFEwD0I7ApyaDF5B4ENaI-CKNYHKWVhpZ1vboHwlRxXcE5gd0r3cgBCtWs6WdoqyGqPR1NA3nUxfjLZ',
  },
  {
    title: 'Social Media Strategy',
    description: 'Viral campaign management for fashion retail.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBQbYnnnVC4PvEBNzL_ZuXQU59iBL62lyf7lRhRTiByAgYmBB1CI4hH7NyCx5oZo9TF49iADY4hRS05M0kfvVEMDp6DBCJ2vt52rMO7qwhVLOqWpGQ1vhP5g8rDCF4RwyntbVYD0eD8l-F6PYHlJZ86jt5SoKUSiORPYFNqCZdyvT40bgNYlv4AGQGJrEM_aCFEwD0I7ApyaDF5B4ENaI-CKNYHKWVhpZ1vboHwlRxXcE5gd0r3cgBCtWs6WdoqyGqPR1NA3nUxfjLZ',
  },
  {
    title: 'Corporate Rebranding',
    description: 'Unified visual language for a global enterprise.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBQbYnnnVC4PvEBNzL_ZuXQU59iBL62lyf7lRhRTiByAgYmBB1CI4hH7NyCx5oZo9TF49iADY4hRS05M0kfvVEMDp6DBCJ2vt52rMO7qwhVLOqWpGQ1vhP5g8rDCF4RwyntbVYD0eD8l-F6PYHlJZ86jt5SoKUSiORPYFNqCZdyvT40bgNYlv4AGQGJrEM_aCFEwD0I7ApyaDF5B4ENaI-CKNYHKWVhpZ1vboHwlRxXcE5gd0r3cgBCtWs6WdoqyGqPR1NA3nUxfjLZ',
  },
  {
    title: 'Mobile App Launch',
    description: 'Go-to-market strategy for a fintech app.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBQbYnnnVC4PvEBNzL_ZuXQU59iBL62lyf7lRhRTiByAgYmBB1CI4hH7NyCx5oZo9TF49iADY4hRS05M0kfvVEMDp6DBCJ2vt52rMO7qwhVLOqWpGQ1vhP5g8rDCF4RwyntbVYD0eD8l-F6PYHlJZ86jt5SoKUSiORPYFNqCZdyvT40bgNYlv4AGQGJrEM_aCFEwD0I7ApyaDF5B4ENaI-CKNYHKWVhpZ1vboHwlRxXcE5gd0r3cgBCtWs6WdoqyGqPR1NA3nUxfjLZ',
  },
  {
    title: 'Content Marketing Hub',
    description: 'Designed and populated a high-traffic blog.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBQbYnnnVC4PvEBNzL_ZuXQU59iBL62lyf7lRhRTiByAgYmBB1CI4hH7NyCx5oZo9TF49iADY4hRS05M0kfvVEMDp6DBCJ2vt52rMO7qwhVLOqWpGQ1vhP5g8rDCF4RwyntbVYD0eD8l-F6PYHlJZ86jt5SoKUSiORPYFNqCZdyvT40bgNYlv4AGQGJrEM_aCFEwD0I7ApyaDF5B4ENaI-CKNYHKWVhpZ1vboHwlRxXcE5gd0r3cgBCtWs6WdoqyGqPR1NA3nUxfjLZ',
  },
  {
    title: 'Email Automation',
    description: 'Drip campaigns that increased retention by 40%.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBQbYnnnVC4PvEBNzL_ZuXQU59iBL62lyf7lRhRTiByAgYmBB1CI4hH7NyCx5oZo9TF49iADY4hRS05M0kfvVEMDp6DBCJ2vt52rMO7qwhVLOqWpGQ1vhP5g8rDCF4RwyntbVYD0eD8l-F6PYHlJZ86jt5SoKUSiORPYFNqCZdyvT40bgNYlv4AGQGJrEM_aCFEwD0I7ApyaDF5B4ENaI-CKNYHKWVhpZ1vboHwlRxXcE5gd0r3cgBCtWs6WdoqyGqPR1NA3nUxfjLZ',
  },
  {
    title: 'PPC Management',
    description: 'Optimized ad spend for maximum ROI.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBQbYnnnVC4PvEBNzL_ZuXQU59iBL62lyf7lRhRTiByAgYmBB1CI4hH7NyCx5oZo9TF49iADY4hRS05M0kfvVEMDp6DBCJ2vt52rMO7qwhVLOqWpGQ1vhP5g8rDCF4RwyntbVYD0eD8l-F6PYHlJZ86jt5SoKUSiORPYFNqCZdyvT40bgNYlv4AGQGJrEM_aCFEwD0I7ApyaDF5B4ENaI-CKNYHKWVhpZ1vboHwlRxXcE5gd0r3cgBCtWs6WdoqyGqPR1NA3nUxfjLZ',
  },
  {
    title: 'Video Production',
    description: 'Corporate explainer videos and animations.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBQbYnnnVC4PvEBNzL_ZuXQU59iBL62lyf7lRhRTiByAgYmBB1CI4hH7NyCx5oZo9TF49iADY4hRS05M0kfvVEMDp6DBCJ2vt52rMO7qwhVLOqWpGQ1vhP5g8rDCF4RwyntbVYD0eD8l-F6PYHlJZ86jt5SoKUSiORPYFNqCZdyvT40bgNYlv4AGQGJrEM_aCFEwD0I7ApyaDF5B4ENaI-CKNYHKWVhpZ1vboHwlRxXcE5gd0r3cgBCtWs6WdoqyGqPR1NA3nUxfjLZ',
  },
  {
    title: 'Influencer Outreach',
    description: 'Connected brand with top industry voices.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBQbYnnnVC4PvEBNzL_ZuXQU59iBL62lyf7lRhRTiByAgYmBB1CI4hH7NyCx5oZo9TF49iADY4hRS05M0kfvVEMDp6DBCJ2vt52rMO7qwhVLOqWpGQ1vhP5g8rDCF4RwyntbVYD0eD8l-F6PYHlJZ86jt5SoKUSiORPYFNqCZdyvT40bgNYlv4AGQGJrEM_aCFEwD0I7ApyaDF5B4ENaI-CKNYHKWVhpZ1vboHwlRxXcE5gd0r3cgBCtWs6WdoqyGqPR1NA3nUxfjLZ',
  },
  {
    title: 'Website Redesign',
    description: 'Improved UX/UI for better conversion rates.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBQbYnnnVC4PvEBNzL_ZuXQU59iBL62lyf7lRhRTiByAgYmBB1CI4hH7NyCx5oZo9TF49iADY4hRS05M0kfvVEMDp6DBCJ2vt52rMO7qwhVLOqWpGQ1vhP5g8rDCF4RwyntbVYD0eD8l-F6PYHlJZ86jt5SoKUSiORPYFNqCZdyvT40bgNYlv4AGQGJrEM_aCFEwD0I7ApyaDF5B4ENaI-CKNYHKWVhpZ1vboHwlRxXcE5gd0r3cgBCtWs6WdoqyGqPR1NA3nUxfjLZ',
  },
  {
    title: 'Analytics Reporting',
    description: 'Custom dashboards for real-time tracking.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBQbYnnnVC4PvEBNzL_ZuXQU59iBL62lyf7lRhRTiByAgYmBB1CI4hH7NyCx5oZo9TF49iADY4hRS05M0kfvVEMDp6DBCJ2vt52rMO7qwhVLOqWpGQ1vhP5g8rDCF4RwyntbVYD0eD8l-F6PYHlJZ86jt5SoKUSiORPYFNqCZdyvT40bgNYlv4AGQGJrEM_aCFEwD0I7ApyaDF5B4ENaI-CKNYHKWVhpZ1vboHwlRxXcE5gd0r3cgBCtWs6WdoqyGqPR1NA3nUxfjLZ',
  }
];

const Portfolio: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(2);

  // Update items per page based on window width
  useEffect(() => {
    const handleResize = () => {
      // Show 1 item on small screens, 2 on larger screens (sm breakpoint is 640px)
      if (window.innerWidth < 640) {
        setItemsPerPage(1);
      } else {
        setItemsPerPage(2);
      }
    };

    // Initial check
    handleResize();

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Adjust current index if it goes out of bounds when itemsPerPage changes
  useEffect(() => {
    const maxIndex = Math.max(0, portfolioItems.length - itemsPerPage);
    if (currentIndex > maxIndex) {
      setCurrentIndex(maxIndex);
    }
  }, [itemsPerPage, currentIndex]);

  const nextSlide = () => {
    setCurrentIndex((prev) => {
      const maxIndex = portfolioItems.length - itemsPerPage;
      // Loop back to start if at end
      return prev >= maxIndex ? 0 : prev + 1;
    });
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => {
      const maxIndex = portfolioItems.length - itemsPerPage;
      // Loop to end if at start
      return prev <= 0 ? maxIndex : prev - 1;
    });
  };

  return (
    <div className="mx-auto w-full max-w-[480px] px-4 py-3">
      <div className="flex flex-col gap-4">
        <div className="flex flex-col items-center text-center">
          <h2 className="text-[32px] font-bold leading-tight tracking-tight text-zinc-900 dark:text-white">
            Our Portfolio
          </h2>
          <p className="text-sm font-normal leading-normal text-zinc-500 dark:text-[#90a3bc]">
            Check out our latest work
          </p>
        </div>

        {/* Carousel Container */}
        <div className="relative group">
          <div className="overflow-hidden rounded-xl">
            {/* Track */}
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{
                transform: `translateX(-${currentIndex * (100 / itemsPerPage)}%)`,
              }}
            >
              {portfolioItems.map((item, index) => (
                <div
                  key={index}
                  className="flex-shrink-0 px-2"
                  style={{ width: `${100 / itemsPerPage}%` }}
                >
                  <div className="flex h-full flex-col gap-3 rounded-xl bg-zinc-100 p-3 shadow-sm dark:bg-card-dark">
                    <div
                      className="aspect-video w-full rounded-lg bg-cover bg-center bg-no-repeat"
                      style={{ backgroundImage: `url('${item.imageUrl}')` }}
                    ></div>
                    <div className="flex flex-col items-start gap-1">
                      <p className="text-sm font-bold text-zinc-900 dark:text-white line-clamp-1">
                        {item.title}
                      </p>
                      <p className="text-sm text-zinc-600 dark:text-[#90a3bc] line-clamp-2">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Controls - Royal Blue contrasting buttons */}
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 rounded-full bg-primary p-2 text-white shadow-lg transition-transform hover:bg-blue-800 hover:scale-110 active:scale-95 z-10"
            aria-label="Previous slide"
          >
            <span className="material-symbols-outlined text-xl font-bold block">
              chevron_left
            </span>
          </button>
          
          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 rounded-full bg-primary p-2 text-white shadow-lg transition-transform hover:bg-blue-800 hover:scale-110 active:scale-95 z-10"
            aria-label="Next slide"
          >
            <span className="material-symbols-outlined text-xl font-bold block">
              chevron_right
            </span>
          </button>

          {/* Dots Indicator */}
          <div className="mt-4 flex justify-center gap-2">
            {Array.from({ length: Math.ceil(portfolioItems.length / itemsPerPage) }).map((_, idx) => {
              // Calculate if the current dot corresponds to the current index
              // Logic is approximate since we slide by 1, but indicator usually shows "pages"
              // We'll show a dot for every `itemsPerPage` group approximately, or just show all if few
              // Let's show a simple progress bar or dots based on scroll percentage?
              // To keep it simple and clean matching the original design:
              
              // Map dots to "pages". If we have 12 items and show 2, we can have 6 dots?
              // But we scroll by 1.
              // Let's just show dots for the chunks.
              const isActive = Math.floor(currentIndex / itemsPerPage) === idx;
              
              // Only render dots if we have valid pages
              if(idx >= Math.ceil((portfolioItems.length - (itemsPerPage - 1)) / itemsPerPage)) return null;

              return (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx * itemsPerPage)}
                  className={`h-2 rounded-full transition-all ${
                    isActive ? 'w-4 bg-primary' : 'w-2 bg-zinc-300 dark:bg-zinc-600'
                  }`}
                  aria-label={`Go to page ${idx + 1}`}
                />
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Portfolio;