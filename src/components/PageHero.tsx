import React from "react";

interface PageHeroProps {
  label: string;
  title: string;
  description: string;
}

export const PageHero = ({ label, title, description }: PageHeroProps) => {
  return (
    <section className="relative bg-brand-dark py-28 px-8 text-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-center bg-cover opacity-15"
        style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1600&q=80")' }}
      />
      <div className="relative z-10 max-w-[1000px] mx-auto">
        <p className="text-[12px] font-bold tracking-[3px] uppercase text-brand-gold mb-4">
          {label}
        </p>
        <h1 className="font-serif text-[clamp(2.5rem,5vw,4rem)] text-white mb-2">
          {title}
        </h1>
        <p className="text-[17px] text-white/75 max-w-[620px] mx-auto leading-[1.7] mt-5">
          {description}
        </p>
      </div>
    </section>
  );
};