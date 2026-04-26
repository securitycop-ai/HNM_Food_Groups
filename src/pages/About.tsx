import React from "react";
import { Link } from "react-router-dom";
import { Target, Sparkles, Shield, TrendingUp, Heart, ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";

const About = () => {
  return (
    <div className="animate-fade-in">
      <PageHero 
        label="About Us"
        title="Who Are We?"
        description="Parkway Food Group is a full-service food advisory and sales agency based in Toronto, specializing in helping brands grow from idea to execution."
        imageUrl="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=1600&q=80"
      />
      
      <section className="py-24 px-8 bg-white">
        <div className="max-w-[1240px] mx-auto">
          <div className="bg-brand-cream border-l-4 border-brand-gold p-8 md:p-10 font-serif text-[1.2rem] leading-[1.65] text-brand-black italic my-12 rounded-r-lg">
            "At Parkway, growth isn't just about numbers; it's about relationships. We blend advisory expertise with operational know-how to help food manufacturers build stronger brands, better systems, and lasting success."
          </div>

          <div className="grid grid-cols-1 md:grid-cols-[1fr_1.5fr] gap-24 items-start mt-16">
            <div className="relative">
              <div className="bg-brand-cream h-[540px] flex items-center justify-center font-serif text-[6rem] text-brand-gold opacity-30 overflow-hidden relative">
                <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80" alt="Drew Rankin" className="w-full h-full object-cover absolute inset-0 opacity-100" />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-brand-gold text-white p-6 text-center shadow-xl">
                <strong className="block font-serif text-[2rem] leading-none mb-1">4×</strong>
                <span className="text-[11px] tracking-[1.5px] uppercase opacity-85 block">Growth Delivered</span>
              </div>
            </div>
            
            <div>
              <h2 className="font-serif text-[2.5rem] tracking-[-0.5px] mb-2">Drew Rankin</h2>
              <p className="text-[13px] font-semibold tracking-[2px] uppercase text-brand-gold mb-8">Founder & Managing Partner</p>
              
              <div className="space-y-4 text-[15px] text-brand-gray leading-[1.9] mb-8">
                <p>Drew is an industry operator that is obsessed with enabling business owners to achieve their dreams. He has experience starting, acquiring, and leading businesses in the food industry.</p>
                <p>Most recently he was the President of a Toronto-based commercial bakery and scaled the business 4× in three years. Twice his company was named one of Canada's Top Growing Companies by the Report on Business, and he has been named an emerging leader by The Peak in 2022.</p>
                <p>Drew founded Parkway Food Group to help manufacturers elevate their businesses and expand into new markets. He leads advisory efforts and oversees vendor and broker relationships, enabling the sales team to focus on growth.</p>
              </div>

              <div className="flex flex-col gap-3 mt-8">
                {[
                  "Experience starting, acquiring, and leading businesses in the food industry",
                  "Scaled a Toronto commercial bakery 4× in three years",
                  "Named one of Canada's Top Growing Companies (Report on Business, twice)",
                  "Recognized as an emerging leader by The Peak, 2022",
                  "Experience exporting products internationally",
                  "Deep expertise in M&A, government financing, and Food Safety certifications",
                  "Commercialization of new products from concept to shelf",
                  "Former Commercial Banker focused on Canadian Food & Beverage companies",
                  "MBA from Ivey Business School at Western University"
                ].map((ach, i) => (
                  <div key={i} className="flex gap-3 items-start text-[14.5px] text-brand-gray leading-[1.6]">
                    <div className="w-1.5 h-1.5 rounded-full bg-brand-gold shrink-0 mt-2"></div>
                    {ach}
                  </div>
                ))}
              </div>

              <div className="flex gap-4 mt-8">
                <a href="https://www.linkedin.com/in/andrewhrankin/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 bg-brand-gold hover:bg-brand-goldDark text-white px-5 py-2.5 rounded font-bold text-[12px] tracking-[0.8px] uppercase transition-colors">
                  <ArrowRight size={16} /> Connect on LinkedIn
                </a>
                <Link to="/contact" className="inline-flex items-center gap-2 bg-transparent border-[1.5px] border-brand-gold hover:bg-brand-gold text-brand-gold hover:text-white px-5 py-2.5 rounded font-bold text-[12px] tracking-[0.8px] uppercase transition-colors">
                  Schedule a Call
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-8 bg-brand-cream">
        <div className="max-w-[1240px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
          <div>
            <span className="font-sans text-[11px] font-bold tracking-[3px] uppercase text-brand-gold mb-4 block">Our Focus</span>
            <h2 className="font-serif text-[2.2rem] tracking-[-0.5px] mb-4">What We Do Best</h2>
            <p className="text-[15px] text-brand-gray leading-[1.8] mb-8">
              Parkway brings together investment, sales, and advisory under one roof — giving our clients access to everything they need to grow.
            </p>
            <div className="flex flex-col gap-3">
              {[
                "Expertise across Bakery, Confectionery, and Ingredients",
                "Strategic investments in three Toronto-based commercial bakeries",
                "A trusted network of premier partners across North America",
                "Hands-on leadership with real operating experience",
                "End-to-end support from ideation through commercialization",
                "Deep Canadian retail and foodservice channel relationships"
              ].map((t, i) => (
                <div key={i} className="flex gap-3 items-start">
                  <div className="w-1.5 h-1.5 rounded-full bg-brand-gold shrink-0 mt-2"></div>
                  <p className="text-[15px] text-brand-gray leading-[1.7]">{t}</p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <span className="font-sans text-[11px] font-bold tracking-[3px] uppercase text-brand-gold mb-4 block">Our Team Structure</span>
            <h2 className="font-serif text-[2.2rem] tracking-[-0.5px] mb-4">How We Operate</h2>
            <p className="text-[15px] text-brand-gray leading-[1.8] mb-8">
              Parkway operates with a lean, experienced team structure designed to deliver maximum value at every engagement.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-0.5 bg-brand-border border border-brand-border rounded overflow-hidden">
              <div className="bg-white p-10">
                <h3 className="font-serif text-[1.4rem] text-brand-gold mb-4">Principals</h3>
                <p className="text-[15px] text-brand-gray leading-[1.8]">
                  Senior executives with deep industry experience who lead client engagements and provide strategic guidance. Each principal brings specialized expertise in operations, sales, finance, or M&A.
                </p>
              </div>
              <div className="bg-white p-10">
                <h3 className="font-serif text-[1.4rem] text-brand-gold mb-4">Associates</h3>
                <p className="text-[15px] text-brand-gray leading-[1.8]">
                  Talented professionals who support analytical work, market research, and execution. Associates develop into future industry leaders through hands-on experience with real business challenges.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-8 bg-white">
        <div className="max-w-[1240px] mx-auto">
          <span className="font-sans text-[11px] font-bold tracking-[3px] uppercase text-brand-gold mb-4 block text-center">What Drives Us</span>
          <h2 className="font-serif text-[clamp(2rem,3.5vw,3rem)] leading-[1.08] tracking-[-1px] text-center mb-12">Our Values</h2>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-0.5 bg-brand-border border border-brand-border rounded overflow-hidden">
            {[
              { title: "Strategic", desc: "Thoughtful, data-driven approaches to complex challenges.", icon: <Target size={20} className="text-white" /> },
              { title: "Innovative", desc: "Fresh perspectives and creative solutions for growth.", icon: <Sparkles size={20} className="text-white" /> },
              { title: "Trusted", desc: "Building lasting relationships through integrity and results.", icon: <Shield size={20} className="text-white" /> },
              { title: "Progressive", desc: "Forward-thinking strategies for a changing industry.", icon: <TrendingUp size={20} className="text-white" /> },
              { title: "Authentic", desc: "Genuine partnership rooted in shared success.", icon: <Heart size={20} className="text-white" /> }
            ].map((v, i) => (
              <div key={i} className="text-center p-8 bg-white hover:bg-brand-cream transition-colors duration-200">
                <div className="w-12 h-12 bg-brand-gold rounded-full flex items-center justify-center mx-auto mb-5">
                  {v.icon}
                </div>
                <h4 className="font-serif text-[1rem] mb-2">{v.title}</h4>
                <p className="text-[13px] text-brand-gray leading-[1.6]">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-brand-black py-24 px-8 text-center">
        <div className="max-w-[1240px] mx-auto">
          <h2 className="font-serif text-[clamp(2rem,3.5vw,3rem)] text-white tracking-[-0.5px] mb-4">Ready to Work Together?</h2>
          <p className="text-[16px] text-white/75 max-w-[500px] mx-auto mb-10 leading-[1.7]">
            Learn how Parkway can help accelerate your business growth and build lasting success.
          </p>
          <div className="flex justify-center gap-4 flex-wrap">
            <Link to="/assessment" className="inline-flex items-center gap-2 bg-brand-gold hover:bg-brand-goldDark text-white px-7 py-3.5 rounded font-bold text-[13px] tracking-[0.8px] uppercase transition-colors">
              <ArrowRight size={16} /> Start Assessment
            </Link>
            <Link to="/contact" className="inline-flex items-center gap-2 bg-transparent border-[1.5px] border-white/40 hover:border-white text-white px-7 py-3.5 rounded font-bold text-[13px] tracking-[0.8px] uppercase transition-colors">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;