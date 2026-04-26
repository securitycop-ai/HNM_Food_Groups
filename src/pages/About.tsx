import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, Linkedin, BrainCircuit, Lightbulb, ShieldCheck, TrendingUp, Handshake } from "lucide-react";

const About = () => {
  return (
    <div className="animate-fade-in bg-white min-h-screen">
      {/* Hero */}
      <section className="bg-brand-cream py-24 md:py-32 px-6 border-b border-gray-200">
        <div className="max-w-[1000px] mx-auto text-center">
          <h1 className="font-serif text-5xl md:text-7xl font-bold text-brand-dark uppercase tracking-tight mb-8">
            Who Are We?
          </h1>
          <p className="text-brand-gray text-xl md:text-2xl leading-relaxed max-w-4xl mx-auto">
            Parkway Food Group is a full-service food advisory and sales agency based in Toronto, specializing in helping brands grow from idea to execution.
          </p>
        </div>
      </section>

      {/* Quote Section */}
      <section className="py-20 px-6 max-w-[1000px] mx-auto">
        <div className="border-l-4 border-brand-gold pl-8 md:pl-12 py-4">
          <p className="font-serif text-2xl md:text-4xl text-brand-dark font-medium leading-snug uppercase tracking-wide">
            "AT PARKWAY, GROWTH ISN'T JUST ABOUT NUMBERS; IT'S ABOUT RELATIONSHIPS. WE BLEND ADVISORY EXPERTISE WITH OPERATIONAL KNOW-HOW TO HELP FOOD MANUFACTURERS BUILD STRONGER BRANDS, BETTER SYSTEMS, AND LASTING SUCCESS."
          </p>
        </div>
      </section>

      {/* Focus & Leadership */}
      <section className="py-20 bg-brand-cream px-6">
        <div className="max-w-[1200px] mx-auto grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-brand-dark uppercase mb-8">
              Our Focus
            </h2>
            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <CheckCircle2 className="text-brand-gold mt-1 flex-shrink-0" size={24} />
                <span className="text-brand-gray text-lg leading-relaxed">
                  Expertise across <strong>Bakery, Confectionery, and Ingredients</strong>.
                </span>
              </li>
              <li className="flex items-start gap-4">
                <CheckCircle2 className="text-brand-gold mt-1 flex-shrink-0" size={24} />
                <span className="text-brand-gray text-lg leading-relaxed">
                  Strategic investments in three Toronto-based commercial bakeries.
                </span>
              </li>
              <li className="flex items-start gap-4">
                <CheckCircle2 className="text-brand-gold mt-1 flex-shrink-0" size={24} />
                <span className="text-brand-gray text-lg leading-relaxed">
                  A trusted network of premier partners across North America.
                </span>
              </li>
            </ul>
          </div>

          <div className="bg-white rounded-2xl p-10 shadow-lg border border-gray-100">
            <div className="flex items-center gap-6 mb-8">
              <div className="w-20 h-20 bg-brand-dark rounded-full flex items-center justify-center text-white font-serif text-3xl font-bold">
                DR
              </div>
              <div>
                <h3 className="font-serif text-2xl font-bold text-brand-dark">Drew Rankin</h3>
                <p className="text-brand-gold font-medium">Founder & Managing Partner</p>
              </div>
            </div>
            <p className="text-brand-gray leading-relaxed mb-8">
              Drew founded Parkway Food Group to help manufacturers elevate their businesses and expand into new markets. He leads advisory efforts and oversees vendor and broker relationships, enabling the sales team to focus on growth. With extensive experience scaling fast-growing food companies, Drew understands how to commercialize products and build market share. He actively invests in and supports small businesses with big potential. Passionate about innovation, business growth, and community impact, Drew believes that strong businesses create strong communities.
            </p>
            <a
              href="#"
              className="inline-flex items-center gap-2 text-brand-dark font-bold hover:text-brand-gold transition-colors"
            >
              <Linkedin size={20} /> Connect with Drew
            </a>
          </div>
        </div>
      </section>

      {/* Team Approach */}
      <section className="py-24 px-6 max-w-[1200px] mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-brand-dark uppercase tracking-tight mb-6">
            Our Team Approach
          </h2>
          <p className="text-brand-gray text-xl max-w-2xl mx-auto">
            Parkway operates with a lean, experienced team structure designed to deliver maximum value.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-brand-cream rounded-2xl p-10">
            <h3 className="font-serif text-2xl font-bold text-brand-dark mb-4 border-b border-gray-300 pb-4">Principals</h3>
            <p className="text-brand-gray text-lg leading-relaxed">
              Senior executives with deep industry experience who lead client engagements and provide strategic guidance. Each principal brings specialized expertise in operations, sales, finance, or M&A.
            </p>
          </div>
          <div className="bg-brand-cream rounded-2xl p-10">
            <h3 className="font-serif text-2xl font-bold text-brand-dark mb-4 border-b border-gray-300 pb-4">Associates</h3>
            <p className="text-brand-gray text-lg leading-relaxed">
              Talented professionals who support analytical work, market research, and execution. Associates develop into future industry leaders through hands-on experience with real business challenges.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-brand-dark text-white px-6">
        <div className="max-w-[1200px] mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-brand-gold uppercase tracking-tight">
              Our Values
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8">
            <div className="text-center group">
              <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center text-brand-gold mx-auto mb-6 group-hover:bg-brand-gold group-hover:text-white transition-all">
                <BrainCircuit size={28} />
              </div>
              <h3 className="font-serif text-xl font-bold mb-3">Strategic</h3>
              <p className="text-gray-400 text-sm leading-relaxed">Thoughtful, data-driven approaches to complex challenges.</p>
            </div>
            <div className="text-center group">
              <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center text-brand-gold mx-auto mb-6 group-hover:bg-brand-gold group-hover:text-white transition-all">
                <Lightbulb size={28} />
              </div>
              <h3 className="font-serif text-xl font-bold mb-3">Innovative</h3>
              <p className="text-gray-400 text-sm leading-relaxed">Fresh perspectives and creative solutions for growth.</p>
            </div>
            <div className="text-center group">
              <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center text-brand-gold mx-auto mb-6 group-hover:bg-brand-gold group-hover:text-white transition-all">
                <ShieldCheck size={28} />
              </div>
              <h3 className="font-serif text-xl font-bold mb-3">Trusted</h3>
              <p className="text-gray-400 text-sm leading-relaxed">Building lasting relationships through integrity and results.</p>
            </div>
            <div className="text-center group">
              <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center text-brand-gold mx-auto mb-6 group-hover:bg-brand-gold group-hover:text-white transition-all">
                <TrendingUp size={28} />
              </div>
              <h3 className="font-serif text-xl font-bold mb-3">Progressive</h3>
              <p className="text-gray-400 text-sm leading-relaxed">Forward-thinking strategies for a changing industry.</p>
            </div>
            <div className="text-center group">
              <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center text-brand-gold mx-auto mb-6 group-hover:bg-brand-gold group-hover:text-white transition-all">
                <Handshake size={28} />
              </div>
              <h3 className="font-serif text-xl font-bold mb-3">Authentic</h3>
              <p className="text-gray-400 text-sm leading-relaxed">Genuine partnership rooted in shared success.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 text-center px-6 bg-brand-cream">
        <h2 className="font-serif text-3xl md:text-4xl font-bold text-brand-dark mb-6">Ready to Work Together?</h2>
        <p className="text-brand-gray text-xl mb-10 max-w-2xl mx-auto">
          Learn how Parkway can help accelerate your business growth.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link
            to="/contact"
            className="bg-brand-gold hover:bg-brand-gold/90 text-white px-8 py-4 rounded-full font-bold transition-all flex items-center justify-center gap-2"
          >
            Start Assessment <ArrowRight size={20} />
          </Link>
          <Link
            to="/contact"
            className="bg-transparent border-2 border-brand-dark text-brand-dark hover:bg-brand-dark hover:text-white px-8 py-4 rounded-full font-bold transition-all"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </div>
  );
};

export default About;