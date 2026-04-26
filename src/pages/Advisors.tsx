import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Map, Settings, Compass } from "lucide-react";

const Advisors = () => {
  return (
    <div className="animate-fade-in bg-brand-cream min-h-screen pb-24">
      {/* Hero */}
      <section className="bg-brand-dark pt-32 pb-24 px-6">
        <div className="max-w-[1000px] mx-auto text-center">
          <h1 className="font-serif text-5xl md:text-7xl font-bold text-brand-gold uppercase tracking-tight mb-8">
            Parkway Advisors
          </h1>
          <p className="text-white text-xl md:text-2xl leading-relaxed max-w-4xl mx-auto font-light">
            A boutique management consultancy with a foundation in operational execution and delivering exceptional results.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="max-w-[1200px] mx-auto px-6 -mt-10 relative z-10">
        <div className="bg-white rounded-2xl shadow-xl p-10 md:p-16 border border-gray-100">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-brand-dark uppercase tracking-tight">
              Advisory Services
            </h2>
            <div className="w-24 h-1 bg-brand-gold mx-auto mt-6 rounded-full" />
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            <div className="bg-brand-cream/50 rounded-xl p-8 hover:bg-brand-cream transition-colors group">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-brand-gold mb-6 shadow-sm group-hover:scale-110 transition-transform">
                <Map size={28} />
              </div>
              <h3 className="font-serif text-2xl font-bold mb-4 text-brand-dark">Strategic Planning</h3>
              <p className="text-brand-gray leading-relaxed">
                Develop clear roadmaps for sustainable growth and market expansion.
              </p>
            </div>
            <div className="bg-brand-cream/50 rounded-xl p-8 hover:bg-brand-cream transition-colors group">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-brand-gold mb-6 shadow-sm group-hover:scale-110 transition-transform">
                <Settings size={28} />
              </div>
              <h3 className="font-serif text-2xl font-bold mb-4 text-brand-dark">Operational Excellence</h3>
              <p className="text-brand-gray leading-relaxed">
                Optimize processes and systems for maximum efficiency and results.
              </p>
            </div>
            <div className="bg-brand-cream/50 rounded-xl p-8 hover:bg-brand-cream transition-colors group">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-brand-gold mb-6 shadow-sm group-hover:scale-110 transition-transform">
                <Compass size={28} />
              </div>
              <h3 className="font-serif text-2xl font-bold mb-4 text-brand-dark">Expert Guidance</h3>
              <p className="text-brand-gray leading-relaxed">
                Leverage our deep industry expertise to navigate complex challenges.
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-20 text-center max-w-3xl mx-auto">
          <h2 className="font-serif text-3xl font-bold text-brand-dark mb-6">Get Expert Advisory</h2>
          <p className="text-brand-gray text-lg mb-10">
            Let our advisors help you achieve exceptional results.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-brand-gold hover:bg-brand-gold/90 text-white px-10 py-4 rounded-full font-bold transition-all hover:shadow-lg"
          >
            Schedule Consultation <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Advisors;