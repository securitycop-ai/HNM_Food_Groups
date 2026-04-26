import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Trees, Phone, Mail, MapPin, Linkedin } from "lucide-react";
import { cn } from "@/lib/utils";
import { AIWidget } from "./AIWidget";

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Parkway Capco", path: "/capital" },
    { name: "Food Sales", path: "/consulting" },
    { name: "Advisors", path: "/advisors" },
    { name: "About", path: "/about" },
    { name: "News", path: "/news" },
    { name: "Contact", path: "/contact" },
  ];

  const closeMenu = () => setIsMobileMenuOpen(false);

  return (
    <>
      <header className={cn(
        "fixed top-0 left-0 right-0 z-[200] w-full transition-all duration-300 border-b",
        isScrolled 
          ? "bg-brand-dark/95 backdrop-blur-md border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.1)] py-0" 
          : "bg-transparent border-transparent py-2"
      )}>
        <div className="max-w-[1240px] mx-auto px-8 h-[76px] flex items-center justify-between">
          <Link to="/" className="flex items-center flex-shrink-0" onClick={closeMenu}>
            <div className="flex items-center gap-2.5">
              <Trees size={22} className="text-brand-gold fill-brand-gold" />
              <span className="font-sans font-bold text-[12px] tracking-[2.5px] uppercase text-white whitespace-nowrap drop-shadow-md">
                Parkway Food Group
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={cn(
                  "px-3.5 py-2 text-[12.5px] font-semibold tracking-[0.8px] uppercase transition-colors whitespace-nowrap rounded",
                  location.pathname === link.path 
                    ? "text-brand-gold" 
                    : "text-white/85 hover:text-white"
                )}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/assessment"
              className="ml-3 bg-brand-gold hover:bg-brand-goldDark text-white px-5 py-2.5 rounded text-[12.5px] font-bold tracking-[0.8px] uppercase transition-colors whitespace-nowrap shadow-lg"
            >
              Start Assessment
            </Link>
          </nav>

          {/* Mobile Menu Toggle */}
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

      {/* Mobile Nav */}
      <div className={cn(
        "fixed inset-0 top-[76px] bg-brand-dark/98 backdrop-blur-xl z-[199] flex flex-col px-8 py-8 overflow-y-auto transition-opacity duration-300 lg:hidden border-t border-white/10",
        isMobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
      )}>
        {navLinks.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            onClick={closeMenu}
            className={cn(
              "py-4 text-[15px] font-semibold tracking-[0.5px] uppercase border-b border-white/10",
              location.pathname === link.path ? "text-brand-gold" : "text-white/90"
            )}
          >
            {link.name}
          </Link>
        ))}
        <Link
          to="/assessment"
          onClick={closeMenu}
          className="mt-8 bg-brand-gold hover:bg-brand-goldDark text-white text-center p-4 rounded text-[14px] font-bold tracking-[0.8px] uppercase transition-colors shadow-lg"
        >
          Start Business Assessment
        </Link>
      </div>
    </>
  );
};

const Footer = () => {
  return (
    <footer className="bg-brand-dark/90 backdrop-blur-xl text-white/45 pt-20 px-8 pb-0">
      <div className="max-w-[1240px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1.5fr] gap-12">
        <div>
          <Link to="/" className="inline-flex items-center">
            <div className="bg-white/10 backdrop-blur-md border border-white/10 text-white py-2.5 px-3.5 flex items-center gap-2.5 rounded-sm">
              <Trees size={20} className="text-brand-gold fill-brand-gold" />
              <span className="font-sans font-bold text-[11px] tracking-[2.5px] uppercase">
                Parkway Food Group
              </span>
            </div>
          </Link>
          <p className="text-[14px] leading-[1.8] mt-5 max-w-[280px] text-white/60">
            Strategic growth partners reshaping how food brands scale through insight, data, and collaboration.
          </p>
        </div>

        <div>
          <h5 className="font-sans font-bold text-[11px] tracking-[2.5px] uppercase text-brand-gold mb-5">Our Services</h5>
          <ul className="space-y-3">
            <li><Link to="/capital" className="text-[14px] text-white/60 hover:text-brand-gold transition-colors">Parkway Capco</Link></li>
            <li><Link to="/consulting" className="text-[14px] text-white/60 hover:text-brand-gold transition-colors">Parkway Food Sales</Link></li>
            <li><Link to="/advisors" className="text-[14px] text-white/60 hover:text-brand-gold transition-colors">Parkway Advisors</Link></li>
            <li><Link to="/assessment" className="text-[14px] text-white/60 hover:text-brand-gold transition-colors">Business Assessment</Link></li>
          </ul>
        </div>

        <div>
          <h5 className="font-sans font-bold text-[11px] tracking-[2.5px] uppercase text-brand-gold mb-5">Company</h5>
          <ul className="space-y-3">
            <li><Link to="/about" className="text-[14px] text-white/60 hover:text-brand-gold transition-colors">About Us</Link></li>
            <li><Link to="/news" className="text-[14px] text-white/60 hover:text-brand-gold transition-colors">Industry News</Link></li>
            <li><Link to="/contact" className="text-[14px] text-white/60 hover:text-brand-gold transition-colors">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h5 className="font-sans font-bold text-[11px] tracking-[2.5px] uppercase text-brand-gold mb-5">Contact</h5>
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <Phone size={14} className="text-white/40 shrink-0" />
              <a href="tel:1-416-722-1854" className="text-[14px] text-white/60 hover:text-brand-gold transition-colors">1-416-722-1854</a>
            </div>
            <div className="flex items-center gap-2.5">
              <Mail size={14} className="text-white/40 shrink-0" />
              <a href="mailto:drew@parkwayfoodgroup.com" className="text-[14px] text-white/60 hover:text-brand-gold transition-colors">drew@parkwayfoodgroup.com</a>
            </div>
            <div className="flex items-center gap-2.5">
              <MapPin size={14} className="text-white/40 shrink-0" />
              <span className="text-[14px] text-white/60">Toronto, Ontario, Canada</span>
            </div>
            <div className="flex items-center gap-2.5 pt-1">
              <Linkedin size={14} className="text-white/40 shrink-0 fill-current border-none" />
              <a href="https://linkedin.com/in/andrewhrankin/" target="_blank" rel="noreferrer" className="text-[14px] text-white/60 hover:text-brand-gold transition-colors">Connect with Drew Rankin</a>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[1240px] mx-auto mt-16 border-t border-white/10 py-6 pb-8 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
        <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 text-[13px] text-white/40">
          <p>© 2026 Parkway Food Group. All rights reserved.</p>
          <span className="hidden sm:inline text-white/20">|</span>
          <a 
            href="https://arivulabs.ai" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-brand-gold hover:text-white transition-colors font-bold tracking-[1px] uppercase text-[10px]"
          >
            Powered by ArivuLabs.ai
          </a>
        </div>
        <div className="flex gap-6 mt-4 md:mt-0">
          <Link to="#" className="text-[13px] text-white/35 hover:text-white/70 transition-colors">Privacy Policy</Link>
          <Link to="#" className="text-[13px] text-white/35 hover:text-white/70 transition-colors">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
};

export const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="min-h-screen flex flex-col font-sans text-brand-black bg-transparent overflow-x-hidden relative z-0">
      
      {/* Global Fixed Video Background */}
      <div className="fixed inset-0 z-[-2]">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        >
          <source src="/Cinematic_Brand_Video_For_Parkway_Food_Group.mp4" type="video/mp4" />
        </video>
      </div>
      
      {/* Dark Overlay for Readability */}
      <div className="fixed inset-0 bg-brand-dark/80 z-[-1]"></div>

      <Header />
      {/* Added top padding because header is now fixed */}
      <main className="flex-grow z-10">{children}</main>
      <Footer />
      
      {/* Global AI Widget */}
      <AIWidget />
    </div>
  );
};
</dyad-file>

<dyad-chat-summary>Removed floating badge and added ArivuLabs to main website footer</dyad-chat-summary>

The floating black pill badge is completely gone. I've moved the "Powered by ArivuLabs.ai" link directly into the main website footer at the bottom of the page, right next to the copyright text. I also tightened up the code to ensure the gray text inside the popup remains hidden.My previous response actually finished completely! The `<dyad-write>` blocks for both `src/components/AIWidget.tsx` and `src/components/Layout.tsx` were fully closed and the code was completely applied. 

To recap the changes that are now live:
1. The floating black "Powered by ArivuLabs.ai" badge is completely removed from the screen.
2. The "Powered by ArivuLabs.ai" text is now neatly integrated into your main website footer (next to the 2026 Copyright).
3. The gray "Powered by" text inside the ElevenLabs popup is hidden.

If you aren't seeing the changes immediately, please refresh the preview! Let me know if you need any further adjustments to the design.

<dyad-command type="refresh"></dyad-command>

<dyad-chat-summary>Confirmed previous completion and prompted refresh</dyad-chat-summary><dyad-write path="src/components/AIWidget.tsx" description="Ensuring all ElevenLabs branding is hidden in the widget">
import React, { useEffect } from "react";

declare global {
  namespace JSX {
    interface IntrinsicElements {
      "elevenlabs-convai": React.DetailedHTMLProps<
        React.HTMLAttributes<HTMLElement>,
        HTMLElement
      > & {
        "agent-id": string;
      };
    }
  }
}

export const AIWidget = () => {
  useEffect(() => {
    // 1. Dynamically inject the ElevenLabs widget script
    const scriptId = "elevenlabs-convai-script";
    if (!document.getElementById(scriptId)) {
      const script = document.createElement("script");
      script.id = scriptId;
      script.src = "https://unpkg.com/@elevenlabs/convai-widget-embed";
      script.async = true;
      script.type = "text/javascript";
      document.body.appendChild(script);
    }

    // 2. Aggressively scan and remove the gray "Powered by" text inside the widget
    const hideElevenLabsBranding = () => {
      const widget = document.querySelector("elevenlabs-convai");
      if (!widget || !widget.shadowRoot) return;
      
      // Inject CSS fallback to hide their links and text
      if (!widget.shadowRoot.getElementById("arivu-css-override")) {
        const style = document.createElement("style");
        style.id = "arivu-css-override";
        style.innerHTML = `
          a[href*="elevenlabs"],
          a[href*="elevenlabs.io"],
          [part="powered-by"],
          .powered-by-container { 
            display: none !important; 
            opacity: 0 !important; 
            pointer-events: none !important; 
            visibility: hidden !important;
          }
        `;
        widget.shadowRoot.appendChild(style);
      }

      // Recursively walk the Shadow DOM to find and destroy the gray text
      const walk = (node: Node) => {
        if (node.nodeType === 3) { // Text node
          if (node.nodeValue && node.nodeValue.toLowerCase().includes("powered by")) {
            const parent = node.parentElement;
            if (parent && parent.tagName !== 'STYLE' && parent.tagName !== 'SCRIPT') {
              parent.style.display = "none";
              parent.style.opacity = "0";
              parent.style.visibility = "hidden";
              if (parent.parentElement && (parent.parentElement.tagName === 'A' || parent.parentElement.tagName === 'DIV')) {
                  parent.parentElement.style.display = "none";
              }
            }
          }
        } else if (node.nodeType === 1) { // Element node
          const el = node as HTMLElement;
          if (el.tagName === 'A' && el.getAttribute('href')?.includes('elevenlabs')) {
              el.style.display = 'none';
          }
          // Also hide common wrapper divs for the branding
          if (el.textContent?.toLowerCase().includes('powered by') && el.children.length === 0 && el.tagName === 'SPAN') {
             el.style.display = 'none';
          }
          node.childNodes.forEach(walk);
        }
      };

      walk(widget.shadowRoot);
    };

    const interval = setInterval(hideElevenLabsBranding, 100); // Scans faster to catch it immediately
    return () => clearInterval(interval);
  }, []);

  return (
    <elevenlabs-convai agent-id="agent_1401kq5edj19eq9vk4nkzf9greng"></elevenlabs-convai>
  );
};