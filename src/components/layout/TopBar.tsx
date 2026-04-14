"use client"

import Link from "next/link"

interface Breadcrumb {
  label: string
  href?: string
}

interface TopBarPillProps {
  text: string
  variant: "warning" | "info" | "success" | "default"
}

const pillStyles: Record<TopBarPillProps["variant"], React.CSSProperties> = {
  warning: { background: "#FFFBEB", border: "1px solid #D97706",  color: "#92400E" },
  info:    { background: "#DBEAFE", border: "1px solid #2563EB",  color: "#1E40AF" },
  success: { background: "#ECFDF5", border: "1px solid #1B6B3A",  color: "#0D3B1E" },
  default: { background: "#FFFFFF", border: "1px solid #E5E7EB",  color: "#3F4550" },
}

interface TopBarProps {
  breadcrumbs?: Breadcrumb[]
  pill?: TopBarPillProps
  rightContent?: React.ReactNode
}

export function TopBar({ breadcrumbs = [], pill, rightContent }: TopBarProps) {
  return (
    <div
      style={{
        height: 48,
        background: "#FFFFFF",
        borderBottom: "1px solid var(--elfen-border)",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 24px",
        flexShrink: 0,
      }}
    >
      {/* Breadcrumbs */}
      <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13 }}>
        {breadcrumbs.map((b, i) => (
          <span key={i} style={{ display: "flex", alignItems: "center", gap: 6 }}>
            {i > 0 && <span style={{ color: "#9CA3AF" }}>›</span>}
            {b.href ? (
              <Link href={b.href} style={{ color: "var(--elfen-text-muted)", textDecoration: "none" }}
                onMouseEnter={e => (e.currentTarget.style.color = "var(--elfen-brand)")}
                onMouseLeave={e => (e.currentTarget.style.color = "var(--elfen-text-muted)")}
              >{b.label}</Link>
            ) : (
              <span style={{ color: "var(--elfen-text-primary)", fontWeight: 600 }}>{b.label}</span>
            )}
          </span>
        ))}
      </div>

      {/* Right side */}
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        {rightContent}
        {pill && (
          <Link
            href="/tasks"
            style={{ ...pillStyles[pill.variant], borderRadius: 999, padding: "5px 12px", fontSize: 12, fontWeight: 500, textDecoration: "none" }}
          >
            {pill.text}
          </Link>
        )}
      </div>
    </div>
  )
}
