import React, { useState } from "react";
import { Phone, Mail, MapPin, Linkedin } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { PageHero } from "@/components/PageHero";

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({ name: "", email: "", company: "", phone: "", message: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "✓ Message sent!",
      description: "We'll be in touch soon.",
      className: "bg-brand-dark text-white border-l-4 border-brand-gold",
    });
    setFormData({ name: "", email: "", company: "", phone: "", message: "" });
  };

  return (
    <div className="animate-fade-in">
      <PageHero 
        label="Contact"
        title="Let's Connect"
        description="Ready to explore how Parkway can help your business grow? We would love to hear from you."
      />
      
      <section className="py-20 px-8 bg-brand-cream">
        <div className="max-w-[1200px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mt-12">
            
            {/* Left Side Info */}
            <div>
              <h3 className="font-serif text-[1.6rem] mb-3">Get in Touch</h3>
              <p className="text-[15px] text-brand-gray leading-[1.7] mb-8">
                Whether you are looking for consulting services, investment partnership, or sales advisory, we are here to help.
              </p>
              
              <div className="space-y-5">
                <div className="flex items-center gap-3">
                  <div className="w-[42px] h-[42px] bg-brand-cream rounded-full flex items-center justify-center shrink-0 border border-[#e8e4de]">
                    <Phone size={18} className="text-brand-gold" />
                  </div>
                  <div>
                    <p className="text-[13px] text-brand-gray uppercase tracking-[0.5px] font-bold mb-0.5">Phone</p>
                    <a href="tel:14167221854" className="text-[15px] text-brand-dark font-medium hover:text-brand-gold transition-colors">1-416-722-1854</a>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-[42px] h-[42px] bg-brand-cream rounded-full flex items-center justify-center shrink-0 border border-[#e8e4de]">
                    <Mail size={18} className="text-brand-gold" />
                  </div>
                  <div>
                    <p className="text-[13px] text-brand-gray uppercase tracking-[0.5px] font-bold mb-0.5">Email</p>
                    <a href="mailto:drew@parkwayfoodgroup.com" className="text-[15px] text-brand-dark font-medium hover:text-brand-gold transition-colors break-all">drew@parkwayfoodgroup.com</a>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-[42px] h-[42px] bg-brand-cream rounded-full flex items-center justify-center shrink-0 border border-[#e8e4de]">
                    <MapPin size={18} className="text-brand-gold" />
                  </div>
                  <div>
                    <p className="text-[13px] text-brand-gray uppercase tracking-[0.5px] font-bold mb-0.5">Location</p>
                    <span className="text-[15px] text-brand-dark font-medium">Toronto, Ontario, Canada</span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-[42px] h-[42px] bg-brand-cream rounded-full flex items-center justify-center shrink-0 border border-[#e8e4de]">
                    <Linkedin size={18} className="text-brand-gold" fill="currentColor" />
                  </div>
                  <div>
                    <p className="text-[13px] text-brand-gray uppercase tracking-[0.5px] font-bold mb-0.5">LinkedIn</p>
                    <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="text-[15px] text-brand-dark font-medium hover:text-brand-gold transition-colors">Connect with Drew Rankin</a>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-[16px] p-8 mt-8 shadow-[0_2px_15px_rgba(0,0,0,0.04)]">
                <div className="w-[60px] h-[60px] rounded-full bg-brand-gold flex items-center justify-center font-serif text-[1.3rem] text-white mb-4">
                  DR
                </div>
                <h4 className="text-[1.1rem] font-bold mb-1">Drew Rankin</h4>
                <p className="text-[13px] text-brand-gold font-bold tracking-[0.5px] uppercase mb-3">Founder & Managing Partner</p>
                <p className="text-[14px] text-brand-gray leading-[1.6] mb-5">
                  Schedule a 30-minute consultation to discuss your business needs and explore how we can help.
                </p>
                <button className="bg-brand-gold hover:bg-brand-goldDark text-white px-5 py-2.5 rounded font-bold text-[13px] tracking-[0.5px] uppercase transition-colors">
                  Schedule a Consultation
                </button>
              </div>
            </div>

            {/* Right Side Form */}
            <div>
              <h3 className="font-serif text-[1.6rem] mb-6">Send a Message</h3>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[13px] font-bold tracking-[0.5px] uppercase text-brand-dark mb-1.5">Name *</label>
                    <input type="text" name="name" value={formData.name} onChange={handleChange} required placeholder="Your full name" 
                      className="w-full p-3 border-[1.5px] border-[#ddd] rounded-lg font-sans text-[15px] bg-white focus:border-brand-gold outline-none transition-colors" />
                  </div>
                  <div>
                    <label className="block text-[13px] font-bold tracking-[0.5px] uppercase text-brand-dark mb-1.5">Email *</label>
                    <input type="email" name="email" value={formData.email} onChange={handleChange} required placeholder="your@email.com" 
                      className="w-full p-3 border-[1.5px] border-[#ddd] rounded-lg font-sans text-[15px] bg-white focus:border-brand-gold outline-none transition-colors" />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[13px] font-bold tracking-[0.5px] uppercase text-brand-dark mb-1.5">Company</label>
                    <input type="text" name="company" value={formData.company} onChange={handleChange} placeholder="Your company name" 
                      className="w-full p-3 border-[1.5px] border-[#ddd] rounded-lg font-sans text-[15px] bg-white focus:border-brand-gold outline-none transition-colors" />
                  </div>
                  <div>
                    <label className="block text-[13px] font-bold tracking-[0.5px] uppercase text-brand-dark mb-1.5">Phone</label>
                    <input type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="+1 (000) 000-0000" 
                      className="w-full p-3 border-[1.5px] border-[#ddd] rounded-lg font-sans text-[15px] bg-white focus:border-brand-gold outline-none transition-colors" />
                  </div>
                </div>
                <div>
                  <label className="block text-[13px] font-bold tracking-[0.5px] uppercase text-brand-dark mb-1.5">Message *</label>
                  <textarea name="message" value={formData.message} onChange={handleChange} required placeholder="Tell us about your business and how we can help..." 
                    className="w-full p-3 border-[1.5px] border-[#ddd] rounded-lg font-sans text-[15px] bg-white focus:border-brand-gold outline-none transition-colors min-h-[130px] resize-y" />
                </div>
                <button type="submit" className="w-full bg-brand-gold hover:bg-brand-goldDark text-white px-7 py-3.5 rounded font-bold text-[14px] tracking-[0.5px] uppercase transition-colors inline-block text-center mt-2">
                  Send Message →
                </button>
              </form>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;