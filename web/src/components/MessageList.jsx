export default function MessageList({ messages }) {
  return (
    <div className="space-y-5">
      {messages.map((message) => {
        const isUser = message.role === "user";

        return (
          <div
            key={message.id}
            className={`flex ${isUser ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-3xl rounded-2xl px-5 py-4 ${
                isUser
                  ? "bg-orange-500 text-white"
                  : "border border-orange-100 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-800"
              }`}
            >
              <div className="whitespace-pre-wrap text-sm leading-7">
                {message.text}
              </div>

              {!isUser && message.mode && (
                <div className="mt-3 text-xs font-semibold uppercase tracking-wide text-orange-600 dark:text-blue-300">
                  {message.mode === "general"
                    ? "General answer"
                    : "Document-grounded answer"}
                </div>
              )}

              {!isUser && message.sources?.length > 0 && (
                <div className="mt-4 border-t border-orange-100 pt-3 dark:border-slate-700">
                  <div className="mb-2 text-xs font-bold uppercase tracking-wide text-stone-500 dark:text-slate-400">
                    Sources
                  </div>

                  <div className="space-y-2">
                    {message.sources.map((source, index) => (
                      <div
                        key={`${source.chunk_id || "source"}-${index}`}
                        className="rounded-lg bg-orange-50 px-3 py-2 text-xs dark:bg-slate-900"
                      >
                        {source.heading || source.source || "Document chunk"}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}