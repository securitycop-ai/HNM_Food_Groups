import React from "react";

interface PageHeroProps {
  label: string;
  title: string;
  description: string;
  imageUrl?: string;
}

export const PageHero = ({ label, title, description, imageUrl }: PageHeroProps) => {
  return (
    <section className="relative py-32 px-8 text-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-center bg-cover"
        style={{ backgroundImage: `url("${imageUrl || 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=1600&q=80'}")` }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#111]/95 to-[#111]/75" />
      <div className="relative z-10 max-w-[760px] mx-auto">
        <span className="font-sans text-[11px] font-bold tracking-[3px] uppercase text-brand-gold mb-4 block">
          {label}
        </span>
        <h1 className="font-serif text-[clamp(2.5rem,5vw,4.5rem)] text-white mb-5 tracking-[-1.5px] leading-[1.05]">
          {title}
        </h1>
        <p className="text-[17px] text-white/70 leading-[1.8]">
          {description}
        </p>
      </div>
    </section>
  );
};