import React, { useEffect } from "react";

// Tell TypeScript about the custom ElevenLabs element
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
    // Dynamically inject the ElevenLabs widget script if it doesn't exist
    const scriptId = "elevenlabs-convai-script";
    if (!document.getElementById(scriptId)) {
      const script = document.createElement("script");
      script.id = scriptId;
      script.src = "https://unpkg.com/@elevenlabs/convai-widget-embed";
      script.async = true;
      script.type = "text/javascript";
      document.body.appendChild(script);
    }
  }, []);

  return (
    <>
      {/* ElevenLabs Conversational Agent */}
      <elevenlabs-convai agent-id="agent_1401kq5edj19eq9vk4nkzf9greng"></elevenlabs-convai>

      {/* ArivuLabs.ai Branding Badge */}
      <div className="fixed bottom-[105px] right-6 z-[9998] animate-fade-in pointer-events-none">
        <a 
          href="#"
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