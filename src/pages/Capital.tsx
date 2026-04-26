import React from "react";
import { Link } from "react-router-dom";
import { Users, TrendingUp, Shield } from "lucide-react";
import { PageHero } from "@/components/PageHero";

const Capital = () => {
  return (
    <div className="animate-fade-in">
      <PageHero 
        label="Private Investment"
        title="Parkway Capco"
        description="A private investment firm with a sector-focus on high-potential food manufacturers. We partner with owner-operated businesses to help them scale to the next level."
      />
      
      <section className="py-20 px-8 bg-brand-cream">
        <div className="max-w-[1200px] mx-auto">
          <p className="text-[12px] font-bold tracking-[3px] uppercase text-brand-gold mb-4">How We Work</p>
          <h2 className="font-serif text-[clamp(2rem,3.5vw,3rem)] leading-[1.1] mb-4">Our Investment Approach</h2>
          <p className="text-[16px] text-brand-gray max-w-[580px] leading-[1.7]">
            We take a partnership approach to investment — hands-on, growth-focused, and committed to long-term success.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            {[
              {
                title: "Active Partnership",
                desc: "Our investments are active, hands-on, and focused on value creation through growing the top line and making businesses more efficient and competitive.",
                icon: <Users size={28} className="text-white" />
              },
              {
                title: "Growth Focus",
                desc: "We help businesses scale efficiently while maintaining operational excellence and sustainable growth trajectories for the long term.",
                icon: <TrendingUp size={28} className="text-white" />
              },
              {
                title: "Owner-Operated",
                desc: "We specifically partner with owner-operated businesses who share our vision for long-term success and building something truly exceptional.",
                icon: <Shield size={28} className="text-white" />
              }
            ].map((card, i) => (
              <div key={i} className="bg-white rounded-[16px] p-10 shadow-[0_2px_20px_rgba(0,0,0,0.07)] hover:-translate-y-1.5 hover:shadow-[0_12px_40px_rgba(0,0,0,0.12)] transition-all duration-250 cursor-pointer">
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
        <h2 className="font-serif text-[clamp(2rem,3vw,2.8rem)] text-white mb-4">Ready to Scale Your Business?</h2>
        <p className="text-[16px] text-white/85 max-w-[520px] mx-auto mb-10 leading-[1.7]">
          Let's discuss how Parkway Capco can help you reach the next level of growth and impact.
        </p>
        <div className="flex justify-center gap-4 flex-wrap">
          <Link
            to="/contact"
            className="bg-white hover:bg-[#f0ede8] text-brand-dark px-7 py-3.5 rounded font-bold text-[14px] tracking-[0.5px] uppercase transition-colors inline-block"
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Capital;