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
          
          link.style.cssText = `
            display: inline-block !important;
            color: #8c8c8c !important;
            font-size: 13px !important;
            text-decoration: none !important;
            font-family: sans-serif !important;
            opacity: 1 !important;
            visibility: visible !important;
            pointer-events: auto !important;
          `;
          
          const desiredHTML = 'Powered by <span style="text-decoration: underline;">ArivuLabs</span>';
          if (link.innerHTML !== desiredHTML) {
            link.innerHTML = desiredHTML;
          }
        }
      });

      // Eradicate any extra "Powered by" text nodes floating around OUTSIDE our link
      const walk = (node: Node) => {
        // Do not touch text inside our newly created ArivuLabs link
        if (node.parentElement && node.parentElement.closest('a[data-arivu="true"]')) {
          return;
        }

        if (node.nodeType === 3 && node.nodeValue) { // If it's a text node
          if (node.nodeValue.toLowerCase().includes("powered by")) {
            node.nodeValue = ""; // Wipe the text
          }
        } else if (node.nodeType === 1) { // If it's an element
          const el = node as HTMLElement;
          // If it's a standalone span saying "Powered by", hide it
          if (el.tagName === 'SPAN' && el.textContent?.toLowerCase().trim() === 'powered by') {
            el.style.display = 'none';
          }
          // Continue walking down the tree
          Array.from(node.childNodes).forEach(walk);
        }
      };
      
      walk(widget.shadowRoot);
    };

    // Run interval fast enough to catch it as soon as it renders
    const interval = setInterval(modifyElevenLabsBranding, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <elevenlabs-convai agent-id="agent_1401kq5edj19eq9vk4nkzf9greng"></elevenlabs-convai>
  );
};