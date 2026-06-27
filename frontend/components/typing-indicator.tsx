export function TypingIndicator() {
  return (
    <div className="flex items-center gap-1.5 py-1" aria-label="L'assistant est en train d'ecrire">
      <span className="size-2 animate-bounce rounded-full bg-muted-foreground [animation-delay:-0.3s]" />
      <span className="size-2 animate-bounce rounded-full bg-muted-foreground [animation-delay:-0.15s]" />
      <span className="size-2 animate-bounce rounded-full bg-muted-foreground" />
    </div>
  )
}
