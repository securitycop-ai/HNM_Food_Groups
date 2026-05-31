import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Phone, Mail, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
    { name: "Why Choose Us", path: "/why-us" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  const closeMenu = () => setIsMobileMenuOpen(false);

  return (
    <>
      <header className={cn(
        "fixed top-0 left-0 right-0 z-[200] w-full transition-all duration-300 border-b",
        isScrolled
          ? "bg-[#1a0800]/95 backdrop-blur-md border-[#5a3010]/30 shadow-[0_4px_30px_rgba(0,0,0,0.3)] py-0"
          : "bg-transparent border-transparent py-2"
      )}>
        <div className="max-w-[1240px] mx-auto px-8 h-[76px] flex items-center justify-between">
          <Link to="/" className="flex items-center flex-shrink-0" onClick={closeMenu}>
            <img src="/hnm-logo.svg" alt="HNM Food Groups" className="h-12 w-auto" />
          </Link>

          <nav className="hidden lg:flex items-center">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={cn(
                  "px-3.5 py-2 text-[12.5px] font-semibold tracking-[0.8px] uppercase transition-colors whitespace-nowrap rounded",
                  location.pathname === link.path
                    ? "text-[#f5e3b1]"
                    : "text-white/80 hover:text-[#f5e3b1]"
                )}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          <button
            className="lg:hidden flex flex-col gap-[5px] p-2 bg-transparent border-none cursor-pointer"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Menu"
          >
            <span className={cn("w-[22px] h-[1.5px] bg-white transition-all", isMobileMenuOpen && "transform rotate-45 translate-y-[6.5px]")}></span>
            <span className={cn("w-[22px] h-[1.5px] bg-white transition-all", isMobileMenuOpen && "opacity-0")}></span>
            <span className={cn("w-[22px] h-[1.5px] bg-white transition-all", isMobileMenuOpen && "transform -rotate-45 -translate-y-[6.5px]")}></span>
          </button>
        </div>
      </header>

      <div className={cn(
        "fixed inset-0 top-[76px] bg-[#1a0800]/98 backdrop-blur-xl z-[199] flex flex-col px-8 py-8 overflow-y-auto transition-opacity duration-300 lg:hidden border-t border-white/10",
        isMobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
      )}>
        {navLinks.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            onClick={closeMenu}
            className={cn(
              "py-4 text-[15px] font-semibold tracking-[0.5px] uppercase border-b border-white/10",
              location.pathname === link.path ? "text-[#f5e3b1]" : "text-white/90"
            )}
          >
            {link.name}
          </Link>
        ))}
      </div>
    </>
  );
};

const Footer = () => {
  return (
    <footer className="bg-[#140600]/95 backdrop-blur-xl text-white/45 pt-20 px-8 pb-0">
      <div className="max-w-[1240px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1.5fr] gap-12">
        <div>
          <Link to="/" className="inline-flex items-center">
            <img src="/hnm-logo.svg" alt="HNM Food Groups" className="h-14 w-auto opacity-80" />
          </Link>
          <p className="text-[14px] leading-[1.8] mt-5 max-w-[280px] text-white/60">
            Clean-label, naturally sourced breakfast cereals crafted to meet modern nutritional standards and evolving consumer preferences.
          </p>
        </div>

        <div>
          <h5 className="font-sans font-bold text-[11px] tracking-[2.5px] uppercase text-[#f5e3b1] mb-5">Products</h5>
          <ul className="space-y-3">
            <li><Link to="/products" className="text-[14px] text-white/60 hover:text-[#f5e3b1] transition-colors">Organic Millet Cereal</Link></li>
            <li><Link to="/products" className="text-[14px] text-white/60 hover:text-[#f5e3b1] transition-colors">Breakfast Range</Link></li>
          </ul>
        </div>

        <div>
          <h5 className="font-sans font-bold text-[11px] tracking-[2.5px] uppercase text-[#f5e3b1] mb-5">Company</h5>
          <ul className="space-y-3">
            <li><Link to="/about" className="text-[14px] text-white/60 hover:text-[#f5e3b1] transition-colors">About Us</Link></li>
            <li><Link to="/why-us" className="text-[14px] text-white/60 hover:text-[#f5e3b1] transition-colors">Why Choose Us</Link></li>
            <li><Link to="/contact" className="text-[14px] text-white/60 hover:text-[#f5e3b1] transition-colors">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h5 className="font-sans font-bold text-[11px] tracking-[2.5px] uppercase text-[#f5e3b1] mb-5">Contact</h5>
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <Phone size={14} className="text-white/40 shrink-0" />
              <a href="tel:+447393066783" className="text-[14px] text-white/60 hover:text-[#f5e3b1] transition-colors">+44 7393 066783</a>
            </div>
            <div className="flex items-center gap-2.5">
              <Mail size={14} className="text-white/40 shrink-0" />
              <a href="mailto:hnmgroups.uk@outlook.com" className="text-[14px] text-white/60 hover:text-[#f5e3b1] transition-colors">hnmgroups.uk@outlook.com</a>
            </div>
            <div className="flex items-center gap-2.5">
              <MapPin size={14} className="text-white/40 shrink-0" />
              <span className="text-[14px] text-white/60">Cardiff, Wales, United Kingdom</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[1240px] mx-auto mt-16 border-t border-white/10 py-6 pb-8 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
        <p className="text-[13px] text-white/40">© 2026 HNM Food Groups. All rights reserved.</p>
        <div className="flex gap-6 mt-4 md:mt-0">
          <Link to="#" className="text-[13px] text-white/35 hover:text-white/70 transition-colors">Privacy Policy</Link>
          <Link to="#" className="text-[13px] text-white/35 hover:text-white/70 transition-colors">Allergen Info</Link>
          <Link to="#" className="text-[13px] text-white/35 hover:text-white/70 transition-colors">Food Safety</Link>
        </div>
      </div>
    </footer>
  );
};

export const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="min-h-screen flex flex-col font-sans text-white overflow-x-hidden relative z-0">
      <div className="fixed inset-0 z-[-1]" style={{
        background: "radial-gradient(ellipse at 20% 50%, #4a2200 0%, #2c1200 40%, #1a0800 100%)"
      }} />
      <Header />
      <main className="flex-grow z-10">{children}</main>
      <Footer />
    </div>
  );
};
