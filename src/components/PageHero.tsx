import React from "react";

interface PageHeroProps {
  label: string;
  title: string;
  description: string;
  imageUrl?: string;
}

export const PageHero = ({ label, title, description }: PageHeroProps) => {
  return (
    <section className="relative py-28 px-8 text-center bg-transparent">
      <div className="relative z-10 max-w-[1000px] mx-auto">
        <p className="text-[12px] font-bold tracking-[3px] uppercase text-brand-gold mb-4">
          {label}
        </p>
        <h1 className="font-serif text-[clamp(2.5rem,5vw,4rem)] text-white mb-2">
          {title}
        </h1>
        <p className="text-[17px] text-white/80 max-w-[620px] mx-auto leading-[1.7] mt-5">
          {description}
        </p>
      </div>
    </section>
  );
};