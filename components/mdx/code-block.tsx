"use client";

import { useRef, useState, type ComponentPropsWithoutRef } from "react";

type CodeBlockProps = ComponentPropsWithoutRef<"pre">;

export function CodeBlock({ children, ...props }: CodeBlockProps) {
  const preRef = useRef<HTMLPreElement>(null);
  const [copied, setCopied] = useState(false);
  const [failed, setFailed] = useState(false);

  async function copyCode() {
    const text = preRef.current?.textContent ?? "";
    try {
      await navigator.clipboard.writeText(text.replace(/\n$/, ""));
      setCopied(true);
      setFailed(false);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setFailed(true);
      setCopied(false);
    }
  }

  return (
    <div className="code-frame">
      <button type="button" className="copy-button" onClick={copyCode}>
        {copied ? "Copiado" : failed ? "No se pudo copiar" : "Copiar"}
      </button>
      <span className="sr-only" role="status" aria-live="polite">
        {copied ? "Código copiado al portapapeles." : ""}
      </span>
      <pre ref={preRef} tabIndex={0} {...props}>
        {children}
      </pre>
    </div>
  );
}
