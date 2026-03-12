import { Link, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';

export default function Navbar() {
  const location = useLocation();
  const isHome = location.pathname === '/';
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {isHome && (
        <div className="px-6 pt-8 pb-2 text-center bg-brand-bg w-full">
          <h1 className="text-[11vw] leading-[0.85] font-serif font-bold tracking-tighter text-brand-primary">
            ROY'S FINE DINING
          </h1>
        </div>
      )}
      <nav className={`w-full px-6 py-6 flex justify-between items-center transition-all duration-300 sticky top-0 z-50 ${isScrolled || !isHome || isMobileMenuOpen ? 'bg-brand-bg shadow-sm' : 'bg-transparent'}`}>
        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8 text-sm uppercase tracking-widest font-medium">
          <Link to="/" className="hover:text-brand-primary transition-colors">Home</Link>
          <Link to="/menu" className="hover:text-brand-primary transition-colors">Menu</Link>
          <Link to="/reservation" className="hover:text-brand-primary transition-colors">Reservation</Link>
          <Link to="/about" className="hover:text-brand-primary transition-colors">About</Link>
          <Link to="/contact" className="hover:text-brand-primary transition-colors">Contact us</Link>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-sm uppercase tracking-widest font-medium hover:text-brand-primary transition-colors"
          >
            {isMobileMenuOpen ? 'Close' : 'Menu'}
          </button>
        </div>

        <div className="hidden md:flex gap-8 text-sm uppercase tracking-widest font-medium">
          <span>Ph No</span>
          <span>+1 825 423-1261</span>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMobileMenuOpen && (
          <div className="absolute top-full left-0 w-full bg-brand-bg shadow-md flex flex-col px-6 py-8 gap-6 text-sm uppercase tracking-widest font-medium border-t border-brand-text/10 md:hidden">
            <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-brand-primary transition-colors">Home</Link>
            <Link to="/menu" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-brand-primary transition-colors">Menu</Link>
            <Link to="/reservation" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-brand-primary transition-colors">Reservation</Link>
            <Link to="/about" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-brand-primary transition-colors">About</Link>
            <Link to="/contact" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-brand-primary transition-colors">Contact us</Link>
            <div className="pt-6 border-t border-brand-text/10 flex flex-col gap-4 mt-2">
              <span>En / No</span>
              <span>+1 825 423-1261</span>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}

