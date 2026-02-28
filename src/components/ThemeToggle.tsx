"use client";

import { useSyncExternalStore } from "react";

type Theme = "light" | "dark";
const KEY = "theme";

function getSystemTheme(): Theme {
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function readTheme(): Theme {
  // 1) saved preference
  const saved = localStorage.getItem(KEY) as Theme | null;
  const theme = saved ?? getSystemTheme();

  // ensure DOM is aligned (external system)
  if (document.documentElement.dataset.theme !== theme) {
    document.documentElement.dataset.theme = theme;
  }

  return theme;
}

function subscribe(callback: () => void) {
  // react to:
  // - theme changes from other tabs
  // - system theme changes (when no saved override)
  const mq = window.matchMedia("(prefers-color-scheme: dark)");

  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) callback();
  };

  const onMedia = () => {
    // if user didn't set override, follow system
    if (!localStorage.getItem(KEY)) callback();
  };

  window.addEventListener("storage", onStorage);
  mq.addEventListener("change", onMedia);

  return () => {
    window.removeEventListener("storage", onStorage);
    mq.removeEventListener("change", onMedia);
  };
}

function getServerSnapshot(): Theme {
  // server default; will hydrate to client value
  return "light";
}

export default function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, readTheme, getServerSnapshot);

  const toggle = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    localStorage.setItem(KEY, next);
    document.documentElement.dataset.theme = next;
    // trigger updates in this tab
    window.dispatchEvent(new StorageEvent("storage", { key: KEY }));
  };

  return (
    <button
      onClick={toggle}
      type="button"
      aria-label="Toggle theme"
      className="rounded-xl border border-[var(--border)] bg-transparent px-3 py-2 text-sm font-semibold hover:bg-black/5 cursor-pointer"
    >
      {theme === "dark" ? "🌙" : "☀️"}
    </button>
  );
}