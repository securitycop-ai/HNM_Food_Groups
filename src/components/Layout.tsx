import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Trees } from "lucide-react";
import { cn } from "@/lib/utils";

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: "Parkway Capco", path: "/capital" },
    { name: "Parkway Food Sales", path: "/consulting" },
    { name: "Parkway Advisors", path: "/advisors" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  const closeMenu = () => setIsMobileMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-gray-100 shadow-sm">
      <div className="max-w-[1200px] mx-auto px-6 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 z-50 group" onClick={closeMenu}>
          <div className="bg-brand-dark text-white p-1.5 rounded-md flex items-center justify-center transition-transform group-hover:scale-105">
            <Trees size={24} strokeWidth={2.5} />
          </div>
          <span className="font-serif font-bold text-lg md:text-xl tracking-tight text-brand-dark uppercase">
            Parkway Food Group
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={cn(
                "text-sm font-medium transition-colors hover:text-brand-gold",
                location.pathname === link.path ? "text-brand-gold" : "text-brand-dark"
              )}
            >
              {link.name}
            </Link>
          ))}
          <Link
            to="/contact"
            className="bg-brand-gold hover:bg-brand-gold/90 text-white px-6 py-2.5 rounded-full text-sm font-semibold transition-all hover:shadow-md"
          >
            Start Assessment
          </Link>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          className="lg:hidden z-50 p-2 text-brand-dark"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        {/* Mobile Nav */}
        {isMobileMenuOpen && (
          <div className="fixed inset-0 bg-white z-40 flex flex-col pt-24 px-6 pb-6 overflow-y-auto">
            <nav className="flex flex-col gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={closeMenu}
                  className={cn(
                    "text-xl font-medium transition-colors",
                    location.pathname === link.path ? "text-brand-gold" : "text-brand-dark"
                  )}
                >
                  {link.name}
                </Link>
              ))}
              <Link
                to="/contact"
                onClick={closeMenu}
                className="bg-brand-gold text-white text-center px-6 py-4 rounded-full text-lg font-semibold mt-4"
              >
                Start Assessment
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

const Footer = () => {
  return (
    <footer className="bg-brand-dark text-white pt-20 pb-10">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-6">
              <div className="bg-white text-brand-dark p-1.5 rounded-md flex items-center justify-center">
                <Trees size={24} strokeWidth={2.5} />
              </div>
              <span className="font-serif font-bold text-lg tracking-tight uppercase">
                Parkway
              </span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Strategic growth partners reshaping how food brands scale through insight, data, and collaboration.
            </p>
          </div>

          <div>
            <h4 className="font-serif font-semibold text-lg mb-6 text-brand-cream">Our Services</h4>
            <ul className="space-y-4">
              <li><Link to="/consulting" className="text-gray-400 hover:text-brand-gold transition-colors text-sm">Growth Consulting</Link></li>
              <li><Link to="/consulting" className="text-gray-400 hover:text-brand-gold transition-colors text-sm">Brokerage Services</Link></li>
              <li><Link to="/advisors" className="text-gray-400 hover:text-brand-gold transition-colors text-sm">Strategic Advisory</Link></li>
              <li><Link to="/capital" className="text-gray-400 hover:text-brand-gold transition-colors text-sm">Investment Partners</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif font-semibold text-lg mb-6 text-brand-cream">Company</h4>
            <ul className="space-y-4">
              <li><Link to="/about" className="text-gray-400 hover:text-brand-gold transition-colors text-sm">About Us</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-brand-gold transition-colors text-sm">Business Assessment</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-brand-gold transition-colors text-sm">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif font-semibold text-lg mb-6 text-brand-cream">Contact</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li><a href="tel:1-416-722-1854" className="hover:text-brand-gold transition-colors">1-416-722-1854</a></li>
              <li><a href="mailto:drew@parkwayfoodgroup.com" className="hover:text-brand-gold transition-colors">drew@parkwayfoodgroup.com</a></li>
              <li><a href="#" className="hover:text-brand-gold transition-colors">LinkedIn</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © 2026 Parkway Food Group. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-gray-500">
            <Link to="#" className="hover:text-brand-cream transition-colors">Privacy Policy</Link>
            <Link to="#" className="hover:text-brand-cream transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="min-h-screen flex flex-col font-sans text-brand-dark bg-white">
      <Header />
      <main className="flex-grow">{children}</main>
      <Footer />
    </div>
  );
};