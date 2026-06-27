import { cn } from "@/lib/utils"
import { Markdown } from "@/components/markdown"
import { TypingIndicator } from "@/components/typing-indicator"

export type ChatMessage = {
  id: string
  role: "user" | "assistant"
  content: string
  error?: boolean
}

function AssistantAvatar() {
  return (
    <div
      className="flex size-9 shrink-0 select-none items-center justify-center rounded-full bg-primary text-xs font-semibold tracking-wide text-primary-foreground"
      aria-hidden="true"
    >
      TOM
    </div>
  )
}

export function MessageBubble({
  message,
  isTyping,
}: {
  message?: ChatMessage
  isTyping?: boolean
}) {
  const isUser = message?.role === "user"

  if (isUser) {
    return (
      <div className="flex justify-end">
        <div className="max-w-[85%] rounded-2xl rounded-br-md bg-primary px-4 py-2.5 text-primary-foreground sm:max-w-[75%]">
          <p className="whitespace-pre-wrap leading-relaxed">{message?.content}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex items-start gap-3">
      <AssistantAvatar />
      <div
        className={cn(
          "max-w-[85%] rounded-2xl rounded-tl-md px-4 py-3 sm:max-w-[75%]",
          message?.error
            ? "border border-destructive/40 bg-destructive/10 text-foreground"
            : "bg-card text-card-foreground",
        )}
      >
        {isTyping ? <TypingIndicator /> : message ? <Markdown content={message.content} /> : null}
      </div>
    </div>
  )
}
