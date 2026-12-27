"use client";
import { useEffect, useEffectEvent } from "react";

// Taps made before React has loaded are normally lost. EARLY_CLICK_SCRIPT (in the root
// layout) remembers a tap on any button marked data-early-click="<id>", and this hook runs
// that button's action as soon as the page becomes interactive.
export function useEarlyClick(id, action) {
  const run = useEffectEvent(action);

  useEffect(() => {
    const early = window.__earlyClicks;
    if (!early) return;
    early.ready[id] = true; // from now on React's own onClick handles this button
    if (early.last === id) {
      early.last = null;
      run();
    }
    return () => {
      early.ready[id] = false;
    };
  }, [id]);
}
