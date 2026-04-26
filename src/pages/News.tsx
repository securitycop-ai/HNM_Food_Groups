import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";

const News = () => {
  const articles = [
    {date:'Mar 5, 2025', title:'ABA Marks Milestone for Membership Growth', body:'The American Bakers Association celebrates a significant milestone in its membership growth, reflecting renewed industry engagement across commercial baking.'},
    {date:'Oct 3, 2024', title:'Adoption of AI Increasing Across Manufacturing', body:'At Nexus 2024, experts detailed the benefits AI can offer manufacturers — from product portfolio optimization to AI-guided vision systems for quality control.'},
    {date:'Sep 25, 2024', title:'ABA Relocates to New Headquarters', body:'The American Bakers Association has relocated to new headquarters at 55 M Street SE in Washington, DC — strategically positioned near Capitol Hill.'},
    {date:'Sep 7, 2024', title:'Front-of-Package Nutrition Labels: FDA Guidance', body:'Food and beverage producers await FDA guidance on front-of-package nutrition labeling as the agency works toward a proposed rule for at-a-glance nutrition information.'},
    {date:'Jun 3, 2024', title:'ASB and ABA Debut Education Partnership', body:'The American Society of Baking and American Bakers Association launched Baking Basics 101, a new industry training program covering workplace safety and technical bakery skills.'},
    {date:'Feb 20, 2024', title:'Sustainable Packaging Trends in Food Manufacturing', body:'Food manufacturers are accelerating their transition to sustainable packaging formats, driven by both consumer demand and evolving retailer requirements across major grocery channels.'},
  ];

  return (
    <div className="animate-fade-in">
      <PageHero 
        label="Stay Informed"
        title="Industry News"
        description="The latest insights, trends, and developments shaping the food manufacturing and baking industry."
        imageUrl="https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=1600&q=80"
      />
      
      <section className="py-24 px-8 bg-white">
        <div className="max-w-[1240px] mx-auto">
          <span className="font-sans text-[11px] font-bold tracking-[3px] uppercase text-brand-gold mb-4 block">Latest Updates</span>
          <h2 className="font-serif text-[clamp(2rem,3.5vw,3rem)] leading-[1.08] tracking-[-1px] mb-12">What's Happening in Food</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((a, i) => (
              <div key={i} className="bg-white border border-brand-border rounded-lg overflow-hidden hover:shadow-[0_12px_40px_rgba(0,0,0,0.08)] hover:-translate-y-1 transition-all duration-300">
                <div className="p-6 md:p-8">
                  <p className="text-[12px] font-semibold tracking-[1px] uppercase text-brand-gold mb-3">{a.date}</p>
                  <h4 className="font-serif text-[1.1rem] leading-[1.4] mb-3">{a.title}</h4>
                  <p className="text-[14px] text-brand-gray leading-[1.7] mb-4">{a.body}</p>
                  <span className="inline-flex items-center gap-1.5 text-[12px] font-bold tracking-[0.5px] uppercase text-brand-gold mt-auto cursor-pointer">
                    Read More <ArrowRight size={14} />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-brand-black py-24 px-8 text-center">
        <div className="max-w-[1240px] mx-auto">
          <h2 className="font-serif text-[clamp(2rem,3.5vw,3rem)] text-white tracking-[-0.5px] mb-4">Stay Ahead of the Industry</h2>
          <p className="text-[16px] text-white/75 max-w-[500px] mx-auto mb-10 leading-[1.7]">
            Connect with Parkway to access our full network of industry insights and expertise.
          </p>
          <div className="flex justify-center">
            <Link to="/contact" className="inline-flex items-center gap-2 bg-brand-gold hover:bg-brand-goldDark text-white px-7 py-3.5 rounded font-bold text-[13px] tracking-[0.8px] uppercase transition-colors">
              <ArrowRight size={16} /> Get in Touch
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default News;