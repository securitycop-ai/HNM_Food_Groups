import React from "react";
import { Link } from "react-router-dom";
import { Store, Zap, MapPin, Handshake } from "lucide-react";
import { PageHero } from "@/components/PageHero";

const Consulting = () => {
  return (
    <div className="animate-fade-in">
      <PageHero 
        label="Sales Brokerage"
        title="Parkway Food Sales"
        description="A next-generation sales brokerage that drives sales volumes at key retailers and foodservice distributors across North America."
      />
      
      <section className="py-20 px-8 bg-brand-cream">
        <div className="max-w-[1200px] mx-auto">
          <p className="text-[12px] font-bold tracking-[3px] uppercase text-brand-gold mb-4">Our Capabilities</p>
          <h2 className="font-serif text-[clamp(2rem,3.5vw,3rem)] leading-[1.1] mb-4">Our Approach</h2>
          <p className="text-[16px] text-brand-gray max-w-[580px] leading-[1.7]">
            From commercialization to full-scale execution, we collaborate closely with your team at every stage of the journey.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
            {[
              {
                title: "Retail Channel",
                desc: "Strategic placement and growth at key retail partners nationwide, driving visibility and velocity at shelf.",
                icon: <Store size={28} className="text-white" />
              },
              {
                title: "Foodservice",
                desc: "Distribution partnerships with leading foodservice operators and distributors across the country.",
                icon: <MapPin size={28} className="text-white" />
              },
              {
                title: "Commercialization",
                desc: "From concept to shelf — full-scale execution support designed to get your product market-ready fast.",
                icon: <Zap size={28} className="text-white" />
              },
              {
                title: "Partnership",
                desc: "Close collaboration with your team at every stage — we integrate with your business, not just consult.",
                icon: <Handshake size={28} className="text-white" />
              }
            ].map((card, i) => (
              <div key={i} className="bg-white rounded-[16px] p-8 shadow-[0_2px_20px_rgba(0,0,0,0.07)] hover:-translate-y-1.5 hover:shadow-[0_12px_40px_rgba(0,0,0,0.12)] transition-all duration-250 cursor-pointer">
                <div className="w-[60px] h-[60px] bg-brand-gold rounded-full flex items-center justify-center mb-6">
                  {card.icon}
                </div>
                <h3 className="font-serif text-[1.4rem] mb-3">{card.title}</h3>
                <p className="text-[15px] text-brand-gray leading-[1.7]">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-brand-gold py-20 px-8 text-center">
        <h2 className="font-serif text-[clamp(2rem,3vw,2.8rem)] text-white mb-4">Drive Your Sales Growth</h2>
        <p className="text-[16px] text-white/85 max-w-[520px] mx-auto mb-10 leading-[1.7]">
          Partner with Parkway Food Sales to accelerate your market presence and build lasting retail relationships.
        </p>
        <div className="flex justify-center gap-4 flex-wrap">
          <Link
            to="/contact"
            className="bg-white hover:bg-[#f0ede8] text-brand-dark px-7 py-3.5 rounded font-bold text-[14px] tracking-[0.5px] uppercase transition-colors inline-block"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Consulting;