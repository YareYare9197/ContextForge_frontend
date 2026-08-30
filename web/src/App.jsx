import { useEffect, useState } from "react";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import MessageList from "./components/MessageList";
import Composer from "./components/Composer";
import { askQuestion, uploadDocument } from "./services/apiService";

const suggestions = [
  "What is this knowledge workspace about?",
  "Summarize the most important points.",
  "What should I remember from these documents?",
];

export default function App() {
  const [theme, setTheme] = useState(
    () => localStorage.getItem("contextforge-theme") || "light"
  );
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([]);
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("contextforge-theme", theme);
  }, [theme]);

  function startNewConversation() {
    setMessages([]);
    setQuestion("");
    setNotice("New conversation started");
    setSidebarOpen(false);
  }

  async function handleAsk(eventOrQuestion) {
    eventOrQuestion?.preventDefault?.();

    const value =
      typeof eventOrQuestion === "string"
        ? eventOrQuestion.trim()
        : question.trim();

    if (!value || loading) {
      return;
    }

    setMessages((current) => [
      ...current,
      {
        id: `${Date.now()}-user`,
        role: "user",
        text: value,
      },
    ]);
    setQuestion("");
    setLoading(true);

    try {
      const result = await askQuestion(value);

      setMessages((current) => [
        ...current,
        {
          id: `${Date.now()}-assistant`,
          role: "assistant",
          text: result.answer || "No answer was returned.",
          mode: result.mode,
          sources: result.sources || [],
        },
      ]);
    } catch (error) {
      setMessages((current) => [
        ...current,
        {
          id: `${Date.now()}-error`,
          role: "assistant",
          text: `I could not complete that request: ${error.message}`,
          mode: "error",
          sources: [],
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  async function handleUpload(event) {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    const documentId = `${Date.now()}-${file.name}`;

    setDocuments((current) => [
      ...current,
      {
        id: documentId,
        name: file.name,
        status: "Uploading...",
      },
    ]);

    try {
      const result = await uploadDocument(file);

      setDocuments((current) =>
        current.map((document) =>
          document.id === documentId
            ? {
                ...document,
                id: result.id || document.id,
                status: "Ready",
              }
            : document
        )
      );
      setNotice(`${file.name} uploaded successfully`);
    } catch (error) {
      setDocuments((current) =>
        current.map((document) =>
          document.id === documentId
            ? {
                ...document,
                status: `Upload failed: ${error.message}`,
              }
            : document
        )
      );
    } finally {
      event.target.value = "";
    }
  }

  return (
    <div className="flex min-h-screen bg-[#f8f5f0] text-stone-900 dark:bg-[#131a22] dark:text-slate-100">
      <Sidebar
        documents={documents}
        onUpload={handleUpload}
        onNewConversation={startNewConversation}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {sidebarOpen && (
        <button
          className="fixed inset-0 z-30 bg-black/40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-label="Close sidebar overlay"
        />
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar
          theme={theme}
          onToggleTheme={() =>
            setTheme((current) => (current === "light" ? "dark" : "light"))
          }
          onMenuToggle={() => setSidebarOpen(true)}
        />

        <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-4 py-8 sm:px-8">
          {messages.length === 0 ? (
            <section className="flex flex-1 flex-col justify-center">
              <div className="mb-6 text-sm font-bold uppercase tracking-[0.25em] text-orange-600 dark:text-blue-400">
                ContextForge
              </div>

              <h1 className="max-w-3xl text-4xl font-black tracking-tight sm:text-6xl">
                Ask your knowledge base.
              </h1>

              <p className="mt-5 max-w-2xl text-lg leading-8 text-stone-600 dark:text-slate-400">
                Upload your documents, ask a question, and receive a clear
                answer with sources when relevant knowledge is available.
              </p>

              <div className="mt-10 grid gap-4 md:grid-cols-3">
                {suggestions.map((suggestion) => (
                  <button
                    key={suggestion}
                    onClick={() => handleAsk(suggestion)}
                    className="rounded-2xl border border-orange-200 bg-white p-5 text-left text-sm font-semibold shadow-sm transition hover:-translate-y-1 hover:border-orange-400 dark:border-slate-700 dark:bg-slate-800 dark:hover:border-blue-500"
                  >
                    <span className="mb-8 block text-orange-500">↗</span>
                    {suggestion}
                  </button>
                ))}
              </div>
            </section>
          ) : (
            <section className="flex-1">
              <MessageList messages={messages} />
            </section>
          )}

          <Composer
            value={question}
            onChange={setQuestion}
            onSubmit={handleAsk}
            disabled={loading}
          />

          {notice && (
            <button
              onClick={() => setNotice("")}
              className="mx-auto mt-3 text-xs text-orange-600 dark:text-blue-400"
            >
              {notice} · dismiss
            </button>
          )}
        </main>
      </div>
    </div>
  );
}