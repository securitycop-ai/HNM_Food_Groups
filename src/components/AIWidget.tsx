import React, { useEffect, useState } from "react";
import { Bot, ChevronDown } from "lucide-react";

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

// You can give me the names and IDs for your 6 agents and I'll update this list!
const AGENTS = [
  { id: "agent_1401kq5edj19eq9vk4nkzf9greng", name: "Default Agent" },
  { id: "agent_placeholder_2", name: "Sales Agent" },
  { id: "agent_placeholder_3", name: "Support Agent" },
  { id: "agent_placeholder_4", name: "Consulting Agent" },
  { id: "agent_placeholder_5", name: "Finance Agent" },
  { id: "agent_placeholder_6", name: "General Agent" },
];

export const AIWidget = () => {
  const [activeAgentId, setActiveAgentId] = useState(AGENTS[0].id);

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

    // 2. Scan the widget's Shadow DOM to update branding
    const modifyElevenLabsBranding = () => {
      const widget = document.querySelector("elevenlabs-convai");
      if (!widget || !widget.shadowRoot) return;

      // Update the link itself
      const links = widget.shadowRoot.querySelectorAll('a');
      links.forEach(link => {
        const href = link.getAttribute('href') || '';
        if (href.includes('elevenlabs') || link.dataset.arivu === "true") {
          link.dataset.arivu = "true";
          link.href = "https://arivulabs.ai";
          link.target = "_blank";
          
          // Style the link itself to have the underline and correct color
          link.style.cssText = `
            display: inline-block !important;
            color: #8c8c8c !important;
            font-size: 13px !important;
            text-decoration: underline !important;
            font-family: sans-serif !important;
            opacity: 1 !important;
            visibility: visible !important;
            pointer-events: auto !important;
          `;
          
          // Only replace "ElevenLabs" with "ArivuLabs". 
          // The widget will provide the "Powered by " natively.
          if (link.innerHTML !== "ArivuLabs") {
            link.innerHTML = "ArivuLabs";
          }
        }
      });
    };

    // Run interval fast enough to catch it as soon as it renders
    const interval = setInterval(modifyElevenLabsBranding, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {/* Floating Agent Switcher */}
      <div className="fixed bottom-6 left-6 z-[200] bg-white border border-brand-border shadow-[0_8px_30px_rgba(0,0,0,0.08)] rounded-full px-4 py-2 flex items-center gap-3 animate-fade-in transition-all hover:shadow-[0_8px_30px_rgba(0,0,0,0.12)]">
        <div className="w-7 h-7 rounded-full bg-brand-gold/15 flex items-center justify-center shrink-0">
          <Bot size={15} className="text-brand-gold" />
        </div>
        
        <div className="relative flex items-center">
          <select 
            value={activeAgentId}
            onChange={(e) => setActiveAgentId(e.target.value)}
            className="appearance-none bg-transparent border-none text-[12px] font-bold tracking-[1px] uppercase text-brand-dark outline-none cursor-pointer pr-6 py-1 z-10 relative"
          >
            {AGENTS.map((agent) => (
              <option key={agent.id} value={agent.id}>
                {agent.name}
              </option>
            ))}
          </select>
          <ChevronDown size={14} className="text-brand-gray absolute right-0 pointer-events-none z-0" />
        </div>
      </div>

      {/* 
        Using key={activeAgentId} forces React to destroy and recreate the widget element 
        whenever you switch agents, ensuring ElevenLabs loads the correct one.
      */}
      <elevenlabs-convai key={activeAgentId} agent-id={activeAgentId}></elevenlabs-convai>
    </>
  );
};