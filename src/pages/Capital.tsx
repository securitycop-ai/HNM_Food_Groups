import React from "react";
import { Link } from "react-router-dom";
import { Users, TrendingUp, Wrench, Award, Check, ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";

const Capital = () => {
  return (
    <div className="animate-fade-in">
      <PageHero 
        label="Private Investment"
        title="Parkway Capco"
        description="A private investment firm with a sector-focus on high-potential food manufacturers. We partner with owner-operated businesses to help them scale to the next level."
        imageUrl="https://images.unsplash.com/photo-1444653614773-995cb1ef9efa?w=1600&q=80"
      />
      
      <section className="py-24 px-8 bg-brand-cream">
        <div className="max-w-[1240px] mx-auto">
          <span className="font-sans text-[11px] font-bold tracking-[3px] uppercase text-brand-gold mb-4 block">Our Approach</span>
          <h2 className="font-serif text-[clamp(2rem,3.5vw,3rem)] leading-[1.08] tracking-[-1px] mb-4">Active. Hands-On. Growth-Focused.</h2>
          <p className="text-[16px] text-brand-gray max-w-[560px] leading-[1.8]">
            We are actively looking for opportunities to invest in select industries and markets. Our investments are focused on value creation through growing the top line and making businesses more efficient.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0.5 mt-12 bg-brand-border border border-brand-border rounded overflow-hidden">
            {[
              {
                title: "Active Partnership",
                desc: "Our investments are active and hands-on. We're not passive investors — we roll up our sleeves and work alongside management to drive real results across sales, operations, and strategy.",
                icon: <Users size={22} className="text-brand-gold" />
              },
              {
                title: "Top-Line Growth",
                desc: "We are focused on value creation through growing the top line. From expanding distribution channels to launching new products, we help businesses capture more market share.",
                icon: <TrendingUp size={22} className="text-brand-gold" />
              },
              {
                title: "Operational Efficiency",
                desc: "Beyond revenue growth, we make businesses more efficient — improving margins, reducing waste, and building scalable systems that sustain long-term profitability.",
                icon: <Wrench size={22} className="text-brand-gold" />
              },
              {
                title: "Owner-Operated Focus",
                desc: "We specifically partner with owner-operated businesses who share our vision for long-term success. We understand the entrepreneurial mindset because we've lived it.",
                icon: <Award size={22} className="text-brand-gold" />
              }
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
          <span className="font-sans text-[11px] font-bold tracking-[3px] uppercase text-brand-gold mb-4 block">Our Investments</span>
          <h2 className="font-serif text-[clamp(2rem,3.5vw,3rem)] leading-[1.08] tracking-[-1px] mb-4">Portfolio Companies</h2>
          <p className="text-[16px] text-brand-gray max-w-[560px] leading-[1.8]">
            Our current portfolio includes three Toronto-based commercial bakeries, each at different stages of their growth journey.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-0.5 mt-12 bg-brand-border border border-brand-border rounded overflow-hidden">
            {[
              { tag: "Artisanal Donuts", title: "Premium Donut Manufacturer", desc: "Premium manufacturer of artisanal, hand-crafted donuts sold in bulk. A standout brand in the growing premium baked goods segment with strong retail and foodservice distribution." },
              { tag: "Specialty Breads", title: "Niche Bread & Rolls", desc: "Emerging manufacturer of niche and specialty breads and rolls. Focused on authentic recipes and premium ingredients, positioned for growth in the specialty grocery channel." },
              { tag: "Retail Donuts", title: "Mini Donut Manufacturer", desc: "Leading manufacturer of retail-ready mini and medium-sized donuts. Proven retail listings and strong consumer following with significant capacity for geographic expansion." }
            ].map((port, i) => (
              <div key={i} className="bg-white p-12 hover:shadow-[0_10px_40px_rgba(0,0,0,0.08)] transition-all duration-300">
                <span className="inline-block bg-brand-cream text-brand-gold text-[11px] font-bold tracking-[1.5px] uppercase px-3 py-1.5 rounded-full mb-6">
                  {port.tag}
                </span>
                <h3 className="font-serif text-[1.35rem] mb-3">{port.title}</h3>
                <p className="text-[14.5px] text-brand-gray leading-[1.8]">{port.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-8 bg-brand-cream">
        <div className="max-w-[1240px] mx-auto">
          <span className="font-sans text-[11px] font-bold tracking-[3px] uppercase text-brand-gold mb-4 block">Investment Criteria</span>
          <h2 className="font-serif text-[clamp(2rem,3.5vw,3rem)] leading-[1.08] tracking-[-1px] mb-4">What We Look For</h2>
          <p className="text-[16px] text-brand-gray max-w-[560px] leading-[1.8]">
            Parkway Capco focuses on businesses that meet our core investment criteria in the food manufacturing space.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
            {[
              { t: 'Food Manufacturing Focus', p: 'We invest exclusively in food and beverage manufacturing businesses, giving us unmatched sector expertise.' },
              { t: 'Owner-Operated', p: 'Founders and operators who are passionate, experienced, and committed to building something lasting.' },
              { t: 'Growth Potential', p: 'Businesses with clear paths to scale — whether through new channels, new products, or operational improvements.' },
              { t: 'Strong Core Product', p: 'A differentiated, quality product with proven consumer demand and retailer or distributor traction.' },
              { t: 'Toronto & Ontario', p: 'Primary focus on Ontario-based businesses, with select opportunities across Canada.' },
              { t: 'Ready to Scale', p: 'Companies at an inflection point — the business is working, and the right partner accelerates growth.' }
            ].map((item, i) => (
              <div key={i} className="flex gap-4 p-6 border border-brand-border rounded-lg bg-white/50">
                <div className="w-8 h-8 rounded-full bg-brand-gold/15 flex items-center justify-center shrink-0 mt-0.5">
                  <Check size={16} className="text-brand-gold" />
                </div>
                <div>
                  <h4 className="font-serif text-[1rem] mb-1.5">{item.t}</h4>
                  <p className="text-[14px] text-brand-gray leading-[1.7]">{item.p}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-brand-black py-24 px-8 text-center">
        <div className="max-w-[1240px] mx-auto">
          <h2 className="font-serif text-[clamp(2rem,3.5vw,3rem)] text-white tracking-[-0.5px] mb-4">Ready to Scale Your Business?</h2>
          <p className="text-[16px] text-white/75 max-w-[500px] mx-auto mb-10 leading-[1.7]">
            Let's discuss how Parkway Capco can help you reach the next level of growth and value creation.
          </p>
          <div className="flex justify-center gap-4 flex-wrap">
            <Link to="/contact" className="inline-flex items-center gap-2 bg-brand-gold hover:bg-brand-goldDark text-white px-7 py-3.5 rounded font-bold text-[13px] tracking-[0.8px] uppercase transition-colors">
              <ArrowRight size={16} /> Get in Touch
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

export default Capital;