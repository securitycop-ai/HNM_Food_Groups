import React, { useEffect } from "react";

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

export const AIWidget = () => {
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

    // 2. Inject CSS into the widget's Shadow DOM to hide "Powered by ElevenLabs"
    const hideElevenLabsBranding = () => {
      const widget = document.querySelector("elevenlabs-convai");
      if (widget && widget.shadowRoot) {
        if (widget.shadowRoot.getElementById("arivu-branding-override")) return;
        
        const style = document.createElement("style");
        style.id = "arivu-branding-override";
        style.innerHTML = `
          /* Target and hide ElevenLabs logos, links, and branding text */
          a[href*="elevenlabs"], 
          [class*="brand"], 
          [class*="Brand"],
          [class*="powered-by"] {
            display: none !important;
            opacity: 0 !important;
            pointer-events: none !important;
            visibility: hidden !important;
          }
        `;
        widget.shadowRoot.appendChild(style);
      }
    };

    // Attempt to hide branding repeatedly as the widget initializes its DOM
    const interval = setInterval(hideElevenLabsBranding, 300);
    
    // Stop checking after 10 seconds (widget should be fully loaded)
    setTimeout(() => clearInterval(interval), 10000);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {/* ElevenLabs Conversational Agent */}
      <elevenlabs-convai agent-id="agent_1401kq5edj19eq9vk4nkzf9greng"></elevenlabs-convai>

      {/* ArivuLabs.ai Branding Badge */}
      <div className="fixed bottom-[105px] right-6 z-[9998] animate-fade-in pointer-events-none">
        <a 
          href="https://arivulabs.ai"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 bg-brand-dark/95 backdrop-blur-md text-brand-gold text-[9px] font-bold tracking-[1.5px] uppercase px-3 py-1.5 rounded-full border border-brand-gold/30 shadow-[0_4px_20px_rgba(0,0,0,0.3)] pointer-events-auto hover:bg-brand-black hover:border-brand-gold/60 transition-all cursor-pointer"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-brand-gold animate-pulse"></span>
          Powered by ArivuLabs.ai
        </a>
      </div>
    </>
  );
};