import React from "react";
import { Link } from "react-router-dom";
import { Package, Layers, DollarSign, Globe, Cpu, Briefcase, Users, Sparkles, ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";

const Consulting = () => {
  return (
    <div className="animate-fade-in">
      <PageHero 
        label="Sales Brokerage"
        title="Parkway Food Sales"
        description="A next-generation sales brokerage that drives sales volumes at key retailers and foodservice distributors across Canada and beyond."
        imageUrl="https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=1600&q=80"
      />
      
      <section className="py-24 px-8 bg-brand-cream">
        <div className="max-w-[1240px] mx-auto">
          <span className="font-sans text-[11px] font-bold tracking-[3px] uppercase text-brand-gold mb-4 block">What We Do</span>
          <h2 className="font-serif text-[clamp(2rem,3.5vw,3rem)] leading-[1.08] tracking-[-1px] mb-4">From Ideation to Full-Scale Execution</h2>
          <p className="text-[16px] text-brand-gray max-w-[560px] leading-[1.8]">
            We don't just deliver sales — we partner with our food manufacturing clients to drive success at every stage of the journey.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0.5 mt-12 bg-brand-border border border-brand-border rounded overflow-hidden">
            {[
              { title: "Sales & Listings", desc: "From product ideation through to obtaining and managing listings, we get your products to market and ensure they perform well. We have deep relationships with key retail buyers across Canada.", icon: <Package size={22} className="text-brand-gold" /> },
              { title: "Operational Enhancement", desc: "Leveraging deep expertise, we drive efficiencies through strategic sourcing, capacity optimization, and operational enhancements — turning complexity into competitive advantage.", icon: <Layers size={22} className="text-brand-gold" /> },
              { title: "Financial Management", desc: "We help you execute your vision through enhanced financial management, forecasting, cash-flow management, and profit expansion strategies tailored to food manufacturing.", icon: <DollarSign size={22} className="text-brand-gold" /> },
              { title: "Market Expansion", desc: "We partner with leading food manufacturers to enable them to reach the next stage of their growth journey. Through extensive market expertise and experience exporting internationally, we get your products into the right hands.", icon: <Globe size={22} className="text-brand-gold" /> },
              { title: "Technical Expertise", desc: "We utilize a network of technical experts from around the globe to solve some of the toughest problems in manufacturing — food scientists, supply chain specialists, engineers, and procurement experts.", icon: <Cpu size={22} className="text-brand-gold" /> },
              { title: "Strategic Finance", desc: "With expertise in obtaining financing, debt/equity structuring, mergers and acquisitions, obtaining government grants, and resource planning, we can help you take your business to the next level.", icon: <Briefcase size={22} className="text-brand-gold" /> }
            ].map((card, i) => (
              <div key={i} className="bg-white p-10 relative overflow-hidden group hover:shadow-[0_10px_40px_rgba(0,0,0,0.08)] transition-all duration-300 after:absolute after:bottom-0 after:left-0 after:w-[3px] after:top-0 after:bg-brand-gold after:scale-y-0 after:origin-bottom hover:after:scale-y-100 after:transition-transform z-10">
                <div className="w-[50px] h-[50px] bg-brand-cream rounded-full flex items-center justify-center mb-6">
                  {card.icon}
                </div>
                <h3 className="font-serif text-[1.25rem] tracking-[-0.2px] mb-3">{card.title}</h3>
                <p className="text-[14.5px] text-brand-gray leading-[1.8]">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-8 bg-white">
        <div className="max-w-[1240px] mx-auto">
          <span className="font-sans text-[11px] font-bold tracking-[3px] uppercase text-brand-gold mb-4 block">Our Channels</span>
          <h2 className="font-serif text-[clamp(2rem,3.5vw,3rem)] leading-[1.08] tracking-[-1px] mb-4">Where We Drive Volume</h2>
          <p className="text-[16px] text-brand-gray max-w-[560px] leading-[1.8]">
            We have established relationships across every major food retail and distribution channel in Canada.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0.5 mt-12 bg-brand-border border border-brand-border rounded overflow-hidden">
            {[
              { t: 'Grocery Retail', p: 'Majors, regionals, and independents across Canada', i: <Package size={22} className="text-brand-gold" /> },
              { t: 'Foodservice', p: 'National and regional distributors and operators', i: <Users size={22} className="text-brand-gold" /> },
              { t: 'Specialty & Natural', p: 'Health food, specialty grocery, and premium retailers', i: <Sparkles size={22} className="text-brand-gold" /> },
              { t: 'Export', p: 'International market entry and distribution partnerships', i: <Globe size={22} className="text-brand-gold" /> },
            ].map((c, i) => (
              <div key={i} className="bg-white p-10 text-center">
                <div className="w-[52px] h-[52px] bg-brand-cream rounded-full flex items-center justify-center mx-auto mb-5">
                  {c.i}
                </div>
                <h4 className="font-serif text-[1.1rem] mb-2">{c.t}</h4>
                <p className="text-[14px] text-brand-gray leading-[1.6]">{c.p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-brand-black py-24 px-8 text-center">
        <div className="max-w-[1240px] mx-auto">
          <h2 className="font-serif text-[clamp(2rem,3.5vw,3rem)] text-white tracking-[-0.5px] mb-4">Drive Your Sales Growth</h2>
          <p className="text-[16px] text-white/75 max-w-[500px] mx-auto mb-10 leading-[1.7]">
            Partner with Parkway Food Sales to accelerate your market presence and build lasting channel relationships.
          </p>
          <div className="flex justify-center gap-4 flex-wrap">
            <Link to="/contact" className="inline-flex items-center gap-2 bg-brand-gold hover:bg-brand-goldDark text-white px-7 py-3.5 rounded font-bold text-[13px] tracking-[0.8px] uppercase transition-colors">
              <ArrowRight size={16} /> Contact Us
            </Link>
            <Link to="/assessment" className="inline-flex items-center gap-2 bg-transparent border-[1.5px] border-white/40 hover:border-white text-white px-7 py-3.5 rounded font-bold text-[13px] tracking-[0.8px] uppercase transition-colors">
              Start Assessment
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Consulting;