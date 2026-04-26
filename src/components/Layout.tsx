import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Trees } from "lucide-react";
import { cn } from "@/lib/utils";

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: "Parkway Capital Corp", path: "/capital" },
    { name: "Parkway Food Sales", path: "/consulting" },
    { name: "Parkway Advisors", path: "/advisors" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  const closeMenu = () => setIsMobileMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-[#e8e4de]">
      <div className="max-w-[1200px] mx-auto px-8 h-[72px] flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5 z-50" onClick={closeMenu}>
          <div className="bg-brand-dark text-white py-1.5 px-2.5 flex items-center gap-2">
            <Trees size={22} className="text-brand-gold" />
            <span className="font-sans font-bold text-[12px] tracking-[1.5px] uppercase">
              Parkway Food Group
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={cn(
                "text-[13px] font-semibold tracking-[0.5px] uppercase transition-colors hover:text-brand-gold",
                location.pathname === link.path ? "text-brand-gold" : "text-brand-dark"
              )}
            >
              {link.name}
            </Link>
          ))}
          <Link
            to="/contact"
            className="bg-brand-gold hover:bg-brand-goldDark text-white px-5 py-2.5 rounded text-[13px] font-bold tracking-[0.5px] uppercase transition-colors"
          >
            Start Assessment
          </Link>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          className="lg:hidden z-50 flex flex-col gap-[5px] p-1 bg-transparent border-none cursor-pointer"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Menu"
        >
          <span className={cn("w-6 h-[2px] bg-brand-dark transition-all", isMobileMenuOpen && "transform rotate-45 translate-y-[7px]")}></span>
          <span className={cn("w-6 h-[2px] bg-brand-dark transition-all", isMobileMenuOpen && "opacity-0")}></span>
          <span className={cn("w-6 h-[2px] bg-brand-dark transition-all", isMobileMenuOpen && "transform -rotate-45 -translate-y-[7px]")}></span>
        </button>

        {/* Mobile Nav */}
        <div className={cn(
          "fixed inset-x-0 top-[72px] bg-white border-b border-[#e8e4de] px-8 py-6 z-40 flex flex-col gap-5 lg:hidden transition-all duration-300",
          isMobileMenuOpen ? "opacity-100 visible" : "opacity-0 invisible"
        )}>
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={closeMenu}
              className={cn(
                "text-[14px] font-semibold tracking-[0.5px] uppercase",
                location.pathname === link.path ? "text-brand-gold" : "text-brand-dark"
              )}
            >
              {link.name}
            </Link>
          ))}
          <Link
            to="/contact"
            onClick={closeMenu}
            className="bg-brand-gold text-white w-fit px-5 py-2.5 rounded text-[13px] font-bold tracking-[0.5px] uppercase mt-2"
          >
            Start Assessment
          </Link>
        </div>
      </div>
    </header>
  );
};

const Footer = () => {
  return (
    <footer className="bg-brand-dark text-white/70 pt-20 px-8 pb-0">
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1.5fr] gap-12">
        <div>
          <div className="bg-white text-brand-dark py-1.5 px-2.5 flex items-center gap-2 w-fit mb-4">
            <Trees size={18} className="text-brand-gold" />
            <span className="font-sans font-bold text-[12px] tracking-[1.5px] uppercase">
              Parkway Food Group
            </span>
          </div>
          <p className="text-[14px] leading-[1.7] text-white/55 max-w-[300px]">
            Strategic growth partners reshaping how food brands scale through insight, data, and collaboration.
          </p>
        </div>

        <div>
          <h4 className="font-sans font-bold text-[12px] tracking-[2px] uppercase text-brand-gold mb-5">Our Services</h4>
          <ul className="space-y-3">
            <li><Link to="/consulting" className="text-[14px] text-white/55 hover:text-brand-gold transition-colors">Growth Consulting</Link></li>
            <li><Link to="/consulting" className="text-[14px] text-white/55 hover:text-brand-gold transition-colors">Brokerage Services</Link></li>
            <li><Link to="/advisors" className="text-[14px] text-white/55 hover:text-brand-gold transition-colors">Strategic Advisory</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-sans font-bold text-[12px] tracking-[2px] uppercase text-brand-gold mb-5">Company</h4>
          <ul className="space-y-3">
            <li><Link to="/about" className="text-[14px] text-white/55 hover:text-brand-gold transition-colors">About Us</Link></li>
            <li><Link to="/contact" className="text-[14px] text-white/55 hover:text-brand-gold transition-colors">Business Assessment</Link></li>
            <li><Link to="/contact" className="text-[14px] text-white/55 hover:text-brand-gold transition-colors">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-sans font-bold text-[12px] tracking-[2px] uppercase text-brand-gold mb-5">Contact</h4>
          <ul className="space-y-3">
            <li><a href="tel:1-416-722-1854" className="text-[14px] text-white/55 hover:text-brand-gold transition-colors flex items-center gap-2">1-416-722-1854</a></li>
            <li><a href="mailto:drew@parkwayfoodgroup.com" className="text-[14px] text-white/55 hover:text-brand-gold transition-colors flex items-center gap-2">drew@parkwayfoodgroup.com</a></li>
            <li><a href="#" className="text-[14px] text-white/55 hover:text-brand-gold transition-colors flex items-center gap-2">LinkedIn</a></li>
          </ul>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto mt-12 border-t border-white/10 py-6 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-[13px] text-white/35">
          © 2026 Parkway Food Group. All rights reserved.
        </p>
        <div className="flex gap-6">
          <Link to="#" className="text-[13px] text-white/35 hover:text-white transition-colors">Privacy Policy</Link>
          <Link to="#" className="text-[13px] text-white/35 hover:text-white transition-colors">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
};

export const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="min-h-screen flex flex-col font-sans text-brand-dark bg-white overflow-x-hidden">
      <Header />
      <main className="flex-grow">{children}</main>
      <Footer />
    </div>
  );
};