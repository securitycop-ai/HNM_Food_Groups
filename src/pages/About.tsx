import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const About = () => {
  return (
    <div className="pt-[76px]">
      <section className="py-24 px-8">
        <div className="max-w-[1240px] mx-auto text-center">
          <p className="text-[#f5e3b1] text-[11px] font-bold tracking-[2.5px] uppercase mb-4">About Us</p>
          <h1 className="font-serif text-5xl md:text-6xl text-white mb-6">Our Story</h1>
          <p className="text-white/60 text-lg max-w-[560px] mx-auto">
            HNM Food Groups was founded with a clear mission — to bring genuinely clean, nutritious food to the UK market.
          </p>
        </div>
      </section>

      <section className="py-16 px-8 border-t border-white/10">
        <div className="max-w-[1240px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start mb-20">
            <div>
              <h2 className="font-serif text-4xl text-white mb-6">Who We Are</h2>
              <p className="text-white/65 text-[16px] leading-relaxed mb-5">
                HNM Food Groups is a UK-based food innovation company focused on product R&D for a new line of clean-label breakfast cereals and culturally inspired convenience foods.
              </p>
              <p className="text-white/65 text-[16px] leading-relaxed mb-5">
                Our formulations are developed using naturally sourced, additive-free ingredients crafted to meet modern nutritional standards and evolving consumer preferences across the UK market.
              </p>
              <p className="text-white/65 text-[16px] leading-relaxed">
                Our work spans product development, retail market research, regulatory compliance, and early-stage go-to-market planning for both retail and airline catering segments.
              </p>
            </div>
            <div className="space-y-4">
              {[
                { label: "Founded", value: "Cardiff, Wales, UK" },
                { label: "Focus", value: "Clean-Label Breakfast Cereals" },
                { label: "Markets", value: "Retail & Airline Catering" },
                { label: "Standards", value: "UK & EU Food Safety Compliant" },
              ].map(({ label, value }) => (
                <div key={label} className="bg-white/5 border border-white/10 rounded-xl px-6 py-5 flex justify-between items-center">
                  <span className="text-white/50 text-[14px] font-semibold tracking-wide uppercase text-[11px]">{label}</span>
                  <span className="text-white font-semibold text-[14px]">{value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-white/10 pt-16">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <p className="text-[#f5e3b1] text-[11px] font-bold tracking-[2.5px] uppercase mb-4">Our Mission</p>
                <h2 className="font-serif text-4xl text-white mb-6">Pure Goodness for All</h2>
                <p className="text-white/65 text-[16px] leading-relaxed mb-6">
                  We believe everyone deserves access to food that is honest about what it contains — made with ingredients that nourish, not harm. Our clean-label ethos means no hidden additives, no unnecessary processing, and no compromise on taste or quality.
                </p>
                <p className="text-white/65 text-[16px] leading-relaxed mb-8">
                  By drawing on culturally diverse culinary traditions, we're creating breakfast experiences that reflect the richness of the communities we serve across the UK.
                </p>
                <Link to="/contact" className="inline-flex items-center gap-2 text-[#f5e3b1] font-semibold text-[13px] tracking-[0.5px] uppercase hover:gap-3 transition-all">
                  Get in Touch <ArrowRight size={15} />
                </Link>
              </div>
              <div className="flex items-center justify-center">
                <img src="/hnm-logo.svg" alt="HNM Food Groups" className="w-3/4 opacity-40" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
