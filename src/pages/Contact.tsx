import React, { useState } from "react";
import { MapPin, Phone, Mail, Linkedin, Calendar, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate network request
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: "Message Sent Successfully!",
        description: "Thank you for reaching out. We will get back to you shortly.",
        duration: 5000,
      });
      setFormData({ name: "", email: "", company: "", phone: "", message: "" });
    }, 1000);
  };

  return (
    <div className="animate-fade-in bg-brand-cream min-h-screen pb-24">
      {/* Hero */}
      <section className="bg-brand-dark pt-32 pb-24 px-6 relative">
        <div className="max-w-[1000px] mx-auto text-center relative z-10">
          <h1 className="font-serif text-5xl md:text-7xl font-bold text-brand-gold uppercase tracking-tight mb-8">
            Let's Connect
          </h1>
          <p className="text-white text-xl md:text-2xl leading-relaxed max-w-3xl mx-auto font-light">
            Ready to explore how Parkway can help your business grow? We would love to hear from you.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="max-w-[1200px] mx-auto px-6 -mt-10 relative z-10">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 flex flex-col lg:flex-row">
          
          {/* Left Column: Info */}
          <div className="lg:w-1/3 bg-brand-cream/50 p-10 md:p-14 border-r border-gray-100">
            <h2 className="font-serif text-2xl font-bold text-brand-dark mb-6">Get in Touch</h2>
            <p className="text-brand-gray mb-10 leading-relaxed">
              Whether you are looking for consulting services, investment partnership, or sales advisory, we are here to help.
            </p>
            
            <div className="space-y-6 mb-12">
              <a href="tel:1-416-722-1854" className="flex items-center gap-4 text-brand-dark hover:text-brand-gold transition-colors group">
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                  <Phone size={18} className="text-brand-gold" />
                </div>
                <span className="font-medium">1-416-722-1854</span>
              </a>
              <a href="mailto:drew@parkwayfoodgroup.com" className="flex items-center gap-4 text-brand-dark hover:text-brand-gold transition-colors group">
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                  <Mail size={18} className="text-brand-gold" />
                </div>
                <span className="font-medium break-all">drew@parkwayfoodgroup.com</span>
              </a>
              <div className="flex items-center gap-4 text-brand-dark group">
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                  <MapPin size={18} className="text-brand-gold" />
                </div>
                <span className="font-medium">Toronto, Ontario, Canada</span>
              </div>
              <a href="#" className="flex items-center gap-4 text-brand-dark hover:text-brand-gold transition-colors group">
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                  <Linkedin size={18} className="text-brand-gold" />
                </div>
                <span className="font-medium">Connect with Drew Rankin</span>
              </a>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-brand-dark rounded-full flex items-center justify-center text-white font-serif font-bold text-lg">
                  DR
                </div>
                <div>
                  <h4 className="font-bold text-brand-dark">Drew Rankin</h4>
                  <p className="text-xs text-brand-gold uppercase tracking-wider font-semibold">Founder & Managing Partner</p>
                </div>
              </div>
              <p className="text-sm text-brand-gray mb-4">
                Schedule a 30-minute consultation to discuss your business needs.
              </p>
              <button className="w-full py-2.5 rounded-lg border-2 border-brand-dark text-brand-dark font-bold hover:bg-brand-dark hover:text-white transition-colors flex items-center justify-center gap-2 text-sm">
                <Calendar size={16} /> Schedule Consultation
              </button>
            </div>
          </div>

          {/* Right Column: Form */}
          <div className="lg:w-2/3 p-10 md:p-14">
            <h2 className="font-serif text-3xl font-bold text-brand-dark mb-8">Send a Message</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-semibold text-brand-dark">Full Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20 transition-all outline-none bg-gray-50/50"
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-semibold text-brand-dark">Email Address *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20 transition-all outline-none bg-gray-50/50"
                    placeholder="john@example.com"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="company" className="text-sm font-semibold text-brand-dark">Company</label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20 transition-all outline-none bg-gray-50/50"
                    placeholder="Your Company"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="phone" className="text-sm font-semibold text-brand-dark">Phone Number</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20 transition-all outline-none bg-gray-50/50"
                    placeholder="(123) 456-7890"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-semibold text-brand-dark">Message *</label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20 transition-all outline-none resize-none bg-gray-50/50"
                  placeholder="How can we help you?"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full md:w-auto bg-brand-gold hover:bg-brand-gold/90 text-white px-10 py-4 rounded-lg font-bold transition-all flex items-center justify-center gap-2 disabled:opacity-70"
              >
                {isSubmitting ? "Sending..." : "Send Message"} <Send size={18} />
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;