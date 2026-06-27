"use client"

import { MessageSquare, Plus, X } from "lucide-react"
import { cn } from "@/lib/utils"

export type Conversation = {
  id: string
  title: string
}

export function ChatSidebar({
  conversations,
  activeId,
  open,
  onNew,
  onSelect,
  onClose,
}: {
  conversations: Conversation[]
  activeId: string
  open: boolean
  onNew: () => void
  onSelect: (id: string) => void
  onClose: () => void
}) {
  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <button
          type="button"
          aria-label="Fermer le menu"
          onClick={onClose}
          className="fixed inset-0 z-30 bg-black/50 md:hidden"
        />
      )}

      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 flex w-72 flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground transition-transform duration-200 md:static md:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex items-center justify-between p-3">
          <button
            type="button"
            onClick={onNew}
            className="flex flex-1 items-center gap-2 rounded-lg border border-sidebar-border bg-sidebar-accent px-3 py-2.5 text-sm font-medium transition-colors hover:bg-sidebar-accent/70"
          >
            <Plus className="size-4" aria-hidden="true" />
            Nouvel entretien
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer le menu"
            className="ml-2 rounded-lg p-2 text-sidebar-foreground/70 hover:bg-sidebar-accent md:hidden"
          >
            <X className="size-4" />
          </button>
        </div>

        <div className="px-3 pb-1 pt-2 text-xs font-medium uppercase tracking-wider text-sidebar-foreground/50">
          Historique
        </div>

        <nav className="flex-1 overflow-y-auto px-2 pb-3">
          {conversations.length === 0 ? (
            <p className="px-2 py-3 text-sm text-sidebar-foreground/50">
              Aucune conversation pour le moment.
            </p>
          ) : (
            <ul className="flex flex-col gap-1">
              {conversations.map((conv) => (
                <li key={conv.id}>
                  <button
                    type="button"
                    onClick={() => onSelect(conv.id)}
                    className={cn(
                      "flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-left text-sm transition-colors",
                      conv.id === activeId
                        ? "bg-sidebar-accent text-sidebar-accent-foreground"
                        : "text-sidebar-foreground/80 hover:bg-sidebar-accent/60",
                    )}
                  >
                    <MessageSquare className="size-4 shrink-0 opacity-70" aria-hidden="true" />
                    <span className="truncate">{conv.title}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </nav>

        <div className="border-t border-sidebar-border p-4">
          <p className="text-sm font-medium">DCM Technologies</p>
          <p className="text-xs text-sidebar-foreground/50">Enterprise AI Assistant</p>
        </div>
      </aside>
    </>
  )
}
