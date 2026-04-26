import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowLeft, CheckCircle2 } from "lucide-react";
import { PageHero } from "@/components/PageHero";

const assessSteps = [
  {
    num: 'Step 1 of 6', title: 'About Your Business', sub: 'Tell us a bit about your food business so we can tailor our recommendations.',
    fields: [
      { type: 'input', id: 'name', label: 'Your Name *', placeholder: 'Full name', required: true },
      { type: 'input', id: 'email', label: 'Email Address *', placeholder: 'your@email.com', required: true },
      { type: 'input', id: 'company', label: 'Company Name *', placeholder: 'Your food company', required: true },
      { type: 'input', id: 'phone', label: 'Phone Number', placeholder: '+1 (000) 000-0000', required: false },
    ]
  },
  {
    num: 'Step 2 of 6', title: 'Business Stage', sub: 'Where is your business in its growth journey?',
    type: 'radio', id: 'stage', options: ['Early Stage — Under $500K revenue', 'Growth Stage — $500K–$2M revenue', 'Scaling — $2M–$10M revenue', 'Established — $10M+ revenue', 'Pre-revenue / Concept Stage']
  },
  {
    num: 'Step 3 of 6', title: 'Your Category', sub: 'Which food categories does your business operate in?',
    type: 'checkbox', id: 'category', options: ['Bakery & Baked Goods', 'Confectionery & Snacks', 'Breads & Rolls', 'Donuts & Pastries', 'Ingredients & Commodities', 'Specialty & Health Foods', 'Foodservice Products', 'Private Label', 'Other']
  },
  {
    num: 'Step 4 of 6', title: 'Primary Challenges', sub: 'What are the biggest challenges facing your business right now?',
    type: 'checkbox', id: 'challenges', options: ['Getting into new retail accounts', 'Scaling production capacity', 'Access to financing or capital', 'Improving margins & profitability', 'Building a sales team', 'Expanding into new markets', 'Managing cash flow', 'M&A — buying or selling', 'Food safety certifications', 'Strategic planning & direction']
  },
  {
    num: 'Step 5 of 6', title: 'Services of Interest', sub: 'Which Parkway services are most relevant to your needs?',
    type: 'radio', id: 'service', options: ['Parkway Capco — Investment & equity partnership', 'Parkway Food Sales — Sales brokerage & retail listings', 'Parkway Advisors — Management consulting & strategy', 'Multiple services — I need a full assessment', 'Not sure yet — I want guidance']
  },
  {
    num: 'Step 6 of 6', title: 'Tell Us More', sub: 'Any additional context that will help us prepare for our conversation.',
    fields: [
      { type: 'textarea', id: 'goals', label: 'What are your top 3 goals for the next 12 months?', placeholder: 'e.g. Get into Loblaws, launch a new product line, raise $1M...' },
      { type: 'input', id: 'revenue', label: 'Current Annual Revenue (optional)', placeholder: 'e.g. $2M', required: false },
      { type: 'input', id: 'timeline', label: 'Ideal Timeline to Engage', placeholder: 'e.g. ASAP, Q2 2026...', required: false },
    ]
  }
];

const Assessment = () => {
  const [step, setStep] = useState(0);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [answers, setAnswers] = useState<Record<string, any>>({
    category: [],
    challenges: []
  });

  const handleTextChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setAnswers({ ...answers, [e.target.name]: e.target.value });
  };

  const handleRadioChange = (id: string, value: string) => {
    setAnswers({ ...answers, [id]: value });
  };

  const handleCheckboxChange = (id: string, value: string) => {
    const current = answers[id] as string[];
    if (current.includes(value)) {
      setAnswers({ ...answers, [id]: current.filter(v => v !== value) });
    } else {
      setAnswers({ ...answers, [id]: [...current, value] });
    }
  };

  const nextStep = () => {
    if (step < assessSteps.length - 1) setStep(step + 1);
    window.scrollTo({ top: 300, behavior: 'smooth' });
  };

  const prevStep = () => {
    if (step > 0) setStep(step - 1);
    window.scrollTo({ top: 300, behavior: 'smooth' });
  };

  const submitForm = () => {
    setIsSubmitted(true);
    window.scrollTo({ top: 300, behavior: 'smooth' });
  };

  const renderStepContent = (s: any) => {
    if (s.fields) {
      return (
        <div className="space-y-5">
          {s.fields.map((f: any) => (
            <div key={f.id} className="space-y-2">
              <label className="block text-[12px] font-bold tracking-[1.5px] uppercase text-brand-black">{f.label}</label>
              {f.type === 'input' ? (
                <input 
                  type="text" name={f.id} placeholder={f.placeholder} required={f.required}
                  value={answers[f.id] || ''} onChange={handleTextChange}
                  className="w-full px-4 py-3.5 border-[1.5px] border-brand-border rounded-md font-sans text-[15px] bg-white focus:border-brand-gold focus:ring-[3px] focus:ring-brand-gold/10 outline-none transition-all"
                />
              ) : (
                <textarea 
                  name={f.id} placeholder={f.placeholder}
                  value={answers[f.id] || ''} onChange={handleTextChange}
                  className="w-full px-4 py-3.5 border-[1.5px] border-brand-border rounded-md font-sans text-[15px] bg-white focus:border-brand-gold focus:ring-[3px] focus:ring-brand-gold/10 outline-none transition-all min-h-[120px] resize-y"
                />
              )}
            </div>
          ))}
        </div>
      );
    }
    if (s.type === 'radio') {
      return (
        <div className="flex flex-col gap-3">
          {s.options.map((o: string, i: number) => (
            <label key={i} className={`flex items-center gap-3.5 px-5 py-4 border-[1.5px] rounded-lg cursor-pointer transition-colors text-[15px] ${answers[s.id] === o ? 'border-brand-gold bg-brand-gold/5' : 'border-brand-border hover:border-brand-gold/50 hover:bg-brand-gold/5'}`}>
              <input type="radio" name={s.id} value={o} checked={answers[s.id] === o} onChange={() => handleRadioChange(s.id, o)} className="w-[18px] h-[18px] accent-brand-gold shrink-0" />
              {o}
            </label>
          ))}
        </div>
      );
    }
    if (s.type === 'checkbox') {
      return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {s.options.map((o: string, i: number) => (
            <label key={i} className={`flex items-start gap-3 px-[18px] py-4 border-[1.5px] rounded-lg cursor-pointer transition-colors text-[14.5px] ${answers[s.id]?.includes(o) ? 'border-brand-gold bg-brand-gold/5' : 'border-brand-border hover:border-brand-gold/50'}`}>
              <input type="checkbox" value={o} checked={answers[s.id]?.includes(o)} onChange={() => handleCheckboxChange(s.id, o)} className="w-[17px] h-[17px] accent-brand-gold shrink-0 mt-0.5" />
              {o}
            </label>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="animate-fade-in bg-brand-cream min-h-screen pb-24">
      <PageHero 
        label="Free Assessment"
        title="Business Assessment"
        description="Answer a few questions about your food business. We'll review your answers and come prepared with tailored insights for your first conversation with Drew."
        imageUrl="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1600&q=80"
      />
      
      <section className="py-24 px-8">
        <div className="max-w-[800px] mx-auto">
          <div className="h-1 bg-brand-border rounded-full mb-12 overflow-hidden">
            <div 
              className="h-full bg-brand-gold rounded-full transition-all duration-500 ease-out" 
              style={{ width: `${isSubmitted ? 100 : ((step + 1) / assessSteps.length * 100)}%` }} 
            />
          </div>

          {!isSubmitted ? (
            <div className="animate-fade-in">
              <p className="text-[12px] font-bold tracking-[2px] uppercase text-brand-gold mb-2">{assessSteps[step].num}</p>
              <h2 className="font-serif text-[1.8rem] mb-2 tracking-[-0.3px]">{assessSteps[step].title}</h2>
              <p className="text-[15px] text-brand-gray mb-10 leading-[1.7]">{assessSteps[step].sub}</p>
              
              {renderStepContent(assessSteps[step])}
              
              <div className="flex justify-between items-center mt-10 pt-8 border-t border-brand-border">
                {step > 0 ? (
                  <button onClick={prevStep} className="inline-flex items-center gap-2 bg-transparent border-[1.5px] border-brand-gold text-brand-gold hover:bg-brand-gold hover:text-white px-5 py-2.5 rounded font-bold text-[12px] tracking-[0.8px] uppercase transition-colors">
                    <ArrowLeft size={16} /> Back
                  </button>
                ) : <div/>}
                
                {step < assessSteps.length - 1 ? (
                  <button onClick={nextStep} className="inline-flex items-center gap-2 bg-brand-gold hover:bg-brand-goldDark text-white px-5 py-2.5 rounded font-bold text-[12px] tracking-[0.8px] uppercase transition-colors">
                    Continue <ArrowRight size={16} />
                  </button>
                ) : (
                  <button onClick={submitForm} className="inline-flex items-center gap-2 bg-brand-gold hover:bg-brand-goldDark text-white px-7 py-3.5 rounded font-bold text-[13px] tracking-[0.8px] uppercase transition-colors">
                    <ArrowRight size={16} /> Submit Assessment
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="text-center py-16 px-8 animate-fade-in">
              <div className="w-20 h-20 rounded-full bg-brand-gold/15 flex items-center justify-center mx-auto mb-8">
                <CheckCircle2 size={36} className="text-brand-gold" />
              </div>
              <h2 className="font-serif text-[2rem] mb-4">Assessment Submitted!</h2>
              <p className="text-[16px] text-brand-gray max-w-[480px] mx-auto mb-10 leading-[1.8]">
                Thank you for taking the time to complete the assessment. Drew will personally review your answers and reach out within 1–2 business days to schedule a discovery call.
              </p>
              <p className="text-[15px] text-brand-gray mb-8">
                In the meantime, feel free to explore our services or connect with Drew directly.
              </p>
              <div className="flex gap-4 justify-center flex-wrap">
                <Link to="/contact" className="inline-flex items-center gap-2 bg-brand-gold hover:bg-brand-goldDark text-white px-7 py-3.5 rounded font-bold text-[13px] tracking-[0.8px] uppercase transition-colors">
                  <ArrowRight size={16} /> Contact Drew
                </Link>
                <Link to="/" className="inline-flex items-center gap-2 bg-transparent border-[1.5px] border-brand-gold hover:bg-brand-gold text-brand-gold hover:text-white px-7 py-3.5 rounded font-bold text-[13px] tracking-[0.8px] uppercase transition-colors">
                  Back to Home
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Assessment;