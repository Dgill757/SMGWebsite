
import React, { useRef, useLayoutEffect } from 'react';

interface RawHtmlBlockProps {
  html: string;
  className?: string;
  id?: string;
}

const RawHtmlBlock: React.FC<RawHtmlBlockProps> = ({ html, className = '', id = '' }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  // A layout effect, not a plain effect: the HTML must be in the page before the browser paints.
  // Filled after the first paint, a long article body would push everything below it down the screen.
  useLayoutEffect(() => {
    if (containerRef.current) {
      // Clear any existing content
      containerRef.current.innerHTML = '';
      
      // Parse and insert HTML
      const template = document.createElement('template');
      template.innerHTML = html.trim();
      
      // Append all child nodes
      const fragment = document.createDocumentFragment();
      [...template.content.childNodes].forEach(node => {
        fragment.appendChild(node.cloneNode(true));
      });
      
      containerRef.current.appendChild(fragment);
    }
  }, [html]);

  return <div ref={containerRef} className={className} id={id} />;
};

export default RawHtmlBlock;
