import React from "react";
import { Link } from "react-router-dom";
import { TrendingUp, Users, Target, Shield, Zap, Award } from "lucide-react";
import { TestimonialCarousel } from "@/components/TestimonialCarousel";

const Home = () => {
  const clients = [
    "Artisan Bake Co.", "NutriCore Foods", "Golden Harvest", "Prairie Mills", 
    "Sunrise Bakery", "Peak Foods", "Nature's Best", "Crestwood", 
    "Alpine Snacks", "Urban Kitchen", "Fieldstone Foods", "Summit Brands"
  ];

  return (
    <div className="animate-fade-in">
      {/* HERO */}
      <section className="relative min-h-[88vh] flex items-center overflow-hidden py-20 px-0 md:py-0">
        <div 
          className="absolute inset-0 bg-center bg-cover bg-no-repeat"
          style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1509440159596-0249088772ff?w=1600&q=80")' }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#1a1a1a]/80 to-[#1a1a1a]/65" />
        <div className="relative z-10 max-w-[1200px] mx-auto px-8 w-full">
          <p className="text-[clamp(13px,1.5vw,16px)] text-white/80 max-w-[600px] leading-[1.7] mb-2 font-medium tracking-[0.5px] uppercase">
            Strategic Growth Partners
          </p>
          <h1 className="font-serif text-[clamp(2.5rem,5vw,4.5rem)] text-white leading-[1.05] tracking-[-1px] max-w-[780px] mb-6">
            TOGETHER, WE FUEL YOUR BRAND'S NEXT PHASE OF <span className="text-brand-gold">SUCCESS.</span>
          </h1>
          <p className="text-[clamp(13px,1.5vw,16px)] text-white/80 max-w-[600px] leading-[1.7] mb-10 font-medium tracking-[0.5px] uppercase">
            STRATEGIC GROWTH PARTNERS RESHAPING HOW FOOD BRANDS SCALE THROUGH INSIGHT, DATA, AND COLLABORATION.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              to="/contact"
              className="bg-brand-gold hover:bg-brand-goldDark text-white px-7 py-3.5 rounded font-bold text-[14px] tracking-[0.5px] uppercase transition-colors inline-block"
            >
              Start Your Assessment →
            </Link>
            <Link
              to="/about"
              className="bg-transparent hover:bg-white text-white hover:text-brand-dark border-2 border-white px-7 py-3.5 rounded font-bold text-[14px] tracking-[0.5px] uppercase transition-all inline-block"
            >
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* THREE DIVISIONS */}
      <section className="py-20 px-8 bg-brand-cream">
        <div className="max-w-[1200px] mx-auto">
          <p className="text-[12px] font-bold tracking-[3px] uppercase text-brand-gold mb-4">Our Divisions</p>
          <h2 className="font-serif text-[clamp(2rem,3.5vw,3rem)] leading-[1.1] mb-4">Three Divisions, One Vision</h2>
          <p className="text-[16px] text-brand-gray max-w-[580px] leading-[1.7]">
            A comprehensive approach to food industry growth and value creation.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            {[
              {
                title: "Parkway Capco",
                desc: "A private investment firm with a sector-focus on high-potential food manufacturers. We partner with owner-operated businesses to help them scale to the next level. Our investments are active, hands-on, and focused on value creation through growing the top line and making businesses more efficient.",
                link: "/capital",
                icon: <Award size={28} className="text-white" />
              },
              {
                title: "Parkway Food Sales",
                desc: "A next-generation sales brokerage that drives sales volumes at key retailers and foodservice distributors. We don't just deliver sales – we partner with our food manufacturing clients to drive success at every stage. From commercialization to full-scale execution, we collaborate closely with your team.",
                link: "/consulting",
                icon: <TrendingUp size={28} className="text-white" />
              },
              {
                title: "Parkway Advisors",
                desc: "A boutique management consultancy with a foundation in operational execution and delivering exceptional results. We bring decades of hands-on food industry experience to every engagement.",
                link: "/advisors",
                icon: <Target size={28} className="text-white" />
              }
            ].map((div, i) => (
              <Link key={i} to={div.link} className="bg-white rounded-[16px] p-10 shadow-[0_2px_20px_rgba(0,0,0,0.07)] hover:-translate-y-1.5 hover:shadow-[0_12px_40px_rgba(0,0,0,0.12)] transition-all duration-250 cursor-pointer group flex flex-col">
                <div className="w-[60px] h-[60px] bg-brand-gold rounded-full flex items-center justify-center mb-6">
                  {div.icon}
                </div>
                <h3 className="font-serif text-[1.4rem] mb-3">{div.title}</h3>
                <p className="text-[15px] text-brand-gray leading-[1.7] flex-grow">{div.desc}</p>
                <span className="inline-flex items-center gap-1.5 mt-5 text-brand-gold font-bold text-[14px] tracking-[0.5px] uppercase group-hover:gap-2.5 transition-all">
                  Learn More →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CLIENT LOGOS */}
      <section className="py-20 px-8 bg-white">
        <div className="max-w-[1200px] mx-auto">
          <p className="text-[12px] font-bold tracking-[3px] uppercase text-brand-gold mb-4 text-center">Our Network</p>
          <h2 className="font-serif text-[clamp(2rem,3.5vw,3rem)] leading-[1.1] mb-4 text-center uppercase tracking-[-1px]">Snapshot of Our Clients</h2>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 mt-12">
            {clients.map((client, i) => (
              <div key={i} className="bg-brand-cream rounded-xl h-20 flex items-center justify-center grayscale-[100%] opacity-60 hover:opacity-90 hover:grayscale-0 transition-all duration-200 cursor-default">
                <span className="font-serif text-[14px] font-bold text-brand-dark tracking-[1px] text-center px-2">{client}</span>
              </div>
            ))}
          </div>
          <p className="text-center mt-8 text-[15px] text-brand-gray italic">And many more!</p>
        </div>
      </section>

      {/* CAROUSEL */}
      <TestimonialCarousel />

      {/* CTA BANNER */}
      <section className="bg-brand-gold py-20 px-8 text-center">
        <h2 className="font-serif text-[clamp(2rem,3vw,2.8rem)] text-white mb-4">Ready to Accelerate Your Growth?</h2>
        <p className="text-[16px] text-white/85 max-w-[520px] mx-auto mb-10 leading-[1.7]">
          Take our comprehensive business assessment to discover opportunities for growth and optimization.
        </p>
        <div className="flex justify-center gap-4 flex-wrap">
          <Link
            to="/contact"
            className="bg-white hover:bg-[#f0ede8] text-brand-dark px-7 py-3.5 rounded font-bold text-[14px] tracking-[0.5px] uppercase transition-colors inline-block"
          >
            Start Assessment →
          </Link>
          <Link
            to="/contact"
            className="bg-transparent hover:bg-white text-white hover:text-brand-dark border-2 border-white px-7 py-3.5 rounded font-bold text-[14px] tracking-[0.5px] uppercase transition-colors inline-block"
          >
            Schedule a Call
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;