import { Link } from "react-router-dom";
import { Leaf, ShieldCheck, Zap, Heart, ArrowRight } from "lucide-react";

const Home = () => {
  return (
    <div className="pt-[76px]">
      {/* Hero */}
      <section className="min-h-[92vh] flex items-center justify-center px-8 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full opacity-10"
            style={{ background: "radial-gradient(circle, #f5e3b1 0%, transparent 70%)" }} />
        </div>
        <div className="max-w-[1240px] mx-auto text-center z-10">
          <div className="inline-flex items-center gap-2 bg-[#f5e3b1]/10 border border-[#f5e3b1]/20 rounded-full px-4 py-2 mb-8">
            <Leaf size={14} className="text-[#f5e3b1]" />
            <span className="text-[#f5e3b1] text-[12px] font-semibold tracking-[1.5px] uppercase">Clean Label · Naturally Sourced · UK Made</span>
          </div>
          <h1 className="font-serif text-5xl md:text-7xl font-bold text-white leading-[1.1] mb-6">
            Pure Goodness<br />
            <span className="text-[#f5e3b1]">for All</span>
          </h1>
          <p className="text-white/70 text-lg md:text-xl max-w-[580px] mx-auto mb-10 leading-relaxed">
            Naturally sourced, additive-free breakfast cereals crafted for modern nutritional standards and inspired by global culinary traditions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/products"
              className="inline-flex items-center gap-2 bg-[#f5e3b1] text-[#1a0800] px-8 py-4 rounded font-bold text-[13px] tracking-[0.8px] uppercase hover:bg-white transition-colors shadow-lg">
              Explore Products <ArrowRight size={16} />
            </Link>
            <Link to="/about"
              className="inline-flex items-center gap-2 border border-[#f5e3b1]/40 text-[#f5e3b1] px-8 py-4 rounded font-bold text-[13px] tracking-[0.8px] uppercase hover:border-[#f5e3b1] transition-colors">
              Our Story
            </Link>
          </div>
        </div>
      </section>

      {/* Value Props */}
      <section className="py-24 px-8 border-t border-white/10">
        <div className="max-w-[1240px] mx-auto">
          <div className="text-center mb-16">
            <p className="text-[#f5e3b1] text-[11px] font-bold tracking-[2.5px] uppercase mb-3">Why HNM</p>
            <h2 className="font-serif text-4xl text-white">Ingredients You Can Trust</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Leaf, title: "Natural & Organic", desc: "Every ingredient is naturally sourced with no artificial additives or preservatives." },
              { icon: ShieldCheck, title: "No Preservatives", desc: "Clean formulations free from synthetic chemicals and artificial flavourings." },
              { icon: Zap, title: "High in Protein", desc: "Nutritionally dense cereals packed with plant-based protein for sustained energy." },
              { icon: Heart, title: "Family Focused", desc: "Wholesome products the whole family can enjoy, every morning." },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="bg-white/5 border border-white/10 rounded-xl p-7 hover:border-[#f5e3b1]/30 transition-colors">
                <div className="w-10 h-10 rounded-lg bg-[#f5e3b1]/10 flex items-center justify-center mb-5">
                  <Icon size={20} className="text-[#f5e3b1]" />
                </div>
                <h3 className="font-sans font-bold text-white text-[15px] mb-2">{title}</h3>
                <p className="text-white/55 text-[13.5px] leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Highlight */}
      <section className="py-24 px-8 border-t border-white/10">
        <div className="max-w-[1240px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-[#f5e3b1] text-[11px] font-bold tracking-[2.5px] uppercase mb-4">Our Flagship Product</p>
              <h2 className="font-serif text-4xl md:text-5xl text-white mb-6">Organic Millet Cereal</h2>
              <p className="text-white/65 text-[16px] leading-relaxed mb-6">
                Crafted from the finest organic millet grains, our signature cereal delivers exceptional nutrition without compromise. Rich in vitamins, high in plant protein, and completely free from artificial additives.
              </p>
              <ul className="space-y-3 mb-8">
                {["100% organic millet grains", "No added sugar or artificial sweeteners", "Gluten-conscious formulation", "Rich in B vitamins and iron", "Suitable for the whole family"].map(item => (
                  <li key={item} className="flex items-center gap-3 text-white/70 text-[14px]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#f5e3b1] shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link to="/products" className="inline-flex items-center gap-2 text-[#f5e3b1] font-semibold text-[13px] tracking-[0.5px] uppercase hover:gap-3 transition-all">
                View Full Range <ArrowRight size={15} />
              </Link>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden bg-[#f5e3b1]/5 border border-[#f5e3b1]/10 flex items-center justify-center">
                <img src="/hnm-logo.svg" alt="HNM Organic Millet Cereal" className="w-2/3 h-2/3 object-contain opacity-60" />
              </div>
              <div className="absolute -bottom-4 -right-4 bg-[#f5e3b1] text-[#1a0800] rounded-xl px-5 py-4 shadow-xl">
                <p className="font-bold text-[22px] leading-none">4.9</p>
                <p className="text-[11px] font-semibold tracking-wide">★★★★★</p>
                <p className="text-[11px] mt-1 opacity-70">Customer Rating</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-8 border-t border-white/10">
        <div className="max-w-[1240px] mx-auto text-center">
          <h2 className="font-serif text-4xl text-white mb-6">Ready to Experience Clean Nutrition?</h2>
          <p className="text-white/60 text-lg max-w-[480px] mx-auto mb-10">
            Get in touch to learn about our products, retail partnerships, or catering enquiries.
          </p>
          <Link to="/contact" className="inline-flex items-center gap-2 bg-[#f5e3b1] text-[#1a0800] px-10 py-4 rounded font-bold text-[13px] tracking-[0.8px] uppercase hover:bg-white transition-colors shadow-lg">
            Get in Touch <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
