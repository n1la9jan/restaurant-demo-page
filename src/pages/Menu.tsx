import { useState } from 'react';

type MenuItem = {
  name: string;
  price: string;
  image: string;
};

type MenuData = {
  [category: string]: MenuItem[];
};

const menuData: MenuData = {
  Main: [
    { name: "Pasta Balognese", price: "€10.00", image: "https://images.pexels.com/photos/1437267/pexels-photo-1437267.jpeg" },
    { name: "Lasagna With Veal And Mushrooms", price: "€15.00", image: "https://images.pexels.com/photos/4162496/pexels-photo-4162496.jpeg" },
    { name: "Bacon Carbonara", price: "€12.00", image: "https://images.pexels.com/photos/5419339/pexels-photo-5419339.jpeg" },
    { name: "Frittata With Beans And Tomatoes", price: "€17.00", image: "https://images.pexels.com/photos/5419339/pexels-photo-5419339.jpeg" },
    { name: "Chicken And Mashroom Fettuccini Pasta", price: "€21.00", image: "https://images.pexels.com/photos/5419339/pexels-photo-5419339.jpeg" },
    { name: "Vitello Tonato", price: "€14.00", image: "https://images.pexels.com/photos/5419339/pexels-photo-5419339.jpeg" },
    { name: "Tortellini With Spinach And Cheese", price: "€13.00", image: "https://images.pexels.com/photos/5419339/pexels-photo-5419339.jpeg" },
    { name: "Spicy Penne Pasta Arabiata", price: "€11.00", image: "https://images.pexels.com/photos/5419339/pexels-photo-5419339.jpeg" },
  ],
  Pizza: [
    { name: "Margherita", price: "€12.00", image: "https://images.pexels.com/photos/11230267/pexels-photo-11230267.jpeg" },
    { name: "Pepperoni", price: "€14.00", image: "https://images.pexels.com/photos/30849268/pexels-photo-30849268.jpeg" },
    { name: "Quattro Formaggi", price: "€16.00", image: "https://images.pexels.com/photos/30849268/pexels-photo-30849268.jpeg" },
    { name: "Diavola", price: "€15.00", image: "https://images.pexels.com/photos/30849268/pexels-photo-30849268.jpeg" },
  ],
  Lunch: [
    { name: "Business Lunch Set 1", price: "€25.00", image: "https://images.pexels.com/photos/1152237/pexels-photo-1152237.jpeg" },
    { name: "Business Lunch Set 2", price: "€28.00", image: "https://images.pexels.com/photos/1152237/pexels-photo-1152237.jpeg" },
  ],
  Salads: [
    { name: "Caesar Salad", price: "€12.00", image: "https://images.pexels.com/photos/1059905/pexels-photo-1059905.jpeg" },
    { name: "Greek Salad", price: "€10.00", image: "https://images.pexels.com/photos/1059905/pexels-photo-1059905.jpeg" },
  ],
  Drinks: [
    { name: "Espresso", price: "€3.00", image: "https://images.pexels.com/photos/605408/pexels-photo-605408.jpeg" },
    { name: "Cappuccino", price: "€4.50", image: "https://images.pexels.com/photos/605408/pexels-photo-605408.jpeg" },
  ],
  Desserts: [
    { name: "Tiramisu", price: "€8.00", image: "https://images.pexels.com/photos/1414234/pexels-photo-1414234.jpeg" },
    { name: "Panna Cotta", price: "€7.00", image: "https://images.pexels.com/photos/1414234/pexels-photo-1414234.jpeg" },
  ],
  Appetizers: [
    { name: "Bruschetta", price: "€6.00", image: "https://images.pexels.com/photos/1195941/pexels-photo-1195941.jpeg" },
    { name: "Carpaccio", price: "€14.00", image: "https://images.pexels.com/photos/1195941/pexels-photo-1195941.jpeg" },
  ],
  Bar: [
    { name: "Negroni", price: "€12.00", image: "https://images.pexels.com/photos/5877/red-couple-night-romantic.jpg" },
    { name: "Aperol Spritz", price: "€10.00", image: "https://images.pexels.com/photos/5877/red-couple-night-romantic.jpg" },
  ]
};

const categories = Object.keys(menuData);

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState(categories[0]);
  const [activeItemIndex, setActiveItemIndex] = useState(2); // Default to 3rd item (Bacon Carbonara) like the image

  const currentItems = menuData[activeCategory];
  const activeItem = currentItems[activeItemIndex] || currentItems[0];

  return (
    <div className="w-full px-6 py-24 max-w-7xl mx-auto">
      <h1 className="text-6xl md:text-[8rem] font-serif mb-12 tracking-tight">Menu</h1>

      {/* Categories */}
      <div className="flex flex-wrap items-center gap-x-3 gap-y-4 text-2xl md:text-3xl lg:text-4xl mb-16 md:pl-32 font-light">
        {categories.map((category, index) => (
          <div key={category} className="flex items-center gap-3">
            <button
              onClick={() => {
                setActiveCategory(category);
                setActiveItemIndex(0); // Reset active item when category changes
              }}
              className={`transition-colors hover:text-[#B89B72] ${activeCategory === category
                ? 'underline underline-offset-8 decoration-1 text-brand-text'
                : 'text-brand-text'
                }`}
            >
              {category}
            </button>
            {index < categories.length - 1 && (
              <span className="text-brand-text/50">/</span>
            )}
          </div>
        ))}
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
        {/* Left Column: Image */}
        <div className="w-full aspect-square bg-gray-200 overflow-hidden">
          <img
            src={activeItem.image}
            alt={activeItem.name}
            className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Right Column: Items List */}
        <div className="flex flex-col w-full animate-in fade-in duration-500" key={activeCategory}>
          {currentItems.map((item, index) => (
            <div
              key={item.name}
              onMouseEnter={() => setActiveItemIndex(index)}
              className={`flex justify-between items-center py-5 border-b border-brand-text/20 cursor-pointer transition-colors ${activeItemIndex === index ? 'text-[#B89B72]' : 'text-brand-text hover:text-[#B89B72]/70'
                }`}
            >
              <span className="text-lg md:text-xl font-light tracking-wide">{item.name}</span>
              <span className="text-sm md:text-base font-medium tracking-wider">{item.price}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

