import React from "react";
import { Link } from "react-router-dom";
import { Target, Search, Compass } from "lucide-react";
import { PageHero } from "@/components/PageHero";

const Advisors = () => {
  return (
    <div className="animate-fade-in">
      <PageHero 
        label="Management Consultancy"
        title="Parkway Advisors"
        description="A boutique management consultancy with a foundation in operational execution and delivering exceptional results for food brands."
      />
      
      <section className="py-20 px-8 bg-brand-cream">
        <div className="max-w-[1200px] mx-auto">
          <p className="text-[12px] font-bold tracking-[3px] uppercase text-brand-gold mb-4">What We Offer</p>
          <h2 className="font-serif text-[clamp(2rem,3.5vw,3rem)] leading-[1.1] mb-4">Advisory Services</h2>
          <p className="text-[16px] text-brand-gray max-w-[580px] leading-[1.7]">
            Leverage deep industry expertise to navigate complex challenges and unlock sustainable growth.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            {[
              {
                title: "Strategic Planning",
                desc: "Develop clear roadmaps for sustainable growth and market expansion tailored to your unique business context and competitive landscape.",
                icon: <Target size={28} className="text-white" />
              },
              {
                title: "Operational Excellence",
                desc: "Optimize processes and systems for maximum efficiency and results — turning complexity into competitive advantage.",
                icon: <Search size={28} className="text-white" />
              },
              {
                title: "Expert Guidance",
                desc: "Leverage our deep industry expertise to navigate complex challenges, from commercialization to scaling and M&A readiness.",
                icon: <Compass size={28} className="text-white" />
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
        <h2 className="font-serif text-[clamp(2rem,3vw,2.8rem)] text-white mb-4">Get Expert Advisory</h2>
        <p className="text-[16px] text-white/85 max-w-[520px] mx-auto mb-10 leading-[1.7]">
          Let our advisors help you achieve exceptional results and build a business that endures.
        </p>
        <div className="flex justify-center gap-4 flex-wrap">
          <Link
            to="/contact"
            className="bg-white hover:bg-[#f0ede8] text-brand-dark px-7 py-3.5 rounded font-bold text-[14px] tracking-[0.5px] uppercase transition-colors inline-block"
          >
            Schedule Consultation
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Advisors;