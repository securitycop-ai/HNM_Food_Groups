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

    // 2. Aggressively scan and remove the gray "Powered by" text inside the widget
    const hideElevenLabsBranding = () => {
      const widget = document.querySelector("elevenlabs-convai");
      if (!widget || !widget.shadowRoot) return;
      
      // Inject CSS fallback to hide their links
      if (!widget.shadowRoot.getElementById("arivu-css-override")) {
        const style = document.createElement("style");
        style.id = "arivu-css-override";
        style.innerHTML = `
          a[href*="elevenlabs"],
          a[href*="elevenlabs.io"] { display: none !important; opacity: 0 !important; pointer-events: none !important; }
        `;
        widget.shadowRoot.appendChild(style);
      }

      // Recursively walk the Shadow DOM to find and destroy the gray text
      const walk = (node: Node) => {
        if (node.nodeType === 3) { // Text node
          if (node.nodeValue && node.nodeValue.toLowerCase().includes("powered by")) {
            const parent = node.parentElement;
            if (parent && parent.tagName !== 'STYLE' && parent.tagName !== 'SCRIPT') {
              // Hide the text
              parent.style.display = "none";
              parent.style.opacity = "0";
              parent.style.visibility = "hidden";
              
              // If it's wrapped in a link or a container, hide that too
              if (parent.parentElement && (parent.parentElement.tagName === 'A' || parent.parentElement.tagName === 'DIV')) {
                  parent.parentElement.style.display = "none";
              }
            }
          }
        } else if (node.nodeType === 1) { // Element node
          const el = node as HTMLElement;
          if (el.tagName === 'A' && el.getAttribute('href')?.includes('elevenlabs')) {
              el.style.display = 'none';
          }
          node.childNodes.forEach(walk);
        }
      };

      walk(widget.shadowRoot);
    };

    // Run this continuously so that when the popup is clicked/opened, the gray text is instantly hidden
    const interval = setInterval(hideElevenLabsBranding, 250);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {/* ElevenLabs Conversational Agent */}
      <elevenlabs-convai agent-id="agent_1401kq5edj19eq9vk4nkzf9greng"></elevenlabs-convai>

      {/* ArivuLabs.ai Branding Badge - Moved to Bottom Left to prevent overlap */}
      <div className="fixed bottom-6 left-6 z-[9998] animate-fade-in pointer-events-none">
        <a 
          href="https://arivulabs.ai"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center bg-brand-dark/95 backdrop-blur-md text-brand-gold text-[10px] font-bold tracking-[1.5px] uppercase px-5 py-2.5 rounded-full border border-brand-gold/30 shadow-[0_4px_20px_rgba(0,0,0,0.3)] pointer-events-auto hover:bg-brand-black hover:border-brand-gold/60 transition-all cursor-pointer"
        >
          Powered by ArivuLabs.ai
        </a>
      </div>
    </>
  );
};