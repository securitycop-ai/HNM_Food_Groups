import React from "react";
import { Link } from "react-router-dom";
import { TrendingUp, LineChart, Award, ArrowRight } from "lucide-react";
import { TestimonialCarousel } from "@/components/TestimonialCarousel";

const Home = () => {
  return (
    <div className="animate-fade-in">
      {/* HERO */}
      <section className="relative min-h-[92vh] flex items-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center animate-hero-zoom"
          style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1509440159596-0249088772ff?w=1800&q=85")' }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#111]/90 via-[#111]/65 to-[#111]/40" />
        <div className="relative z-10 max-w-[1240px] mx-auto px-8 w-full">
          <div className="inline-flex items-center gap-2 bg-brand-gold/15 border border-brand-gold/30 px-4 py-2 rounded-full mb-8">
            <span className="text-[12px] font-semibold tracking-[2px] uppercase text-brand-goldLight">
              Toronto-Based Food Industry Advisory
            </span>
          </div>
          <h1 className="font-serif text-[clamp(2.8rem,6vw,5.5rem)] text-white font-black leading-[1.0] tracking-[-2px] max-w-[820px] mb-7">
            TOGETHER, WE FUEL YOUR BRAND'S NEXT PHASE OF <em className="text-brand-gold not-italic">SUCCESS.</em>
          </h1>
          <p className="text-[15px] text-white/70 max-w-[520px] leading-[1.8] mb-12 font-normal tracking-[0.3px] uppercase">
            Strategic growth partners reshaping how food brands scale through insight, data, and collaboration.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              to="/assessment"
              className="inline-flex items-center gap-2 bg-brand-gold hover:bg-brand-goldDark text-white px-7 py-3.5 rounded font-bold text-[13px] tracking-[0.8px] uppercase transition-colors"
            >
              <ArrowRight size={16} /> Start Your Assessment
            </Link>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 bg-transparent border-[1.5px] border-white/60 hover:bg-white hover:text-brand-black text-white px-7 py-3.5 rounded font-bold text-[13px] tracking-[0.8px] uppercase transition-colors"
            >
              Learn More
            </Link>
          </div>
          
          <div className="flex gap-12 mt-20 pt-12 border-t border-white/10 hidden md:flex">
            <div>
              <div className="font-serif text-[2.5rem] text-white font-bold leading-none">4×</div>
              <div className="text-[12px] text-white/50 uppercase tracking-[1.5px] mt-1">Business Growth Achieved</div>
            </div>
            <div>
              <div className="font-serif text-[2.5rem] text-white font-bold leading-none">3</div>
              <div className="text-[12px] text-white/50 uppercase tracking-[1.5px] mt-1">Portfolio Bakeries</div>
            </div>
            <div>
              <div className="font-serif text-[2.5rem] text-white font-bold leading-none">20+</div>
              <div className="text-[12px] text-white/50 uppercase tracking-[1.5px] mt-1">Years Industry Experience</div>
            </div>
          </div>
        </div>
      </section>

      {/* THREE DIVISIONS */}
      <section className="py-24 px-8 bg-brand-cream">
        <div className="max-w-[1240px] mx-auto">
          <span className="font-sans text-[11px] font-bold tracking-[3px] uppercase text-brand-gold mb-4 block">Our Divisions</span>
          <h2 className="font-serif text-[clamp(2rem,3.5vw,3rem)] leading-[1.08] tracking-[-1px] mb-4">Three Divisions, One Vision</h2>
          <p className="text-[16px] text-brand-gray max-w-[560px] leading-[1.8]">
            A comprehensive approach to food industry growth and value creation across investment, sales, and advisory.
          </p>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-0.5 mt-16 bg-brand-border border border-brand-border rounded overflow-hidden">
            {[
              {
                title: "Parkway Capco",
                desc: "A private investment firm with a sector-focus on high-potential food manufacturers. We partner with owner-operated businesses to help them scale to the next level. Our investments are active, hands-on, and focused on value creation through growing the top line and making businesses more efficient.",
                link: "/capital",
                icon: <TrendingUp size={24} className="text-white" />,
                num: "01"
              },
              {
                title: "Parkway Food Sales",
                desc: "A next-generation sales brokerage that drives sales volumes at key retailers and foodservice distributors. From product ideation through to obtaining and managing listings, we get your products to market and ensure they perform well.",
                link: "/consulting",
                icon: <LineChart size={24} className="text-white" />,
                num: "02"
              },
              {
                title: "Parkway Advisors",
                desc: "A boutique management consultancy with a foundation in operational execution and delivering exceptional results. With expertise in financing, M&A, government grants, and resource planning, we help take your business to the next level.",
                link: "/advisors",
                icon: <Award size={24} className="text-white" />,
                num: "03"
              }
            ].map((div, i) => (
              <div key={i} onClick={() => window.location.href = div.link} className="bg-white p-12 relative overflow-hidden group cursor-pointer hover:-translate-y-1 hover:shadow-[0_20px_60px_rgba(0,0,0,0.1)] transition-all duration-300 after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[3px] after:bg-brand-gold after:scale-x-0 after:origin-left group-hover:after:scale-x-100 after:transition-transform after:duration-300 z-10">
                <div className="font-serif text-[3.5rem] text-brand-gold/20 font-black leading-none mb-6">{div.num}</div>
                <div className="w-[52px] h-[52px] bg-brand-gold rounded-full flex items-center justify-center mb-6">
                  {div.icon}
                </div>
                <h3 className="font-serif text-[1.5rem] tracking-[-0.3px] mb-4">{div.title}</h3>
                <p className="text-[15px] text-brand-gray leading-[1.8]">{div.desc}</p>
                <span className="inline-flex items-center gap-2 mt-6 text-brand-gold font-bold text-[12px] tracking-[1px] uppercase group-hover:gap-3.5 transition-all">
                  Learn More <ArrowRight size={16} />
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT STRIP */}
      <div className="grid grid-cols-1 md:grid-cols-2">
        <div className="relative min-h-[350px] md:min-h-[520px]">
          <img src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80" alt="Bakery operations" className="absolute inset-0 w-full h-full object-cover" />
        </div>
        <div className="bg-brand-black p-10 md:p-20 flex flex-col justify-center">
          <span className="font-sans text-[11px] font-bold tracking-[3px] uppercase text-brand-gold mb-4 block">Who We Are</span>
          <h2 className="font-serif text-[2.5rem] text-white tracking-[-0.5px] mb-6">Built on Decades of Real Industry Experience</h2>
          <p className="text-[15px] text-white/65 leading-[1.9] mb-4">
            Parkway Food Group is a full-service food advisory and sales agency based in Toronto, specializing in helping brands grow from idea to execution.
          </p>
          <p className="text-[15px] text-white/65 leading-[1.9] mb-4">
            We don't just consult — we've run the businesses, led the sales teams, and negotiated the contracts. Our experience is your competitive advantage.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 mt-12 pt-12 border-t border-white/10">
            <div>
              <div className="font-serif text-[2.2rem] text-brand-gold font-bold">4×</div>
              <div className="text-[12px] text-white/45 uppercase tracking-[1.5px] mt-1 leading-[1.4]">Revenue Growth Delivered</div>
            </div>
            <div>
              <div className="font-serif text-[2.2rem] text-brand-gold font-bold">3</div>
              <div className="text-[12px] text-white/45 uppercase tracking-[1.5px] mt-1 leading-[1.4]">Active Bakery Investments</div>
            </div>
            <div>
              <div className="font-serif text-[2.2rem] text-brand-gold font-bold">Top</div>
              <div className="text-[12px] text-white/45 uppercase tracking-[1.5px] mt-1 leading-[1.4]">Canada's Growing Companies</div>
            </div>
          </div>
          <div className="mt-10">
            <Link to="/about" className="inline-flex items-center gap-2 bg-brand-gold hover:bg-brand-goldDark text-white px-7 py-3.5 rounded font-bold text-[13px] tracking-[0.8px] uppercase transition-colors">
              <ArrowRight size={16} /> About Parkway
            </Link>
          </div>
        </div>
      </div>

      {/* CLIENTS */}
      <section className="py-24 px-8 bg-white">
        <div className="max-w-[1240px] mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4">
            <div>
              <span className="font-sans text-[11px] font-bold tracking-[3px] uppercase text-brand-gold mb-4 block">Our Network</span>
              <h2 className="font-serif text-[clamp(2rem,3.5vw,3rem)] leading-[1.08] tracking-[-1px]">Snapshot of Our Clients</h2>
            </div>
            <p className="text-[14px] text-brand-gray max-w-[280px] leading-[1.7] md:text-right">
              From emerging startups to established manufacturers across Canada and beyond.
            </p>
          </div>
          
          <div className="flex flex-wrap gap-4 items-center">
            {['Artisan Bake Co.', 'NutriCore Foods', 'Golden Harvest', 'Prairie Mills', 'Sunrise Bakery', 'Peak Foods', "Nature's Best", 'Crestwood Brands', 'Alpine Snacks', 'Urban Kitchen Co.', 'Fieldstone Foods', 'Summit Brands', 'True North Baking', 'Harvest Table', 'Golden Fields'].map((n, i) => (
              <div key={i} className="bg-white border border-brand-border rounded-full px-6 py-3 text-[13px] font-semibold text-brand-gray tracking-[0.3px] hover:border-brand-gold hover:text-brand-gold transition-all cursor-default">
                {n}
              </div>
            ))}
          </div>
          <p className="mt-8 text-[14px] text-brand-grayLight italic">And many more across retail, foodservice, and specialty channels.</p>
        </div>
      </section>

      {/* CAROUSEL */}
      <TestimonialCarousel />

      {/* CTA BANNER */}
      <section className="bg-brand-black py-24 px-8 text-center">
        <div className="max-w-[1240px] mx-auto">
          <span className="font-sans text-[11px] font-bold tracking-[3px] uppercase text-brand-gold mb-4 block">Take the Next Step</span>
          <h2 className="font-serif text-[clamp(2rem,3.5vw,3rem)] text-white tracking-[-0.5px] mb-4">Ready to Accelerate Your Growth?</h2>
          <p className="text-[16px] text-white/75 max-w-[500px] mx-auto mb-10 leading-[1.7]">
            Take our comprehensive business assessment to discover opportunities for growth and optimization in your food business.
          </p>
          <div className="flex justify-center gap-4 flex-wrap">
            <Link
              to="/assessment"
              className="inline-flex items-center gap-2 bg-brand-gold hover:bg-brand-goldDark text-white px-7 py-3.5 rounded font-bold text-[13px] tracking-[0.8px] uppercase transition-colors"
            >
              <ArrowRight size={16} /> Start Assessment
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-transparent border-[1.5px] border-white/40 hover:border-white text-white px-7 py-3.5 rounded font-bold text-[13px] tracking-[0.8px] uppercase transition-colors"
            >
              Schedule a Call
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;