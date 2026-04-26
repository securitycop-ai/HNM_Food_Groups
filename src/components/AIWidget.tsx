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
          a[href*="elevenlabs.io"],
          [part="powered-by"] { display: none !important; opacity: 0 !important; pointer-events: none !important; }
        `;
        widget.shadowRoot.appendChild(style);
      }

      // Recursively walk the Shadow DOM to find and destroy the gray text
      const walk = (node: Node) => {
        if (node.nodeType === 3) { // Text node
          if (node.nodeValue && node.nodeValue.toLowerCase().includes("powered by")) {
            const parent = node.parentElement;
            if (parent && parent.tagName !== 'STYLE' && parent.tagName !== 'SCRIPT') {
              parent.style.display = "none";
              parent.style.opacity = "0";
              parent.style.visibility = "hidden";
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

    const interval = setInterval(hideElevenLabsBranding, 250);
    return () => clearInterval(interval);
  }, []);

  return (
    <elevenlabs-convai agent-id="agent_1401kq5edj19eq9vk4nkzf9greng"></elevenlabs-convai>
  );
};