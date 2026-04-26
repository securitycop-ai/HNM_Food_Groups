import React, { useState, useEffect } from "react";

const quotes = [
  "WITH A FOCUS ON GETTING COMPANIES FROM STRATEGY TO EXECUTION, WE ARE PARTNERS IN YOUR BRAND'S SUCCESS.",
  "AT PARKWAY, GROWTH ISN'T JUST ABOUT NUMBERS; IT'S ABOUT RELATIONSHIPS. WE BLEND ADVISORY EXPERTISE WITH OPERATIONAL KNOW-HOW TO HELP FOOD MANUFACTURERS BUILD STRONGER BRANDS, BETTER SYSTEMS, AND LASTING SUCCESS.",
  "STRATEGIC GROWTH PARTNERS RESHAPING HOW FOOD BRANDS SCALE THROUGH INSIGHT, DATA, AND COLLABORATION.",
  "PARKWAY'S DIFFERENCE LIES NOT JUST IN THE ADVICE WE PROVIDE, BUT THE DEPTH OF OUR EXPERIENCE — RUNNING BUSINESSES, LEADING SALES TEAMS, SOURCING AND NEGOTIATING MULTI-MILLION DOLLAR CONTRACTS, AND MOST ALWAYS, DELIVERING PROVEN RESULTS."
];

export const TestimonialCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % quotes.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="text-center py-24 px-8 bg-brand-cream">
      <div className="max-w-[900px] mx-auto">
        <p className="text-[12px] font-bold tracking-[3px] uppercase text-brand-gold mb-4 text-center">
          What We Stand For
        </p>
        
        <div className="relative min-h-[160px] flex items-center justify-center">
          {quotes.map((quote, index) => (
            <div
              key={index}
              className={`absolute w-full transition-opacity duration-400 ease-in-out ${
                index === currentIndex ? "opacity-100" : "opacity-0 pointer-events-none"
              }`}
            >
              <p className="font-serif text-[clamp(1.1rem,2vw,1.6rem)] leading-[1.5] text-brand-dark">
                {quote}
              </p>
            </div>
          ))}
        </div>
        
        <div className="flex justify-center gap-2.5 mt-10">
          {quotes.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-2.5 h-2.5 rounded-full border-none transition-all duration-200 cursor-pointer ${
                index === currentIndex ? "bg-brand-gold scale-125" : "bg-[#ddd] hover:scale-125"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};