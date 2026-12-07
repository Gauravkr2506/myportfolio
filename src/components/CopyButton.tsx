import { useState } from "react";

const labels = { idle: "Copy", copied: "Copied", failed: "Copy failed" };

export function CopyButton({ text }: { text: string }) {
  const [status, setStatus] = useState<keyof typeof labels>("idle");

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
    setTimeout(() => setStatus("idle"), 2000);
  }

  return (
    <button type="button" className="copy" onClick={copy}>
      <span aria-live="polite">{labels[status]}</span>
    </button>
  );
}
