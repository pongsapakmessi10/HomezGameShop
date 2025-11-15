"use client";

import { createContext, useContext, useEffect, useState } from "react";
import Image from "next/image";
import ThemeToggle from "./ThemeToggle";

const THEME_KEY = "homez-theme";

const ThemeContext = createContext({ theme: "dark" });

export function useTheme() {
  return useContext(ThemeContext);
}

function getInitialTheme() {
  if (typeof window === "undefined") return "dark";
  const stored = window.localStorage.getItem(THEME_KEY);
  if (stored === "light" || stored === "dark") return stored;
  if (window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches) {
    return "light";
  }
  return "dark";
}

export default function ThemeLayout({ children }) {
  const [theme, setTheme] = useState("dark");

  useEffect(() => {
    const initial = getInitialTheme();
    setTheme(initial);
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => {
      const next = prev === "dark" ? "light" : "dark";
      if (typeof window !== "undefined") {
        window.localStorage.setItem(THEME_KEY, next);
      }
      return next;
    });
  };

  const isLight = theme === "light";

  return (
    <ThemeContext.Provider value={{ theme }}>
      <div
        className={
          isLight
            ? "flex min-h-screen flex-col bg-slate-50 text-slate-900"
            : "flex min-h-screen flex-col bg-slate-950 text-slate-100"
        }
      >
      <header
        className={
          isLight
            ? "border-b border-slate-200 bg-slate-100/80 backdrop-blur"
            : "border-b border-slate-800 bg-slate-900/80 backdrop-blur"
        }
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <a href="/" className="flex items-center gap-2 font-semibold">
            <span className="relative h-8 w-8 overflow-hidden rounded-full border border-accent/70 bg-slate-950">
              <Image
                src="https://storage.googleapis.com/fastwork-static/7add0349-f625-42d5-8325-b3bea5eb88a6.jpg"
                alt="HoMez Game Shop logo"
                fill
                sizes="32px"
                className="object-cover"
              />
            </span>
            <div className={"flex flex-col leading-tight"}>
              <span
                className={
                  isLight
                    ? "text-sm font-bold uppercase tracking-wide text-slate-900"
                    : "text-sm font-bold uppercase tracking-wide text-slate-50"
                }
              >
                Homez
              </span>
              <span
                className={
                  isLight
                    ? "text-[0.7rem] text-slate-600"
                    : "text-[0.7rem] text-slate-300"
                }
              >
                ขายรหัสเกมต่างๆ
              </span>
            </div>
          </a>
          <div
            className={
              isLight
                ? "flex items-center gap-4 text-sm text-slate-700"
                : "flex items-center gap-4 text-sm text-slate-300"
            }
          >
            <nav className="flex items-center gap-4">
              <a href="/" className="hover:text-accent">
                Home
              </a>
              <a href="/admin/login" className="hover:text-accent">
                Admin
              </a>
            </nav>
            <ThemeToggle theme={theme} onToggle={toggleTheme} />
          </div>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-1 px-4 py-8">{children}</main>

      <footer
        className={
          isLight
            ? "border-t border-slate-200 bg-slate-100/80 text-xs text-slate-500"
            : "border-t border-slate-800 bg-slate-900/80 text-xs text-slate-500"
        }
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <p> {new Date().getFullYear()} GameKeys. สงวนลิขสิทธิ์ทั้งหมด</p>
          <p>ส่งคีย์เกมดิจิทัลอย่างปลอดภัยและรวดเร็ว</p>
        </div>
      </footer>
    </div>
    </ThemeContext.Provider>
  );
}
