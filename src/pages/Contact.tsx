import React, { useState } from "react";
import { Phone, Mail, MapPin, Linkedin, ArrowRight } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { PageHero } from "@/components/PageHero";

const Contact = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", company: "", phone: "", service: "", message: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: "✓ Message sent!",
        description: "Drew will be in touch within 1 business day.",
        className: "bg-brand-black text-white border-l-4 border-brand-gold shadow-[0_10px_40px_rgba(0,0,0,0.3)]",
      });
      setFormData({ name: "", email: "", company: "", phone: "", service: "", message: "" });
    }, 800);
  };

  return (
    <div className="animate-fade-in">
      <PageHero 
        label="Get in Touch"
        title="Let's Connect"
        description="Ready to explore how Parkway can help your business grow? We would love to hear from you."
        imageUrl="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1600&q=80"
      />
      
      <section className="py-24 px-8 bg-brand-cream">
        <div className="max-w-[1240px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.3fr] gap-20 items-start">
            
            {/* Left Side Info */}
            <div>
              <div className="mb-10">
                <h3 className="font-serif text-[1.6rem] mb-3 tracking-[-0.3px]">Get in Touch</h3>
                <p className="text-[15px] text-brand-gray leading-[1.8]">
                  Whether you are looking for consulting services, investment partnership, or sales advisory, we are here to help. No obligation — just a conversation.
                </p>
              </div>
              
              <div className="space-y-7">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 bg-brand-cream border border-brand-border rounded-full flex items-center justify-center shrink-0">
                    <Phone size={18} className="text-brand-gold" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold tracking-[2px] uppercase text-brand-grayLight mb-[3px]">Phone</p>
                    <a href="tel:14167221854" className="text-[15px] text-brand-black font-medium hover:text-brand-gold transition-colors">1-416-722-1854</a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 bg-brand-cream border border-brand-border rounded-full flex items-center justify-center shrink-0">
                    <Mail size={18} className="text-brand-gold" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold tracking-[2px] uppercase text-brand-grayLight mb-[3px]">Email</p>
                    <a href="mailto:drew@parkwayfoodgroup.com" className="text-[15px] text-brand-black font-medium hover:text-brand-gold transition-colors break-all">drew@parkwayfoodgroup.com</a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 bg-brand-cream border border-brand-border rounded-full flex items-center justify-center shrink-0">
                    <MapPin size={18} className="text-brand-gold" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold tracking-[2px] uppercase text-brand-grayLight mb-[3px]">Location</p>
                    <span className="text-[15px] text-brand-black font-medium">Toronto, Ontario, Canada</span>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 bg-brand-cream border border-brand-border rounded-full flex items-center justify-center shrink-0">
                    <Linkedin size={18} className="text-brand-gold fill-current" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold tracking-[2px] uppercase text-brand-grayLight mb-[3px]">LinkedIn</p>
                    <a href="https://www.linkedin.com/in/andrewhrankin/" target="_blank" rel="noreferrer" className="text-[15px] text-brand-black font-medium hover:text-brand-gold transition-colors">Connect with Drew Rankin</a>
                  </div>
                </div>
              </div>

              <div className="bg-brand-cream border border-brand-border rounded-xl p-8 mt-12">
                <div className="w-16 h-16 rounded-full bg-brand-gold flex items-center justify-center font-serif text-[1.6rem] font-bold text-white mb-5">
                  DR
                </div>
                <h4 className="font-serif text-[1.15rem] mb-1">Drew Rankin</h4>
                <p className="text-[11px] font-bold tracking-[2px] uppercase text-brand-gold mb-3">Founder & Managing Partner</p>
                <p className="text-[14px] text-brand-gray leading-[1.7] mb-6">
                  Schedule a 30-minute consultation to discuss your business needs and explore how Parkway can help you grow.
                </p>
                <a href="mailto:drew@parkwayfoodgroup.com" className="inline-flex items-center gap-2 bg-brand-gold hover:bg-brand-goldDark text-white px-5 py-2.5 rounded font-bold text-[12px] tracking-[0.8px] uppercase transition-colors">
                  <ArrowRight size={16} /> Email Drew
                </a>
              </div>
            </div>

            {/* Right Side Form */}
            <div className="bg-white border border-brand-border p-12">
              <h3 className="font-serif text-[1.6rem] mb-8 tracking-[-0.3px]">Send a Message</h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[12px] font-bold tracking-[1.5px] uppercase text-brand-black mb-2">Name <span className="text-brand-gold">*</span></label>
                    <input type="text" name="name" value={formData.name} onChange={handleChange} required placeholder="Your full name" 
                      className="w-full px-4 py-3.5 border-[1.5px] border-brand-border rounded-md font-sans text-[15px] bg-white focus:border-brand-gold focus:ring-[3px] focus:ring-brand-gold/10 outline-none transition-all" />
                  </div>
                  <div>
                    <label className="block text-[12px] font-bold tracking-[1.5px] uppercase text-brand-black mb-2">Email <span className="text-brand-gold">*</span></label>
                    <input type="email" name="email" value={formData.email} onChange={handleChange} required placeholder="your@email.com" 
                      className="w-full px-4 py-3.5 border-[1.5px] border-brand-border rounded-md font-sans text-[15px] bg-white focus:border-brand-gold focus:ring-[3px] focus:ring-brand-gold/10 outline-none transition-all" />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[12px] font-bold tracking-[1.5px] uppercase text-brand-black mb-2">Company</label>
                    <input type="text" name="company" value={formData.company} onChange={handleChange} placeholder="Your company name" 
                      className="w-full px-4 py-3.5 border-[1.5px] border-brand-border rounded-md font-sans text-[15px] bg-white focus:border-brand-gold focus:ring-[3px] focus:ring-brand-gold/10 outline-none transition-all" />
                  </div>
                  <div>
                    <label className="block text-[12px] font-bold tracking-[1.5px] uppercase text-brand-black mb-2">Phone</label>
                    <input type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="+1 (000) 000-0000" 
                      className="w-full px-4 py-3.5 border-[1.5px] border-brand-border rounded-md font-sans text-[15px] bg-white focus:border-brand-gold focus:ring-[3px] focus:ring-brand-gold/10 outline-none transition-all" />
                  </div>
                </div>
                <div>
                  <label className="block text-[12px] font-bold tracking-[1.5px] uppercase text-brand-black mb-2">How Can We Help? <span className="text-brand-gold">*</span></label>
                  <select name="service" value={formData.service} onChange={handleChange} required
                    className="w-full px-4 py-3.5 border-[1.5px] border-brand-border rounded-md font-sans text-[15px] bg-white focus:border-brand-gold focus:ring-[3px] focus:ring-brand-gold/10 outline-none transition-all appearance-none"
                  >
                    <option value="">Select a service...</option>
                    <option value="capco">Parkway Capco — Investment Partnership</option>
                    <option value="sales">Parkway Food Sales — Sales Brokerage</option>
                    <option value="advisors">Parkway Advisors — Management Consulting</option>
                    <option value="assessment">Business Assessment</option>
                    <option value="general">General Inquiry</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[12px] font-bold tracking-[1.5px] uppercase text-brand-black mb-2">Message <span className="text-brand-gold">*</span></label>
                  <textarea name="message" value={formData.message} onChange={handleChange} required placeholder="Tell us about your business, your goals, and how we can help..." 
                    className="w-full px-4 py-3.5 border-[1.5px] border-brand-border rounded-md font-sans text-[15px] bg-white focus:border-brand-gold focus:ring-[3px] focus:ring-brand-gold/10 outline-none transition-all min-h-[130px] resize-y leading-[1.6]" />
                </div>
                <div>
                  <button type="submit" disabled={isSubmitting} className="w-full bg-brand-gold hover:bg-brand-goldDark text-white px-7 py-4 rounded-md font-bold text-[13px] tracking-[1px] uppercase transition-colors inline-block text-center mt-2 disabled:opacity-75">
                    {isSubmitting ? "Sending..." : "Send Message →"}
                  </button>
                  <p className="text-[13px] text-brand-grayLight mt-2 text-center">We typically respond within 1 business day.</p>
                </div>
              </form>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;