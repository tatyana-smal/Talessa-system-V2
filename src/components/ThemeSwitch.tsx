"use client";

import { useEffect, useSyncExternalStore } from "react";
import { Spinner } from "./ButtonContent";

type Theme = "light" | "dark";
const KEY = "talessa-theme";
const listeners = new Set<() => void>();

function readTheme(): Theme {
  try {
    return localStorage.getItem(KEY) === "dark" ? "dark" : "light";
  } catch {
    return "light";
  }
}

function writeTheme(theme: Theme) {
  try {
    localStorage.setItem(KEY, theme);
  } catch {
    /* сховище може бути заблоковане: тоді вибір діє лише до оновлення сторінки */
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

export interface ThemeSwitchProps {
  /** Підпис перемикача для екранних читачів («Світла / темна тема»). */
  label: string;
  /** Вимкнений перемикач (`aria-disabled`): лишається у фокусі, але тему не змінює. */
  disabled?: boolean;
  /** Стан «у процесі» (Processed у Figma): спінер замість іконки, `aria-busy`, тему не змінює. */
  loading?: boolean;
}

/**
 * Перемикач світлої й темної теми: ставить `data-theme="light|dark"` на `<html>` і запам'ятовує вибір.
 * Темні кольори (`globals.css`) діють на головній і технічних сторінках, а на сторінках застосунків лише в шапці й підвалі.
 */
export function ThemeSwitch({ label, disabled = false, loading = false }: ThemeSwitchProps) {
  const theme = useSyncExternalStore(subscribe, readTheme, () => "light" as Theme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const dark = theme === "dark";
  const blocked = disabled || loading;
  return (
    <button
      type="button"
      role="switch"
      aria-checked={dark}
      aria-label={label}
      title={label}
      aria-disabled={disabled || undefined}
      aria-busy={loading || undefined}
      onClick={() => {
        if (!blocked) writeTheme(dark ? "light" : "dark");
      }}
      className={`themesw${dark ? " themesw--dark" : ""} group relative inline-flex h-11 w-17 items-center rounded-full border border-line bg-chip p-1 text-button-label focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
        blocked ? "cursor-not-allowed" : "cursor-pointer"
      }${disabled ? " opacity-50" : ""}`}
    >
      <span
        aria-hidden="true"
        className={`themesw__knob flex size-9 items-center justify-center rounded-full bg-button shadow-switch transition-transform duration-300 motion-reduce:transition-none ${
          dark ? "translate-x-6" : ""
        } ${
          // Figma «Theme switch»: hover і focus світлішають ручку, натиснутий вигляд як default
          blocked
            ? ""
            : "group-hover:bg-fill-switch-focus group-focus-visible:bg-fill-switch-focus group-active:bg-none"
        }`}
      >
        {loading ? (
          <Spinner small={false} />
        ) : (
        <svg
          viewBox="0 0 24 24"
          className="size-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {dark ? (
            <path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z" />
          ) : (
            <>
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
            </>
          )}
        </svg>
        )}
      </span>
    </button>
  );
}
