import React from "react";
import { Link } from "react-router-dom";
import { Target, TrendingUp, DollarSign, Wrench, Briefcase, Shield, Check, ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";

const Advisors = () => {
  return (
    <div className="animate-fade-in">
      <PageHero 
        label="Management Consultancy"
        title="Parkway Advisors"
        description="A boutique management consultancy with a foundation in operational execution and delivering exceptional results for food manufacturers."
        imageUrl="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=1600&q=80"
      />
      
      <section className="py-24 px-8 bg-brand-cream">
        <div className="max-w-[1240px] mx-auto">
          <span className="font-sans text-[11px] font-bold tracking-[3px] uppercase text-brand-gold mb-4 block">Our Services</span>
          <h2 className="font-serif text-[clamp(2rem,3.5vw,3rem)] leading-[1.08] tracking-[-1px] mb-4">Advisory Built on Execution</h2>
          <p className="text-[16px] text-brand-gray max-w-[560px] leading-[1.8]">
            Evolving from a small business requires more than just a great product and a great team. Working with an experienced team of experts helps you to work on the business, not just in it.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0.5 mt-12 bg-brand-border border border-brand-border rounded overflow-hidden">
            {[
              { title: "Strategic Planning", desc: "Develop clear roadmaps for sustainable growth and market expansion. We translate your vision into actionable plans with measurable milestones and accountability structures.", icon: <Target size={22} className="text-brand-gold" /> },
              { title: "Growth Strategy", desc: "From market analysis to competitive positioning, we build growth strategies grounded in real industry data and our deep network of food industry relationships across North America.", icon: <TrendingUp size={22} className="text-brand-gold" /> },
              { title: "Finance & Capital", desc: "Expertise in obtaining financing, debt/equity structuring, mergers and acquisitions, and obtaining government grants. We've helped companies access millions in capital to fund growth.", icon: <DollarSign size={22} className="text-brand-gold" /> },
              { title: "Operational Excellence", desc: "Optimize processes and systems for maximum efficiency. From production flow to supply chain management, we identify and eliminate the bottlenecks holding your business back.", icon: <Wrench size={22} className="text-brand-gold" /> },
              { title: "M&A Advisory", desc: "Whether buying or selling, our M&A expertise spans deal sourcing, due diligence, valuation, negotiation, and integration — with a track record in the food and beverage sector.", icon: <Briefcase size={22} className="text-brand-gold" /> },
              { title: "Food Safety & Compliance", desc: "Navigate the complex landscape of food safety certifications, regulatory compliance, and quality management systems. We've supported manufacturers through SQF, BRCGS, and more.", icon: <Shield size={22} className="text-brand-gold" /> }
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
        <div className="max-w-[1240px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div>
            <span className="font-sans text-[11px] font-bold tracking-[3px] uppercase text-brand-gold mb-4 block">Our Difference</span>
            <h2 className="font-serif text-[2.2rem] tracking-[-0.5px]">Advisors Who Have Done It</h2>
            <div className="bg-brand-cream border-l-4 border-brand-gold p-8 font-serif text-[1.2rem] leading-[1.65] text-brand-black italic my-8 rounded-r-lg">
              "No problem is too complex for our team and network of industry professionals. Parkway's difference lies not just in the advice we provide, but the depth of our experience."
            </div>
            <p className="text-[15px] text-brand-gray leading-[1.8] mb-4">
              We've built and scaled food companies ourselves. We understand the pressures of managing cash flow while trying to grow, the complexity of retail buyer relationships, and the operational challenges of scaling production.
            </p>
            <p className="text-[15px] text-brand-gray leading-[1.8]">
              That lived experience is what separates Parkway from traditional consulting firms.
            </p>
          </div>
          <div className="flex flex-col gap-6">
            {[
              "Scaled a commercial bakery 4x in three years",
              "Named to Canada's Top Growing Companies list twice",
              "Sourced and negotiated multi-million dollar contracts",
              "Experience with international export across multiple markets",
              "Deep network of food industry professionals across North America",
              "Former Commercial Banker with deep financing expertise"
            ].map((t, i) => (
              <div key={i} className="flex gap-3.5 items-start">
                <div className="w-7 h-7 rounded-full bg-brand-gold/15 flex items-center justify-center shrink-0 mt-0.5">
                  <Check size={14} className="text-brand-gold" />
                </div>
                <p className="text-[15px] text-brand-gray leading-[1.7]">{t}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-brand-black py-24 px-8 text-center">
        <div className="max-w-[1240px] mx-auto">
          <h2 className="font-serif text-[clamp(2rem,3.5vw,3rem)] text-white tracking-[-0.5px] mb-4">Get Expert Advisory</h2>
          <p className="text-[16px] text-white/75 max-w-[500px] mx-auto mb-10 leading-[1.7]">
            Let our advisors help you achieve exceptional results and navigate complex challenges with confidence.
          </p>
          <div className="flex justify-center gap-4 flex-wrap">
            <Link to="/contact" className="inline-flex items-center gap-2 bg-brand-gold hover:bg-brand-goldDark text-white px-7 py-3.5 rounded font-bold text-[13px] tracking-[0.8px] uppercase transition-colors">
              <ArrowRight size={16} /> Schedule Consultation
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

export default Advisors;