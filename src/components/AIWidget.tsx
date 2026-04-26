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

    // 2. Scan the widget's Shadow DOM and REPLACE the ElevenLabs branding with ArivuLabs
    const modifyElevenLabsBranding = () => {
      const widget = document.querySelector("elevenlabs-convai");
      if (!widget || !widget.shadowRoot) return;
      
      // Clean up the old aggressive hiding script if it's still lingering in the DOM
      const oldStyle = widget.shadowRoot.getElementById("arivu-css-override");
      if (oldStyle) oldStyle.remove();

      // Find the links pointing to elevenlabs and convert them to ArivuLabs
      const links = widget.shadowRoot.querySelectorAll('a');
      links.forEach(link => {
        const href = link.getAttribute('href') || '';
        // Target the native branding link
        if (href.includes('elevenlabs') || link.dataset.arivu === "true") {
          link.dataset.arivu = "true";
          link.href = "https://arivulabs.ai";
          link.target = "_blank";
          
          // Force styles to exactly match your screenshot (gray text, right-aligned)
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
          
          // Inject the exact HTML structure from the screenshot
          const desiredHTML = 'Powered by <span style="text-decoration: underline;">ArivuLabs</span>';
          if (link.innerHTML !== desiredHTML) {
            link.innerHTML = desiredHTML;
          }
        }
      });

      // Hide standalone "Powered by" text nodes if the widget places them outside the link tag
      const walk = (node: Node) => {
        if (node.nodeType === 3 && node.nodeValue) {
          const text = node.nodeValue.toLowerCase().trim();
          if (text === "powered by" || text === "powered by:") {
            const parent = node.parentElement;
            if (parent && !parent.closest('a[data-arivu="true"]')) {
              parent.style.display = "none";
            }
          }
        } else if (node.nodeType === 1) {
          node.childNodes.forEach(walk);
        }
      };
      walk(widget.shadowRoot);
    };

    // Run interval to ensure it catches the element as soon as the widget renders it
    const interval = setInterval(modifyElevenLabsBranding, 100);
    return () => clearInterval(interval);
  }, []);

  return (
    <elevenlabs-convai agent-id="agent_1401kq5edj19eq9vk4nkzf9greng"></elevenlabs-convai>
  );
};