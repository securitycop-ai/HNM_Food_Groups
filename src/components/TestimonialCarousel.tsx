import React, { useState, useEffect } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

const quotes = [
  "With a focus on getting companies from strategy to execution, we are partners in your brand's success.",
  "At Parkway, growth isn't just about numbers; it's about relationships. We blend advisory expertise with operational know-how to help food manufacturers build stronger brands, better systems, and lasting success.",
  "Strategic growth partners reshaping how food brands scale through insight, data, and collaboration.",
  "Parkway's difference lies not just in the advice we provide, but the depth of our experience — running businesses, leading sales teams, sourcing and negotiating multi-million dollar contracts, and most always, delivering proven results."
];

export const TestimonialCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % quotes.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const goToSlide = (index: number) => {
    setCurrentIndex((index + quotes.length) % quotes.length);
  };

  return (
    <section className="relative py-24 px-8 bg-brand-cream2 overflow-hidden">
      <div className="max-w-[900px] mx-auto text-center">
        <span className="font-sans text-[11px] font-bold tracking-[3px] uppercase text-brand-gold mb-8 block">
          What We Stand For
        </span>
        
        <div className="relative min-h-[160px] flex items-center justify-center">
          {quotes.map((quote, index) => (
            <div
              key={index}
              className={`absolute w-full transition-opacity duration-500 ease-in-out ${
                index === currentIndex ? "opacity-100" : "opacity-0 pointer-events-none"
              }`}
            >
              <p className="font-serif text-[clamp(1.2rem,2.2vw,1.75rem)] leading-[1.55] text-brand-black italic">
                "{quote}"
              </p>
            </div>
          ))}
        </div>
        
        <div className="flex justify-center gap-2 mt-12">
          {quotes.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-8 h-[3px] transition-colors duration-300 ${
                index === currentIndex ? "bg-brand-gold" : "bg-brand-border hover:bg-brand-gold/50"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        <div className="flex justify-center gap-4 mt-8">
          <button 
            onClick={() => goToSlide(currentIndex - 1)}
            className="w-11 h-11 rounded-full border-[1.5px] border-brand-border bg-white flex items-center justify-center hover:border-brand-gold hover:text-brand-gold transition-colors"
          >
            <ArrowLeft size={16} />
          </button>
          <button 
            onClick={() => goToSlide(currentIndex + 1)}
            className="w-11 h-11 rounded-full border-[1.5px] border-brand-border bg-white flex items-center justify-center hover:border-brand-gold hover:text-brand-gold transition-colors"
          >
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
};