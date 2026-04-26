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
    <elevenlabs-convai agent-id="agent_1401kq5edj19eq9vk4nkzf9greng"></elevenlabs-convai>
  );
};