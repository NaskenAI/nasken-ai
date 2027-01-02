"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

// A block of commands with a copy button.
export default function CopyCode({ code, label }: { code: string; label: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");

  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setState("copied");
    } catch {
      setState("failed");
    }
  }

  const Icon = state === "copied" ? Check : Copy;
  return (
    <div className="overflow-hidden rounded-xl bg-ink-900 text-white">
      <div className="flex items-center justify-between gap-3 border-b border-ink-700 px-4">
        <p role="status" className="text-sm text-ink-200">
          {state === "copied"
            ? "Copied"
            : state === "failed"
              ? "Couldn't copy. Select the text instead."
              : "Terminal"}
        </p>
        <button
          type="button"
          onClick={copy}
          className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-teal-200 hover:text-white"
        >
          <Icon size={16} aria-hidden="true" />
          Copy commands
        </button>
      </div>
      <pre
        tabIndex={0}
        role="region"
        aria-label={label}
        className="overflow-x-auto p-4 font-mono text-sm leading-relaxed"
      >
        <code>{code}</code>
      </pre>
    </div>
  );
}
