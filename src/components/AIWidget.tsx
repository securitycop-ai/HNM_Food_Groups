import React, { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";
import ElevenLabsLogo from "../assets/elevenlabs-logo.png";

declare global {
  namespace JSX {
    interface IntrinsicElements {
      "elevenlabs-convai": React.DetailedHTMLProps<
        React.HTMLAttributes<HTMLElement>,
        HTMLElement
      > & {
        "agent-id": string;
      };
    }
  }
}

// Grouping agents into Inbound and Outbound categories
const AGENT_GROUPS = [
  {
    label: "Inbound Agents",
    agents: [
      { id: "agent_1401kq5edj19eq9vk4nkzf9greng", name: "Talk to Drew - Website Greeter & Qualifier" },
      { id: "agent_2001kq5f25qyeccak1sh01zdcw5d", name: "Business Assessment Intake" },
      { id: "agent_4201kq5jdgtben1v8cmccvmjs9ng", name: "Investor & Founder Enquiry (Capco)" },
    ]
  },
  {
    label: "Outbound Agents",
    agents: [
      { id: "agent_3101kq5jjnesfxnrbvya0p4g2ej1", name: "Lead Follow-Up - OB 1" },
      { id: "agent_0401kq61b1t1e1y8m156y9sn73qz", name: "COLD MANUFACTURER OUTREACH - OB - 2" },
      { id: "agent_4801kq61nyaves7t2a5ens16akas", name: "PORTFOLIO & CLIENT CHECK-IN - OB - 3" },
      { id: "agent_6101kq61z208e1988vzx428xnqj8", name: "RE-ENGAGEMENT (DORMANT LEADS) - OB - 4" },
    ]
  }
];

export const AIWidget = () => {
  // Set default to the first agent in the first group
  const [activeAgentId, setActiveAgentId] = useState(AGENT_GROUPS[0].agents[0].id);

  useEffect(() => {
    // 1. Dynamically inject the ElevenLabs widget script
    const scriptId = "elevenlabs-convai-script";
    if (!document.getElementById(scriptId)) {
      const script = document.createElement("script");
      script.id = scriptId;
      script.src = "https://unpkg.com/@elevenlabs/convai-widget-embed";
      script.async = true;
      script.type = "text/javascript";
      document.body.appendChild(script);
    }

    // 2. Scan the widget's Shadow DOM to completely hide the branding
    const hideBranding = () => {
      const widget = document.querySelector("elevenlabs-convai");
      if (!widget || !widget.shadowRoot) return;

      const links = widget.shadowRoot.querySelectorAll('a');
      links.forEach(link => {
        const href = link.getAttribute('href') || '';
        
        // Find the ElevenLabs link
        if (href.includes('elevenlabs')) {
          link.style.display = 'none';
          
          // Also hide the parent container to get rid of the "Powered by" text
          const parent = link.parentElement;
          if (parent) {
            parent.style.display = 'none';
          }
        }
      });
    };

    // Run interval to catch it when it renders and if it re-renders
    const interval = setInterval(hideBranding, 100);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {/* Floating Agent Switcher */}
      <div className="fixed bottom-6 left-6 z-[200] bg-white border border-brand-border shadow-[0_8px_30px_rgba(0,0,0,0.08)] rounded-full pl-2 pr-4 py-2 flex items-center gap-2 animate-fade-in transition-all hover:shadow-[0_8px_30px_rgba(0,0,0,0.12)]">
        <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0">
          <img src={ElevenLabsLogo} alt="AI Agents" className="w-6 h-6 object-contain" />
        </div>
        
        <div className="relative flex items-center">
          <select 
            value={activeAgentId}
            onChange={(e) => setActiveAgentId(e.target.value)}
            className="appearance-none bg-transparent border-none text-[12px] font-bold tracking-[1px] uppercase text-brand-dark outline-none cursor-pointer pr-6 py-1 z-10 relative max-w-[200px] sm:max-w-[280px] truncate"
          >
            {AGENT_GROUPS.map((group) => (
              <optgroup key={group.label} label={group.label} className="font-bold text-brand-gray bg-brand-cream/50 uppercase tracking-[1px]">
                {group.agents.map((agent) => (
                  <option key={agent.id} value={agent.id} className="font-medium text-brand-dark normal-case tracking-normal py-1">
                    {agent.name}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
          <ChevronDown size={14} className="text-brand-gray absolute right-0 pointer-events-none z-0" />
        </div>
      </div>

      {/* 
        Using key={activeAgentId} forces React to destroy and recreate the widget element 
        whenever you switch agents, ensuring the widget loads the correct one.
      */}
      <elevenlabs-convai key={activeAgentId} agent-id={activeAgentId}></elevenlabs-convai>
    </>
  );
};