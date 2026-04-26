import React, { useState, useEffect } from "react";

const quotes = [
  "WITH A FOCUS ON GETTING COMPANIES FROM STRATEGY TO EXECUTION, WE ARE PARTNERS IN YOUR BRAND'S SUCCESS.",
  "AT PARKWAY, GROWTH ISN'T JUST ABOUT NUMBERS; IT'S ABOUT RELATIONSHIPS. WE BLEND ADVISORY EXPERTISE WITH OPERATIONAL KNOW-HOW TO HELP FOOD MANUFACTURERS BUILD STRONGER BRANDS, BETTER SYSTEMS, AND LASTING SUCCESS.",
  "STRATEGIC GROWTH PARTNERS RESHAPING HOW FOOD BRANDS SCALE THROUGH INSIGHT, DATA, AND COLLABORATION.",
  "PARKWAY'S DIFFERENCE LIES NOT JUST IN THE ADVICE WE PROVIDE, BUT THE DEPTH OF OUR EXPERIENCE - RUNNING BUSINESSES, LEADING SALES TEAMS, SOURCING/NEGOTIATING MULTI-MILLION DOLLAR CONTRACTS, AND MOST ALWAYS, DELIVERING PROVEN RESULTS. NO PROBLEM IS TOO COMPLEX FOR OUR TEAM AND NETWORK OF INDUSTRY PROFESSIONALS."
];

export const TestimonialCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % quotes.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="w-full max-w-4xl mx-auto px-6 py-24 text-center">
      <div className="relative min-h-[180px] flex items-center justify-center">
        {quotes.map((quote, index) => (
          <div
            key={index}
            className={`absolute transition-all duration-700 ease-in-out w-full ${
              index === currentIndex
                ? "opacity-100 translate-y-0 relative"
                : "opacity-0 translate-y-4 absolute inset-0 pointer-events-none"
            }`}
          >
            <h3 className="font-serif text-xl md:text-3xl leading-snug text-brand-dark font-medium uppercase tracking-wide">
              "{quote}"
            </h3>
          </div>
        ))}
      </div>
      <div className="flex justify-center gap-3 mt-12">
        {quotes.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
              index === currentIndex ? "bg-brand-gold w-8" : "bg-gray-300 hover:bg-brand-gold/50"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};