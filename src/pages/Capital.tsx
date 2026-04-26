import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Handshake, TrendingUp, Users } from "lucide-react";

const Capital = () => {
  return (
    <div className="animate-fade-in bg-brand-cream min-h-screen pb-24">
      {/* Hero */}
      <section className="bg-brand-dark pt-32 pb-24 px-6">
        <div className="max-w-[1000px] mx-auto text-center">
          <h1 className="font-serif text-5xl md:text-7xl font-bold text-brand-gold uppercase tracking-tight mb-8">
            Parkway Capco
          </h1>
          <p className="text-white text-xl md:text-2xl leading-relaxed max-w-4xl mx-auto font-light">
            A private investment firm with a sector-focus on high-potential food manufacturers. We partner with owner-operated businesses to help them scale to the next level.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="max-w-[1200px] mx-auto px-6 -mt-10 relative z-10">
        <div className="bg-white rounded-2xl shadow-xl p-10 md:p-16 border border-gray-100">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-brand-dark uppercase tracking-tight">
              Our Investment Approach
            </h2>
            <div className="w-24 h-1 bg-brand-gold mx-auto mt-6 rounded-full" />
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            <div className="text-center group">
              <div className="w-20 h-20 bg-brand-cream rounded-full flex items-center justify-center text-brand-gold mx-auto mb-6 group-hover:scale-110 transition-transform group-hover:bg-brand-gold group-hover:text-white">
                <Handshake size={36} />
              </div>
              <h3 className="font-serif text-2xl font-bold mb-4 text-brand-dark">Active Partnership</h3>
              <p className="text-brand-gray leading-relaxed">
                Our investments are active, hands-on, and we are focused on value creation through growing the top line.
              </p>
            </div>
            <div className="text-center group">
              <div className="w-20 h-20 bg-brand-cream rounded-full flex items-center justify-center text-brand-gold mx-auto mb-6 group-hover:scale-110 transition-transform group-hover:bg-brand-gold group-hover:text-white">
                <TrendingUp size={36} />
              </div>
              <h3 className="font-serif text-2xl font-bold mb-4 text-brand-dark">Growth Focus</h3>
              <p className="text-brand-gray leading-relaxed">
                We help businesses scale efficiently while maintaining operational excellence and sustainable growth.
              </p>
            </div>
            <div className="text-center group">
              <div className="w-20 h-20 bg-brand-cream rounded-full flex items-center justify-center text-brand-gold mx-auto mb-6 group-hover:scale-110 transition-transform group-hover:bg-brand-gold group-hover:text-white">
                <Users size={36} />
              </div>
              <h3 className="font-serif text-2xl font-bold mb-4 text-brand-dark">Owner-Operated</h3>
              <p className="text-brand-gray leading-relaxed">
                We specifically partner with owner-operated businesses who share our vision for long-term success.
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-20 text-center max-w-3xl mx-auto">
          <h2 className="font-serif text-3xl font-bold text-brand-dark mb-6">Ready to Scale Your Business?</h2>
          <p className="text-brand-gray text-lg mb-10">
            Let's discuss how Parkway Capco can help you reach the next level.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-brand-gold hover:bg-brand-gold/90 text-white px-10 py-4 rounded-full font-bold transition-all hover:shadow-lg"
          >
            Get in Touch <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Capital;