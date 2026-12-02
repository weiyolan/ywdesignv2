"use client";

import { useState } from "react";
import { AI_ICONS } from "./aiIcons";

export type AskAiCopy = {
  title: string;
  prompt: string; // sent to each assistant (localized, names ywdesign.co explicitly)
  copy: string;
  copied: string;
  pasteHint: string; // shown after opening an assistant that can't prefill (Gemini)
  askIn: string; // "Ask {name}" — {name} replaced
};

type Provider = { key: keyof typeof AI_ICONS; name: string; url: (q: string) => string; prefill: boolean };

// Deep links that prefill the prompt. Gemini has no public ?q= param, so the
// prompt is copied to the clipboard and the user pastes it.
const PROVIDERS: Provider[] = [
  { key: "chatgpt", name: "ChatGPT", url: (q) => `https://chatgpt.com/?hints=search&q=${q}`, prefill: true },
  { key: "perplexity", name: "Perplexity", url: (q) => `https://www.perplexity.ai/search?q=${q}`, prefill: true },
  { key: "claude", name: "Claude", url: (q) => `https://claude.ai/new?q=${q}`, prefill: true },
  { key: "gemini", name: "Gemini", url: () => "https://gemini.google.com/app", prefill: false },
];

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

// "Ask your AI about YWdesign" — copy the prompt or open it in an assistant.
// Every link also copies the prompt, so a failed prefill is one paste away.
export function AskAi({ data }: { data: AskAiCopy }) {
  const [status, setStatus] = useState<string>("");
  const q = encodeURIComponent(data.prompt);

  const flash = (msg: string) => {
    setStatus(msg);
    window.setTimeout(() => setStatus(""), 2600);
  };

  return (
    <div className="ask-ai">
      <h5>{data.title}</h5>
      <div className="ask-ai-row">
        {PROVIDERS.map((p) => {
          const label = data.askIn.replace("{name}", p.name);
          return (
            <a
              key={p.key}
              className="ask-ai-btn"
              href={p.url(q)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              title={label}
              onClick={() => {
                void copyText(data.prompt).then((ok) => {
                  if (ok && !p.prefill) flash(data.pasteHint);
                });
              }}
            >
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="currentColor">
                <path d={AI_ICONS[p.key]} />
              </svg>
              <span>{p.name}</span>
            </a>
          );
        })}
        <button
          type="button"
          className="ask-ai-btn"
          onClick={() => void copyText(data.prompt).then((ok) => ok && flash(data.copied))}
        >
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <rect x="9" y="9" width="12" height="12" rx="2" />
            <path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1" />
          </svg>
          <span>{data.copy}</span>
        </button>
      </div>
      <p className="ask-ai-prompt">“{data.prompt}”</p>
      <span className="ask-ai-status" role="status" aria-live="polite">
        {status}
      </span>
    </div>
  );
}
