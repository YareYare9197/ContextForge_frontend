export default function Composer({
  value,
  onChange,
  onSubmit,
  disabled,
}) {
  function handleKeyDown(event) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      onSubmit(event);
    }
  }

  return (
    <form onSubmit={onSubmit} className="mt-6">
      <div className="rounded-2xl border border-orange-200 bg-white p-3 shadow-sm dark:border-slate-700 dark:bg-slate-800">
        <textarea
          value={value}
          onChange={(event) => onChange(event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask ContextForge anything..."
          rows={3}
          className="w-full resize-none bg-transparent px-2 py-1 text-sm outline-none placeholder:text-stone-400 dark:placeholder:text-slate-500"
        />

        <div className="mt-2 flex items-center justify-between">
          <span className="text-xs text-stone-400 dark:text-slate-500">
            Enter to send · Shift + Enter for a new line
          </span>

          <button
            type="submit"
            disabled={disabled || !value.trim()}
            className="rounded-xl bg-orange-500 px-5 py-2 text-sm font-bold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-40 dark:bg-blue-600 dark:hover:bg-blue-500"
          >
            {disabled ? "Thinking..." : "Ask"}
          </button>
        </div>
      </div>
    </form>
  );
}