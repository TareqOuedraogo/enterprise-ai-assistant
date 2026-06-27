"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { Menu, SendHorizontal, Sparkles } from "lucide-react"
import { ChatSidebar, type Conversation } from "@/components/chat-sidebar"
import { MessageBubble, type ChatMessage } from "@/components/message-bubble"

const API_URL = "http://localhost:8000/api/v1/chat"

type Session = {
  id: string
  sessionId: string
  title: string
  messages: ChatMessage[]
}

function createSession(): Session {
  return {
    id: crypto.randomUUID(),
    sessionId: crypto.randomUUID(),
    title: "Nouvel entretien",
    messages: [],
  }
}

const SUGGESTIONS = [
  "Resume-moi les dernieres tendances technologiques.",
  "Aide-moi a rediger un e-mail professionnel.",
  "Explique-moi un concept technique simplement.",
]

export function ChatInterface() {
  const [sessions, setSessions] = useState<Session[]>([])
  const [activeId, setActiveId] = useState<string>("")
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const scrollRef = useRef<HTMLDivElement>(null)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  // Generate a session with a UUID on page load.
  useEffect(() => {
    const initial = createSession()
    setSessions([initial])
    setActiveId(initial.id)
  }, [])

  const active = sessions.find((s) => s.id === activeId)
  const messages = active?.messages ?? []

  // Auto-scroll to the latest message.
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" })
  }, [messages, isLoading])

  const conversations: Conversation[] = sessions.map((s) => ({ id: s.id, title: s.title }))

  const handleNew = useCallback(() => {
    const next = createSession()
    setSessions((prev) => [next, ...prev])
    setActiveId(next.id)
    setSidebarOpen(false)
  }, [])

  const handleSelect = useCallback((id: string) => {
    setActiveId(id)
    setSidebarOpen(false)
  }, [])

  const sendMessage = useCallback(async () => {
    const text = input.trim()
    if (!text || isLoading || !active) return

    const userMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content: text,
    }

    // Append the user message, set the title from the first message, clear input.
    setSessions((prev) =>
      prev.map((s) =>
        s.id === active.id
          ? {
              ...s,
              title: s.messages.length === 0 ? text.slice(0, 40) : s.title,
              messages: [...s.messages, userMessage],
            }
          : s,
      ),
    )
    setInput("")
    setIsLoading(true)

    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text, session_id: active.sessionId }),
      })

      if (!res.ok) {
        throw new Error(`Le serveur a repondu avec le statut ${res.status}`)
      }

      const data: { response: string; session_id: string } = await res.json()

      const assistantMessage: ChatMessage = {
        id: crypto.randomUUID(),
        role: "assistant",
        content: data.response,
      }
      setSessions((prev) =>
        prev.map((s) =>
          s.id === active.id ? { ...s, messages: [...s.messages, assistantMessage] } : s,
        ),
      )
    } catch (err) {
      console.log("[v0] Chat request failed:", err)
      const errorMessage: ChatMessage = {
        id: crypto.randomUUID(),
        role: "assistant",
        error: true,
        content:
          "**Connexion impossible.** Le service est momentanement indisponible. Verifiez que le serveur backend est demarre puis reessayez.",
      }
      setSessions((prev) =>
        prev.map((s) =>
          s.id === active.id ? { ...s, messages: [...s.messages, errorMessage] } : s,
        ),
      )
    } finally {
      setIsLoading(false)
    }
  }, [input, isLoading, active])

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      void sendMessage()
    }
  }

  return (
    <div className="flex h-dvh w-full overflow-hidden bg-background text-foreground">
      <ChatSidebar
        conversations={conversations}
        activeId={activeId}
        open={sidebarOpen}
        onNew={handleNew}
        onSelect={handleSelect}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Header */}
        <header className="flex items-center gap-3 border-b border-border bg-background/80 px-4 py-3 backdrop-blur">
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            aria-label="Ouvrir le menu"
            className="rounded-lg p-2 text-foreground/70 hover:bg-accent md:hidden"
          >
            <Menu className="size-5" />
          </button>
          <div className="min-w-0">
            <h1 className="truncate text-sm font-semibold sm:text-base">
              Enterprise AI Assistant <span className="text-muted-foreground">— DCM Technologies</span>
            </h1>
          </div>
        </header>

        {/* Messages */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto">
          <div className="mx-auto flex w-full max-w-3xl flex-col gap-5 px-4 py-6">
            {messages.length === 0 && !isLoading ? (
              <div className="flex flex-col items-center justify-center gap-4 py-16 text-center">
                <div className="flex size-14 items-center justify-center rounded-2xl bg-primary/15 text-primary">
                  <Sparkles className="size-7" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="text-balance text-xl font-semibold">
                    Bonjour, comment puis-je vous aider&nbsp;?
                  </h2>
                  <p className="mt-1 text-pretty text-sm text-muted-foreground">
                    Posez une question ou choisissez une suggestion ci-dessous.
                  </p>
                </div>
                <div className="mt-2 flex w-full max-w-xl flex-col gap-2 sm:flex-row sm:flex-wrap sm:justify-center">
                  {SUGGESTIONS.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => {
                        setInput(s)
                        textareaRef.current?.focus()
                      }}
                      className="rounded-xl border border-border bg-card px-4 py-3 text-left text-sm text-card-foreground transition-colors hover:bg-accent"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <>
                {messages.map((m) => (
                  <MessageBubble key={m.id} message={m} />
                ))}
                {isLoading && <MessageBubble isTyping />}
              </>
            )}
          </div>
        </div>

        {/* Input */}
        <div className="border-t border-border bg-background px-4 py-3">
          <form
            onSubmit={(e) => {
              e.preventDefault()
              void sendMessage()
            }}
            className="mx-auto flex w-full max-w-3xl items-end gap-2"
          >
            <div className="flex flex-1 items-end rounded-2xl border border-border bg-card px-3 py-1.5 focus-within:ring-2 focus-within:ring-ring">
              <textarea
                ref={textareaRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                rows={1}
                placeholder="Ecrivez votre message..."
                aria-label="Message"
                className="max-h-40 flex-1 resize-none bg-transparent py-2 text-sm leading-relaxed text-foreground outline-none placeholder:text-muted-foreground"
              />
            </div>
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              aria-label="Envoyer"
              className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-primary text-primary-foreground transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <SendHorizontal className="size-5" />
            </button>
          </form>
          <p className="mx-auto mt-2 max-w-3xl text-center text-xs text-muted-foreground">
            Appuyez sur Entree pour envoyer, Maj+Entree pour un saut de ligne.
          </p>
        </div>
      </div>
    </div>
  )
}
