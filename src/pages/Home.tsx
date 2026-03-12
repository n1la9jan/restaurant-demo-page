import { useState } from 'react';

export default function Home() {
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);

  const menuCategories = [
    { id: 'appetizers', count: 8, name: 'APPETIZERS' },
    { id: 'salads', count: 15, name: 'SALADS' },
    { id: 'meat', count: 12, name: 'MEAT', images: ['https://picsum.photos/seed/steak/200/150', 'https://picsum.photos/seed/beef/200/150'] },
    { id: 'seafood', count: 17, name: 'SEAFOOD' },
    { id: 'soups', count: 6, name: 'SOUPS' },
    { id: 'vegetables', count: 7, name: 'VEGETABLES' },
    { id: 'drinks', count: 23, name: 'DRINKS' },
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="w-full relative">
        <div className="relative w-full h-[70vh] md:h-[80vh] overflow-hidden">
          <img
            src="https://images.pexels.com/photos/776538/pexels-photo-776538.jpeg"
            alt="Restaurant Interior"
            className="w-full h-full object-cover brightness-[0.65]"
            referrerPolicy="no-referrer"
          />
          {/* Decorative SVG Line - Thread */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none z-20" viewBox="0 0 1440 600" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
            <path
              d="M-100 150 C 300 150, 450 550, 600 550 C 750 550, 700 50, 550 100 C 400 150, 500 550, 900 450 C 1200 350, 1300 450, 1600 400"
              stroke="white"
              strokeWidth="5"
              vectorEffect="non-scaling-stroke"
              strokeLinecap="round"
              className="drop-shadow-lg opacity-60"
            />
          </svg>

          {/* Overlay Content */}
          <div className="absolute inset-0 z-30 p-6 md:p-16 flex flex-col justify-between">
            <div className="flex flex-col gap-4 md:gap-8 max-w-4xl mt-8 md:mt-0">
              <h2 className="text-2xl sm:text-3xl md:text-5xl font-serif font-medium leading-snug text-white drop-shadow-lg">
                DISCOVER THE FLAVORS OF FINE DINING AT OUR AUTHENTIC RESTAURANT.
              </h2>
              <p className="text-sm sm:text-base md:text-xl leading-relaxed text-white drop-shadow-lg md:max-w-2xl">
                Indulge in traditional dishes made with the freshest locally sourced ingredients, expertly prepared to showcase the rich culinary heritage.
              </p>
            </div>

            <div className="absolute bottom-6 right-6 md:bottom-16 md:right-16">
              <button
                onClick={() => document.getElementById('menu-categories')?.scrollIntoView({ behavior: 'smooth' })}
                className="flex flex-row md:flex-col items-center gap-2 md:gap-4 text-white hover:text-[#B89B72] transition-colors cursor-pointer drop-shadow-lg"
              >
                <span className="text-xs md:text-sm font-medium tracking-widest uppercase md:[writing-mode:vertical-rl]">SEE MENU</span>
                <span className="text-lg md:text-2xl hidden md:block">&darr;</span>
                <span className="text-lg md:text-2xl block md:hidden">&rarr;</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Categories Section */}
      <section id="menu-categories" className="w-full border-t border-brand-text/10">
        {menuCategories.map((category) => (
          <div
            key={category.id}
            className={`group flex items-center justify-between px-6 py-8 border-b border-brand-text/10 cursor-pointer transition-colors duration-300 ${hoveredCategory === category.id ? 'bg-brand-primary text-brand-bg' : 'hover:bg-brand-primary hover:text-brand-bg'
              }`}
            onMouseEnter={() => setHoveredCategory(category.id)}
            onMouseLeave={() => setHoveredCategory(null)}
          >
            <span className="text-lg font-medium w-16">({category.count})</span>

            <div className="flex-grow flex items-center justify-center relative">
              <h3 className="text-2xl md:text-3xl font-serif font-medium tracking-widest">{category.name}</h3>
            </div>

            {/* <span className="text-2xl font-light"></span> */}
          </div>
        ))}
      </section>

      {/* Coziness Section */}
      <section className="px-6 py-32 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
          <div className="md:col-span-3">
            <p className="text-sm font-medium uppercase tracking-widest">Atmosphere</p>
          </div>
          <div className="md:col-span-9">
            <h2 className="text-3xl md:text-4xl font-serif font-medium leading-snug mb-8">
              THE RESTAURANT'S KITCHEN AND INTERIOR EMBODY THE COZINESS AND WARMTH OF FINE FLAVOR
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <p className="text-lg leading-relaxed">
                Pleasant wooden finishes, natural fabrics and traditional decor elements will make you feel at home. We have created an atmosphere where every guest can relax, enjoy the taste and spend time in the company of close friends and family.
              </p>
              <div>
                <button className="border border-brand-text px-8 py-3 text-sm uppercase tracking-widest font-medium hover:bg-brand-text hover:text-brand-bg transition-colors">
                  Reserve a table
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-7 h-[600px]">
            <img src="https://images.pexels.com/photos/972845/pexels-photo-972845.jpeg" alt="Fresh Salad" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </div>
          <div className="md:col-span-5 grid grid-rows-2 gap-6 h-[600px]">
            <img src="https://images.pexels.com/photos/3071816/pexels-photo-3071816.jpeg" alt="Seafood" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            <img src="https://images.pexels.com/photos/5775055/pexels-photo-5775055.jpeg" alt="Dining Table" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </div>
        </div>
      </section>

      {/* Chef Quote Section */}
      <section className="px-6 py-24 bg-[#E5E0D8]">
        <div className="max-w-5xl mx-auto text-center mb-16">
          <div className="flex items-center justify-center gap-4 mb-8">
            <img src="https://images.pexels.com/photos/3814446/pexels-photo-3814446.jpeg" alt="Chef" className="w-16 h-16 object-cover" referrerPolicy="no-referrer" />
            <div className="text-left">
              <p className="font-bold text-lg">Bj&oslash;rge Hanssen</p>
              <p className="text-sm opacity-70">Chef</p>
            </div>
          </div>
          <h2 className="text-2xl md:text-4xl font-serif font-medium leading-relaxed uppercase">
            "CUISINE IS THE LANGUAGE WE SPEAK TO OUR GUESTS. IN EVERY DISH, EVERY FLAVOR, WE TRY TO CONVEY TO YOU THE EMOTIONS ASSOCIATED WITH CULTURE AND NATURE. WELCOME TO OUR RESTAURANT, WHERE EVERY INGREDIENT IS A STORY AND EVERY DISH IS A UNIQUE MOMENT"
          </h2>
        </div>

        <div className="relative max-w-7xl mx-auto h-[70vh]">
          <img src="https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg" alt="Restaurant Interior Warm" className="w-full h-full object-cover" referrerPolicy="no-referrer" />

          {/* Navigation Arrows */}
          <button className="absolute left-8 top-1/2 -translate-y-1/2 w-12 h-12 bg-brand-bg flex items-center justify-center text-brand-text hover:bg-brand-primary hover:text-brand-bg transition-colors">
            &larr;
          </button>
          <button className="absolute right-8 top-1/2 -translate-y-1/2 w-12 h-12 bg-brand-bg flex items-center justify-center text-brand-text hover:bg-brand-primary hover:text-brand-bg transition-colors">
            &rarr;
          </button>
        </div>
      </section>

      {/* Events Section */}
      <section className="px-6 py-32 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
          <div className="md:col-span-3">
            <p className="text-sm font-medium uppercase tracking-widest">Waiting for you</p>
          </div>
          <div className="md:col-span-9">
            <h2 className="text-3xl md:text-4xl font-serif font-medium uppercase tracking-widest">
              EVENTS IN OUR RESTAURANT
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Large Event */}
          <div className="md:col-span-6">
            <div className="relative h-[500px] mb-6 group cursor-pointer">
              <img src="https://images.pexels.com/photos/5775053/pexels-photo-5775053.jpeg" alt="Tasting Dinner" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <div className="w-24 h-24 bg-brand-primary flex items-center justify-center text-brand-bg text-sm uppercase tracking-widest">
                  View
                </div>
              </div>
            </div>
            <h3 className="text-2xl font-serif font-medium mb-2">Tasting Dinner "Magic of the Flavors"</h3>
            <p className="text-sm opacity-70">April 20th, at 7:00 PM</p>
          </div>

          {/* Small Events */}
          <div className="md:col-span-6 flex flex-col gap-8">
            <div className="grid grid-cols-2 gap-6">
              <div>
                <img src="https://images.pexels.com/photos/3171811/pexels-photo-3171811.jpeg" alt="Party" className="w-full h-48 object-cover mb-4" referrerPolicy="no-referrer" />
                <h3 className="text-lg font-serif font-medium mb-1">"Fine Dining" Party</h3>
                <p className="text-sm opacity-70">May 8th, at 8:00 PM</p>
              </div>
              <div>
                <img src="https://images.pexels.com/photos/8511864/pexels-photo-8511864.jpeg" alt="Cooking Class" className="w-full h-48 object-cover mb-4" referrerPolicy="no-referrer" />
                <h3 className="text-lg font-serif font-medium mb-1">Master class on cooking "Salmon in Nordic style"</h3>
                <p className="text-sm opacity-70">June 16th, at 6:00 PM</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

