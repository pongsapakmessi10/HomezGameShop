"use client";

export default function ThemeToggle({ theme, onToggle }) {
  const isLight = theme === "light";

  return (
    <button
      type="button"
      onClick={onToggle}
      className="inline-flex items-center gap-1 rounded-full border border-slate-700/70 bg-slate-900/70 px-3 py-1 text-xs text-slate-200 shadow-sm hover:border-accent/70 hover:text-accent transition-colors"
    >
      <span className="inline-block h-2 w-2 rounded-full bg-accent" />
      <span>{isLight ? "โหมดสว่าง" : "โหมดมืด"}</span>
    </button>
  );
}
