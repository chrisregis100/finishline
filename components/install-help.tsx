"use client";

import { useEffect, useState } from "react";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
}

export function InstallHelp() {
  const [event, setEvent] = useState<BeforeInstallPromptEvent | null>(null);
  const [installed, setInstalled] = useState(false);
  useEffect(() => {
    const onPrompt = (promptEvent: Event) => {
      promptEvent.preventDefault();
      setEvent(promptEvent as BeforeInstallPromptEvent);
    };
    window.addEventListener("beforeinstallprompt", onPrompt);
    return () => window.removeEventListener("beforeinstallprompt", onPrompt);
  }, []);
  if (installed) return <p className="text-sm font-semibold text-ok">FinishLine is installed.</p>;
  if (!event) return <p className="text-sm text-muted">If your browser can install it, the button shows up here. Otherwise use the steps below.</p>;
  return (
    <button
      type="button"
      className="h-12 rounded-[14px] bg-violet-deep px-4 font-semibold text-white"
      onClick={() => {
        void event.prompt().then(() => setInstalled(true));
      }}
    >
      Install FinishLine
    </button>
  );
}
