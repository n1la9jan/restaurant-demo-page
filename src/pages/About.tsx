import { useState, useRef, useEffect } from 'react';

export default function About() {
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const timelineData = [
    {
      year: '2015',
      image: 'https://picsum.photos/seed/founder/800/1000?grayscale',
      text: 'Our story began many years ago, when our founders, imbued with a passion for Italian cooking, decided to create a ',
      highlight: 'place where every guest can immerse themselves in the atmosphere of Italy',
      postText: ', enjoy unique flavors and get an unforgettable experience'
    },
    {
      year: '2020',
      image: 'https://picsum.photos/seed/amalfi/800/1000?grayscale',
      text: 'Our restaurant is not only a place where you can enjoy taste and quality, but also a place where we strive to create a cozy and welcoming atmosphere to make every guest feel at home',
      highlight: '',
      postText: ''
    },
    {
      year: '2025',
      image: 'https://picsum.photos/seed/restaurant-new/800/1000?grayscale',
      text: 'Today, we continue to innovate and expand our culinary horizons, bringing modern twists to classic recipes while maintaining the soul of our original vision.',
      highlight: ' A new chapter in fine dining',
      postText: ' awaits our guests.'
    }
  ];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev > 0 ? prev - 1 : timelineData.length - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev < timelineData.length - 1 ? prev + 1 : 0));
  };

  const activeData = timelineData[activeIndex];

  useEffect(() => {
    const container = containerRef.current;
    const activeItem = itemRefs.current[activeIndex];

    if (container && activeItem) {
      const containerRect = container.getBoundingClientRect();
      const itemRect = activeItem.getBoundingClientRect();

      // The arrows container on the right has a solid background and takes up ~144px.
      // We calculate the center of the *visible* area (excluding the arrows) to prevent the year from being cut off.
      const visibleWidth = containerRect.width > 300 ? containerRect.width - 144 : containerRect.width;
      const scrollPosition = container.scrollLeft + (itemRect.left - containerRect.left) - (visibleWidth / 2) + (itemRect.width / 2);

      container.scrollTo({
        left: scrollPosition,
        behavior: 'smooth'
      });
    }
  }, [activeIndex]);

  return (
    <div className="w-full px-6 py-24 max-w-7xl mx-auto">
      <h1 className="text-6xl md:text-[8rem] font-serif mb-12 tracking-tight">Our Story</h1>

      {/* Timeline Section */}
      <div className="relative mb-24 mt-16">
        {/* Arrows positioned top right */}
        <div className="absolute right-0 top-0 flex gap-4 bg-brand-bg pl-8 shrink-0 z-20">
          <button
            onClick={handlePrev}
            className="w-12 h-12 border border-brand-text/30 flex items-center justify-center text-brand-text/40 hover:bg-brand-text/5 transition-colors"
          >
            &larr;
          </button>
          <button
            onClick={handleNext}
            className="w-12 h-12 border border-[#B89B72] flex items-center justify-center text-[#B89B72] hover:bg-[#B89B72]/5 transition-colors"
          >
            &rarr;
          </button>
        </div>

        <div
          ref={containerRef}
          className="overflow-x-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] relative scroll-smooth"
        >
          <div className="min-w-max pr-48 relative">
            {/* Top Row: Years */}
            <div className="flex gap-16 md:gap-32 pl-4 md:pl-12 mb-6">
              {timelineData.map((item, index) => (
                <span
                  key={item.year}
                  ref={(el) => { itemRefs.current[index] = el; }}
                  onClick={() => setActiveIndex(index)}
                  className={`text-4xl md:text-5xl font-serif italic w-24 text-center cursor-pointer transition-colors shrink-0 ${activeIndex === index ? 'text-[#B89B72] underline underline-offset-8' : 'text-brand-text/40 hover:text-brand-text'}`}
                >
                  {item.year}
                </span>
              ))}
            </div>

            {/* Bottom Row: Line and Dots */}
            <div className="relative h-4 flex items-center">
              {/* The Line */}
              <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-[1px] bg-brand-text/30 z-0"></div>

              {/* The Dots */}
              <div className="flex gap-16 md:gap-32 pl-4 md:pl-12 relative z-10">
                {timelineData.map((item, index) => (
                  <div key={item.year} className="w-24 flex justify-center cursor-pointer shrink-0" onClick={() => setActiveIndex(index)}>
                    <div className={`w-5 h-5 border flex items-center justify-center bg-brand-bg transition-colors ${activeIndex === index ? 'border-[#B89B72]' : 'border-brand-text/40'}`}>
                      <div className={`w-2.5 h-2.5 transition-colors ${activeIndex === index ? 'bg-[#B89B72]' : 'bg-brand-text/40'}`}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="flex flex-col items-center max-w-2xl mx-auto text-center animate-in fade-in duration-500" key={activeIndex}>
        <div className="w-full max-w-md aspect-square bg-gray-200 mb-8">
          <img
            src={activeData.image}
            alt={`Story of ${activeData.year}`}
            className="w-full h-full object-cover grayscale"
            referrerPolicy="no-referrer"
          />
        </div>
        <p className="text-lg leading-relaxed">
          {activeData.text}
          {activeData.highlight && <span className="font-serif italic text-2xl">{activeData.highlight}</span>}
          {activeData.postText}
        </p>
      </div>
    </div>
  );
}

