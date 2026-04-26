import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, TrendingUp, ShoppingCart, Lightbulb } from "lucide-react";
import { TestimonialCarousel } from "@/components/TestimonialCarousel";

const Home = () => {
  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative h-[85vh] min-h-[600px] flex items-center">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=2072&auto=format&fit=crop")' }}
        />
        <div className="absolute inset-0 bg-brand-dark/70" />
        <div className="relative z-10 max-w-[1200px] mx-auto px-6 w-full pt-20">
          <div className="max-w-4xl">
            <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold text-white uppercase leading-[1.1] mb-6 tracking-tight">
              Together, We Fuel Your Brand's Next Phase of Success.
            </h1>
            <p className="text-brand-cream text-lg md:text-xl max-w-2xl leading-relaxed mb-10 font-medium">
              STRATEGIC GROWTH PARTNERS RESHAPING HOW FOOD BRANDS SCALE THROUGH INSIGHT, DATA, AND COLLABORATION.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/contact"
                className="bg-brand-gold hover:bg-brand-gold/90 text-white px-8 py-4 rounded-full text-center font-semibold transition-all flex items-center justify-center gap-2 hover:gap-3"
              >
                Start Your Assessment <ArrowRight size={20} />
              </Link>
              <Link
                to="/about"
                className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-brand-dark px-8 py-4 rounded-full text-center font-semibold transition-all"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Three Divisions Section */}
      <section className="py-24 bg-brand-cream">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-brand-dark uppercase tracking-tight mb-6">
              Three Divisions, One Vision
            </h2>
            <p className="text-brand-gray text-lg">
              A comprehensive approach to food industry growth and value creation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Division 1 */}
            <div className="bg-white rounded-2xl p-10 shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col h-full border border-gray-100">
              <div className="w-16 h-16 bg-brand-gold rounded-full flex items-center justify-center text-white mb-8 group-hover:scale-110 transition-transform">
                <TrendingUp size={32} />
              </div>
              <h3 className="font-serif text-2xl font-bold mb-4 text-brand-dark">Parkway Capco</h3>
              <p className="text-brand-gray leading-relaxed mb-8 flex-grow">
                A private investment firm with a sector-focus on high-potential food manufacturers. We partner with owner-operated businesses to help them scale to the next level. Our investments are active, hands-on, and we are focused on value creation through growing the top line and making the businesses more efficient.
              </p>
              <Link to="/capital" className="text-brand-gold font-semibold flex items-center gap-2 group-hover:gap-3 transition-all mt-auto">
                Learn More <ArrowRight size={18} />
              </Link>
            </div>

            {/* Division 2 */}
            <div className="bg-white rounded-2xl p-10 shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col h-full border border-gray-100">
              <div className="w-16 h-16 bg-brand-gold rounded-full flex items-center justify-center text-white mb-8 group-hover:scale-110 transition-transform">
                <ShoppingCart size={32} />
              </div>
              <h3 className="font-serif text-2xl font-bold mb-4 text-brand-dark">Parkway Food Sales</h3>
              <p className="text-brand-gray leading-relaxed mb-8 flex-grow">
                A next-generation sales brokerage that drives sales volumes at key retailers and foodservice distributors. We don't just deliver sales – we partner with our food manufacturing clients to drive success at every stage. From commercialization to full-scale execution, we collaborate closely with your team.
              </p>
              <Link to="/consulting" className="text-brand-gold font-semibold flex items-center gap-2 group-hover:gap-3 transition-all mt-auto">
                Learn More <ArrowRight size={18} />
              </Link>
            </div>

            {/* Division 3 */}
            <div className="bg-white rounded-2xl p-10 shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col h-full border border-gray-100">
              <div className="w-16 h-16 bg-brand-gold rounded-full flex items-center justify-center text-white mb-8 group-hover:scale-110 transition-transform">
                <Lightbulb size={32} />
              </div>
              <h3 className="font-serif text-2xl font-bold mb-4 text-brand-dark">Parkway Advisors</h3>
              <p className="text-brand-gray leading-relaxed mb-8 flex-grow">
                A boutique management consultancy with a foundation in operational execution and delivering exceptional results.
              </p>
              <Link to="/advisors" className="text-brand-gold font-semibold flex items-center gap-2 group-hover:gap-3 transition-all mt-auto">
                Learn More <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Snapshot of Clients */}
      <section className="py-24 bg-white border-y border-gray-100">
        <div className="max-w-[1200px] mx-auto px-6 text-center">
          <h2 className="font-serif text-2xl md:text-4xl font-bold text-brand-dark uppercase tracking-tight mb-16">
            Snapshot of Our Clients
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center justify-center opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
            {/* Placeholder Logos generated with simple divs for aesthetics */}
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="h-20 flex items-center justify-center">
                <div className="w-32 h-12 bg-gray-200 rounded animate-pulse" />
              </div>
            ))}
          </div>
          <p className="mt-12 text-brand-gray font-medium uppercase tracking-widest text-sm">And many more!</p>
        </div>
      </section>

      {/* Testimonial Carousel */}
      <section className="bg-brand-cream border-b border-gray-200">
        <TestimonialCarousel />
      </section>

      {/* CTA Banner */}
      <section className="bg-brand-gold py-24 text-center">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-6 uppercase tracking-tight">
            Ready to Accelerate Your Growth?
          </h2>
          <p className="text-brand-cream text-xl mb-12 opacity-90 max-w-2xl mx-auto">
            Take our comprehensive business assessment to discover opportunities for growth and optimization.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              to="/contact"
              className="bg-white text-brand-gold hover:bg-brand-cream px-8 py-4 rounded-full font-bold transition-all shadow-lg flex items-center justify-center gap-2"
            >
              Start Assessment <ArrowRight size={20} />
            </Link>
            <Link
              to="/contact"
              className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-brand-gold px-8 py-4 rounded-full font-bold transition-all"
            >
              Schedule a Call
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;