import type { ReactNode } from "react"

interface ChatMessageProps {
  role: "user" | "agent"
  content: string
  avatarInitials?: string
  children?: ReactNode
}

export function ChatMessage({ role, content, avatarInitials = "AP", children }: ChatMessageProps) {
  if (role === "user") {
    return (
      <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 16 }}>
        <div
          style={{
            maxWidth: 480,
            background: "#1B6B3A",
            color: "#FFFFFF",
            borderRadius: "12px 12px 4px 12px",
            padding: "12px 16px",
            fontSize: 14,
            lineHeight: 1.6,
            whiteSpace: "pre-wrap",
          }}
        >
          {content}
          {children}
        </div>
      </div>
    )
  }

  return (
    <div style={{ display: "flex", alignItems: "flex-start", gap: 10, marginBottom: 16 }}>
      {/* Avatar */}
      <div
        style={{
          width: 28,
          height: 28,
          borderRadius: "50%",
          background: "linear-gradient(135deg, #1B6B3A, #27AE50)",
          color: "#FFFFFF",
          fontSize: 11,
          fontWeight: 600,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
          marginTop: 2,
        }}
      >
        {avatarInitials}
      </div>

      {/* Bubble + children */}
      <div style={{ maxWidth: "calc(100% - 38px)" }}>
        <div
          style={{
            background: "#F7F8F9",
            borderRadius: "12px 12px 12px 4px",
            padding: "12px 16px",
            fontSize: 14,
            lineHeight: 1.6,
            color: "#1A1D21",
            whiteSpace: "pre-wrap",
          }}
        >
          {content}
        </div>
        {children && <div style={{ marginTop: 8 }}>{children}</div>}
      </div>
    </div>
  )
}
