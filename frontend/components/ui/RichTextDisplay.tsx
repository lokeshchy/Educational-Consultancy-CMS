import React from 'react';
import ReactMarkdown from 'react-markdown';

interface RichTextDisplayProps {
  content: string;
  className?: string;
}

/**
 * Renders Strapi rich text (Markdown) safely. For full Strapi blocks/HTML you may extend with remark/rehype.
 */
export default function RichTextDisplay({ content, className = '' }: RichTextDisplayProps) {
  if (!content) return null;
  return (
    <div className={`prose prose-gray max-w-none ${className}`}>
      <ReactMarkdown>{content}</ReactMarkdown>
    </div>
  );
}
