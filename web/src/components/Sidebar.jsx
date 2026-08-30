export default function Sidebar({
  documents,
  onUpload,
  onNewConversation,
  isOpen,
  onClose,
}) {
  return (
    <aside
      className={`fixed inset-y-0 left-0 z-40 flex w-72 flex-col border-r border-orange-200 bg-[#fffdf9] p-5 transition-transform dark:border-slate-700 dark:bg-[#1e2936] lg:static lg:translate-x-0 ${
        isOpen ? "translate-x-0" : "-translate-x-full"
      }`}
    >
      <div className="flex items-center justify-between">
        <div>
          <div className="text-xl font-black text-orange-600 dark:text-orange-400">
            ContextForge
          </div>
          <div className="text-sm text-stone-500 dark:text-slate-400">
            Knowledge workspace
          </div>
        </div>

        <button
          onClick={onClose}
          className="rounded-lg p-2 text-stone-500 hover:bg-orange-100 lg:hidden dark:hover:bg-slate-700"
          aria-label="Close sidebar"
        >
          ×
        </button>
      </div>

      <button
        onClick={onNewConversation}
        className="mt-8 rounded-xl bg-orange-500 px-4 py-3 text-left font-semibold text-white transition hover:bg-orange-600"
      >
        + New conversation
      </button>

      <div className="mt-8">
        <div className="mb-3 text-xs font-bold uppercase tracking-widest text-stone-400 dark:text-slate-500">
          Knowledge sources
        </div>

        <label className="flex cursor-pointer flex-col items-center rounded-2xl border border-dashed border-orange-300 bg-orange-50 px-4 py-6 text-center transition hover:bg-orange-100 dark:border-slate-600 dark:bg-slate-800 dark:hover:bg-slate-700">
          <span className="text-3xl text-orange-500">+</span>
          <span className="mt-2 text-sm font-semibold">
            Upload document
          </span>
          <span className="mt-1 text-xs text-stone-500 dark:text-slate-400">
            PDF, Markdown, or text
          </span>

          <input
            type="file"
            accept=".pdf,.md,.markdown,.txt"
            onChange={onUpload}
            className="hidden"
          />
        </label>
      </div>

      <div className="mt-6 flex-1 overflow-y-auto">
        {documents.length === 0 ? (
          <p className="text-sm text-stone-500 dark:text-slate-400">
            No documents uploaded yet.
          </p>
        ) : (
          <div className="space-y-2">
            {documents.map((document) => (
              <div
                key={document.id}
                className="rounded-xl border border-orange-100 bg-orange-50 px-3 py-2 dark:border-slate-700 dark:bg-slate-800"
              >
                <div className="truncate text-sm font-medium">
                  {document.name}
                </div>
                <div className="text-xs text-stone-500 dark:text-slate-400">
                  {document.status}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="border-t border-orange-100 pt-4 text-xs text-stone-500 dark:border-slate-700 dark:text-slate-400">
        ContextForge is ready
      </div>
    </aside>
  );
}