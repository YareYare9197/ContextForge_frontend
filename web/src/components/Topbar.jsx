export default function Topbar({ theme, onToggleTheme, onMenuToggle }) {
  return (
    <header className="flex items-center justify-between border-b border-orange-200 bg-[#fffdf9]/90 px-4 py-4 backdrop-blur dark:border-slate-700 dark:bg-[#131a22]/90 sm:px-8">
      <button
        onClick={onMenuToggle}
        className="rounded-lg p-2 text-xl hover:bg-orange-100 lg:hidden dark:hover:bg-slate-800"
        aria-label="Open sidebar"
      >
        ☰
      </button>

      <div className="hidden text-sm font-semibold text-stone-500 sm:block dark:text-slate-400">
        AI knowledge workspace
      </div>

      <button
        onClick={onToggleTheme}
        className="rounded-xl border border-orange-300 px-3 py-2 text-sm font-semibold text-orange-700 transition hover:bg-orange-100 dark:border-blue-500 dark:text-blue-300 dark:hover:bg-slate-800"
      >
        {theme === "light" ? "☾ Dark" : "☀ Light"}
      </button>
    </header>
  );
}