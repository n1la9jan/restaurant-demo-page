export default function Footer() {
  return (
    <footer className="bg-brand-primary text-brand-bg pt-24 pb-8 px-6 relative overflow-hidden">
      {/* Abstract lines in background */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <svg viewBox="0 0 1000 400" className="w-full h-full" preserveAspectRatio="none">
          <path d="M0,200 C300,400 700,0 1000,200" fill="none" stroke="currentColor" strokeWidth="2" />
          <path d="M0,300 C400,100 600,300 1000,100" fill="none" stroke="currentColor" strokeWidth="2" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <h2 className="text-[12vw] leading-none font-serif font-bold tracking-tighter mb-16">
          ROY FINE DINING
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-24">
          <div className="col-start-2">
            <p className="text-sm mb-2 opacity-80">Everyday</p>
            <p className="font-medium">Grenseveien 9, 113 Oslo</p>
            <p className="font-medium">08:00 &mdash; 23:00</p>
          </div>
          <div>
            <p className="text-sm mb-2 opacity-80">Contacts</p>
            <p className="font-medium">hi@royfinedining.com</p>
            <p className="font-medium">+47 467 54 46 35</p>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center text-xs opacity-80 border-t border-brand-bg/20 pt-8">
          <p>2024 Roy Fine Dining. All rights reserved.</p>
          <div className="flex gap-8 mt-4 md:mt-0">
            <a href="#" className="hover:opacity-100 transition-opacity">Privacy Policy</a>
            <a href="#" className="hover:opacity-100 transition-opacity">Terms of use</a>
            <a href="#" className="hover:opacity-100 transition-opacity">Partnership</a>
            <a href="#" className="hover:opacity-100 transition-opacity">Our Social Media</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

