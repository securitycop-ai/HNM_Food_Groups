import React from "react";
import { Link } from "react-router-dom";
import { Target, Sparkles, ShieldCheck, TrendingUp, Handshake } from "lucide-react";
import { PageHero } from "@/components/PageHero";

const About = () => {
  return (
    <div className="animate-fade-in">
      <PageHero 
        label="About Us"
        title="WHO ARE WE?"
        description="Parkway Food Group is a full-service food advisory and sales agency based in Toronto, specializing in helping brands grow from idea to execution."
      />
      
      <section className="py-20 px-8 bg-white">
        <div className="max-w-[1200px] mx-auto">
          <div className="border-l-4 border-brand-gold pl-8 py-6 font-serif text-[1.2rem] md:text-[1.5rem] leading-[1.6] text-brand-dark bg-brand-cream rounded-r-lg mb-10">
            "AT PARKWAY, GROWTH ISN'T JUST ABOUT NUMBERS; IT'S ABOUT RELATIONSHIPS. WE BLEND ADVISORY EXPERTISE WITH OPERATIONAL KNOW-HOW TO HELP FOOD MANUFACTURERS BUILD STRONGER BRANDS, BETTER SYSTEMS, AND LASTING SUCCESS."
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mt-12 items-start">
            <div>
              <p className="text-[12px] font-bold tracking-[3px] uppercase text-brand-gold mb-4">Our Focus</p>
              <h2 className="font-serif text-[2rem] leading-[1.1] mb-6">What We Do Best</h2>
              <ul className="space-y-3 mt-6">
                {[
                  "Expertise across Bakery, Confectionery, and Ingredients",
                  "Strategic investments in three Toronto-based commercial bakeries",
                  "A trusted network of premier partners across North America",
                  "Hands-on leadership with decades of real industry experience",
                  "End-to-end support from ideation through commercialization"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-[15px] text-brand-gray leading-[1.7]">
                    <div className="w-2 h-2 rounded-full bg-brand-gold shrink-0 mt-2"></div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <p className="text-[12px] font-bold tracking-[3px] uppercase text-brand-gold mb-4">Leadership</p>
              <h2 className="font-serif text-[2rem] leading-[1.1] mb-6">Meet Our Founder</h2>
              <div className="bg-white rounded-[16px] p-10 shadow-[0_2px_20px_rgba(0,0,0,0.08)] flex flex-col sm:flex-row gap-8 items-start mt-6">
                <div className="w-[80px] h-[80px] rounded-full bg-brand-gold flex items-center justify-center font-serif text-[1.8rem] text-white shrink-0">
                  DR
                </div>
                <div>
                  <h3 className="font-serif text-[1.4rem] mb-1">Drew Rankin</h3>
                  <p className="text-[14px] text-brand-gold font-bold tracking-[0.5px] uppercase mb-4">Founder & Managing Partner</p>
                  <p className="text-[15px] text-brand-gray leading-[1.7] mb-4">
                    Drew founded Parkway Food Group to help manufacturers elevate their businesses and expand into new markets. He leads advisory efforts and oversees vendor and broker relationships. With extensive experience scaling fast-growing food companies, Drew understands how to commercialize products and build market share. Passionate about innovation, business growth, and community impact.
                  </p>
                  <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-brand-gold font-bold text-[14px] tracking-[0.5px] uppercase hover:gap-2.5 transition-all">
                    Connect with Drew →
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-8 bg-brand-cream">
        <div className="max-w-[1200px] mx-auto">
          <p className="text-[12px] font-bold tracking-[3px] uppercase text-brand-gold mb-4">How We Operate</p>
          <h2 className="font-serif text-[clamp(2rem,3.5vw,3rem)] leading-[1.1] mb-4">Our Team Approach</h2>
          <p className="text-[16px] text-brand-gray max-w-[580px] leading-[1.7]">
            Parkway operates with a lean, experienced team structure designed to deliver maximum value at every engagement.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-10">
            <div className="bg-white rounded-xl p-8 shadow-[0_2px_15px_rgba(0,0,0,0.06)]">
              <h4 className="text-[1.1rem] font-bold text-brand-gold mb-2.5">Principals</h4>
              <p className="text-[15px] text-brand-gray leading-[1.7]">
                Senior executives with deep industry experience who lead client engagements and provide strategic guidance. Each principal brings specialized expertise in operations, sales, finance, or M&A.
              </p>
            </div>
            <div className="bg-white rounded-xl p-8 shadow-[0_2px_15px_rgba(0,0,0,0.06)]">
              <h4 className="text-[1.1rem] font-bold text-brand-gold mb-2.5">Associates</h4>
              <p className="text-[15px] text-brand-gray leading-[1.7]">
                Talented professionals who support analytical work, market research, and execution. Associates develop into future industry leaders through hands-on experience with real business challenges.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-8 bg-white">
        <div className="max-w-[1200px] mx-auto">
          <p className="text-[12px] font-bold tracking-[3px] uppercase text-brand-gold mb-4 text-center">What Drives Us</p>
          <h2 className="font-serif text-[clamp(2rem,3.5vw,3rem)] leading-[1.1] mb-12 text-center">Our Values</h2>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
            {[
              { title: "Strategic", desc: "Thoughtful, data-driven approaches to complex challenges.", icon: <Target size={22} className="text-white" /> },
              { title: "Innovative", desc: "Fresh perspectives and creative solutions for growth.", icon: <Sparkles size={22} className="text-white" /> },
              { title: "Trusted", desc: "Building lasting relationships through integrity and results.", icon: <ShieldCheck size={22} className="text-white" /> },
              { title: "Progressive", desc: "Forward-thinking strategies for a changing industry.", icon: <TrendingUp size={22} className="text-white" /> },
              { title: "Authentic", desc: "Genuine partnership rooted in shared success.", icon: <Handshake size={22} className="text-white" /> }
            ].map((v, i) => (
              <div key={i} className="text-center p-6 rounded-xl bg-white shadow-[0_2px_15px_rgba(0,0,0,0.06)]">
                <div className="w-[50px] h-[50px] bg-brand-gold rounded-full flex items-center justify-center mx-auto mb-4">
                  {v.icon}
                </div>
                <h4 className="text-[1.1rem] font-bold mb-2">{v.title}</h4>
                <p className="text-[14px] text-brand-gray leading-[1.6]">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-brand-gold py-20 px-8 text-center">
        <h2 className="font-serif text-[clamp(2rem,3vw,2.8rem)] text-white mb-4">Ready to Work Together?</h2>
        <p className="text-[16px] text-white/85 max-w-[520px] mx-auto mb-10 leading-[1.7]">
          Learn how Parkway can help accelerate your business growth and build lasting market success.
        </p>
        <div className="flex justify-center gap-4 flex-wrap">
          <Link to="/contact" className="bg-white hover:bg-[#f0ede8] text-brand-dark px-7 py-3.5 rounded font-bold text-[14px] tracking-[0.5px] uppercase transition-colors inline-block">
            Start Assessment →
          </Link>
          <Link to="/contact" className="bg-transparent hover:bg-white text-white hover:text-brand-dark border-2 border-white px-7 py-3.5 rounded font-bold text-[14px] tracking-[0.5px] uppercase transition-colors inline-block">
            Contact Us
          </Link>
        </div>
      </section>
    </div>
  );
};

export default About;