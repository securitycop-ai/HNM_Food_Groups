import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Store, Utensils, Target, Users2 } from "lucide-react";

const Consulting = () => {
  return (
    <div className="animate-fade-in bg-brand-cream min-h-screen pb-24">
      {/* Hero */}
      <section className="bg-brand-dark pt-32 pb-24 px-6 relative overflow-hidden">
        <div className="max-w-[1000px] mx-auto text-center relative z-10">
          <h1 className="font-serif text-5xl md:text-7xl font-bold text-brand-gold uppercase tracking-tight mb-8">
            Parkway Food Sales
          </h1>
          <p className="text-white text-xl md:text-2xl leading-relaxed max-w-4xl mx-auto font-light">
            A next-generation sales brokerage that drives sales volumes at key retailers and foodservice distributors. We don't just deliver sales – we partner with our food manufacturing clients to drive success at every stage.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="max-w-[1200px] mx-auto px-6 -mt-10 relative z-10">
        <div className="bg-white rounded-2xl shadow-xl p-10 md:p-16 border border-gray-100">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-brand-dark uppercase tracking-tight">
              Our Approach
            </h2>
            <div className="w-24 h-1 bg-brand-gold mx-auto mt-6 rounded-full" />
          </div>

          <div className="grid md:grid-cols-2 gap-10">
            <div className="flex gap-6 group">
              <div className="flex-shrink-0 w-16 h-16 bg-brand-cream rounded-full flex items-center justify-center text-brand-gold group-hover:bg-brand-gold group-hover:text-white transition-colors">
                <Store size={28} />
              </div>
              <div>
                <h3 className="font-serif text-2xl font-bold mb-3 text-brand-dark">Retail Channel</h3>
                <p className="text-brand-gray leading-relaxed text-lg">
                  Strategic placement and growth at key retail partners nationwide.
                </p>
              </div>
            </div>
            <div className="flex gap-6 group">
              <div className="flex-shrink-0 w-16 h-16 bg-brand-cream rounded-full flex items-center justify-center text-brand-gold group-hover:bg-brand-gold group-hover:text-white transition-colors">
                <Utensils size={28} />
              </div>
              <div>
                <h3 className="font-serif text-2xl font-bold mb-3 text-brand-dark">Foodservice</h3>
                <p className="text-brand-gray leading-relaxed text-lg">
                  Distribution partnerships with leading foodservice operators.
                </p>
              </div>
            </div>
            <div className="flex gap-6 group">
              <div className="flex-shrink-0 w-16 h-16 bg-brand-cream rounded-full flex items-center justify-center text-brand-gold group-hover:bg-brand-gold group-hover:text-white transition-colors">
                <Target size={28} />
              </div>
              <div>
                <h3 className="font-serif text-2xl font-bold mb-3 text-brand-dark">Commercialization</h3>
                <p className="text-brand-gray leading-relaxed text-lg">
                  From concept to shelf – full-scale execution support.
                </p>
              </div>
            </div>
            <div className="flex gap-6 group">
              <div className="flex-shrink-0 w-16 h-16 bg-brand-cream rounded-full flex items-center justify-center text-brand-gold group-hover:bg-brand-gold group-hover:text-white transition-colors">
                <Users2 size={28} />
              </div>
              <div>
                <h3 className="font-serif text-2xl font-bold mb-3 text-brand-dark">Partnership</h3>
                <p className="text-brand-gray leading-relaxed text-lg">
                  Close collaboration with your team at every stage.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-20 text-center max-w-3xl mx-auto">
          <h2 className="font-serif text-3xl font-bold text-brand-dark mb-6">Drive Your Sales Growth</h2>
          <p className="text-brand-gray text-lg mb-10">
            Partner with Parkway Food Sales to accelerate your market presence.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-brand-gold hover:bg-brand-gold/90 text-white px-10 py-4 rounded-full font-bold transition-all hover:shadow-lg"
          >
            Contact Us <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Consulting;