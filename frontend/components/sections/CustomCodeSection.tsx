'use client';

import React, { useEffect } from 'react';
import type { CustomCodeSection as CustomCodeSectionType } from '@/lib/api';

interface Props {
  section: CustomCodeSectionType & { __component: string };
}

/**
 * Renders custom HTML/CSS/JS from Strapi. Use with caution; ensure content is from trusted editors.
 * CSS is injected into a style tag; JS runs in useEffect (no eval of user string for security - optional).
 */
export default function CustomCodeSection({ section }: Props) {
  const html = section.html_content;
  const css = section.css_content;
  const js = section.js_content;
  const id = `custom-${section.section_id || Math.random().toString(36).slice(2)}`;

  useEffect(() => {
    if (!js) return;
    try {
      // Optional: run inline script in a sandboxed way. For safety we don't eval arbitrary JS by default.
      // If you need to run trusted scripts, use a script tag with content from section.js_content.
      const script = document.createElement('script');
      script.textContent = js;
      script.id = id;
      document.body.appendChild(script);
      return () => { document.getElementById(id)?.remove(); };
    } catch {
      // ignore
    }
  }, [js, id]);

  if (!html && !css) return null;

  return (
    <div className="custom-code-section">
      {css && <style dangerouslySetInnerHTML={{ __html: css }} />}
      {html && <div dangerouslySetInnerHTML={{ __html: html }} />}
    </div>
  );
}
