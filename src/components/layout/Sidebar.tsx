"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"

const capabilityItems = [
  { href: "/tasks",      icon: "📋", label: "任务中心" },
  { href: "/connectors", icon: "🔌", label: "Connectors" },
  { href: "/skills",     icon: "🛠", label: "Skills 库" },
  { href: "/scheduled",  icon: "⏰", label: "Scheduled" },
  { href: "#",           icon: "📡", label: "Channels",  soon: true },
  { href: "#",           icon: "🔗", label: "Pairings",  soon: true },
]

const messages = [
  {
    agent: "AP Agent",
    status: "green" as const,
    agentId: "ap-agent",
    sessions: [
      { label: "2026-04 月结对账 · 进行中", href: "/agents/ap-agent/sessions/demo-1" },
      { label: "2026-03 月结 · 已完成",     href: "/agents/ap-agent/sessions/demo-0" },
    ],
  },
  {
    agent: "PBP Agent",
    status: "amber" as const,
    agentId: "pbp-agent",
    sessions: [
      { label: "项目 Raytheon-Q2", href: "/agents/pbp-agent/sessions/pbp-1" },
    ],
  },
]

export function Sidebar() {
  const pathname = usePathname()

  const isActive = (href: string) =>
    href !== "/" && (pathname === href || pathname.startsWith(href + "/"))

  return (
    <aside
      className="flex flex-col h-screen"
      style={{
        width: 240, minWidth: 240,
        background: "var(--elfen-surface-2)",
        borderRight: "1px solid var(--elfen-border)",
      }}
    >
      {/* Logo + New session */}
      <div style={{ padding: 16 }}>
        <Link href="/agents" style={{ fontSize: 20, fontWeight: 600, color: "var(--elfen-brand)", letterSpacing: "-0.3px", textDecoration: "none" }}>
          Elfen
        </Link>
        <Link
          href="/agents/ap-agent/sessions/new"
          className="flex items-center justify-center w-full mt-3"
          style={{ height: 36, background: "var(--elfen-brand)", color: "#fff", borderRadius: 6, fontSize: 14, fontWeight: 500, textDecoration: "none" }}
        >
          + 新建会话
        </Link>
      </div>

      {/* Agents 广场 main nav */}
      <nav style={{ padding: "0 8px" }}>
        <Link
          href="/agents"
          className={cn(
            "flex items-center gap-2 px-3 py-2 rounded-md text-sm transition-colors",
            isActive("/agents")
              ? "font-semibold"
              : "font-medium hover:bg-[#F0F1F3] hover:text-[#1A1D21]"
          )}
          style={isActive("/agents") ? { background: "var(--elfen-brand-50)", color: "var(--elfen-brand)", fontWeight: 600 } : { color: "var(--elfen-text-muted)" }}
        >
          <span style={{ width: 16, textAlign: "center" }}>◆</span>
          Agents 广场
        </Link>
      </nav>

      {/* Capabilities */}
      <div style={{ padding: "0 8px" }}>
        <div style={{ fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.8px", color: "#9CA3AF", padding: "16px 12px 6px" }}>
          Capabilities
        </div>
        {capabilityItems.map(item => (
          <Link
            key={item.label}
            href={item.href}
            className={cn(
              "flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors",
              item.soon
                ? "pointer-events-none"
                : isActive(item.href)
                  ? "font-semibold"
                  : "hover:bg-[#F0F1F3] hover:text-[#1A1D21]"
            )}
            style={
              item.soon
                ? { color: "#C5CAD2" }
                : isActive(item.href)
                  ? { background: "var(--elfen-brand-50)", color: "var(--elfen-brand)", fontWeight: 600 }
                  : { color: "var(--elfen-text-muted)" }
            }
          >
            <span style={{ width: 16, textAlign: "center", fontSize: 13 }}>{item.icon}</span>
            {item.label}
            {item.soon && (
              <span style={{ fontSize: 10, background: "#F0F1F3", color: "#9CA3AF", padding: "1px 6px", borderRadius: 4, marginLeft: "auto" }}>
                soon
              </span>
            )}
          </Link>
        ))}
      </div>

      {/* Messages */}
      <div style={{ borderTop: "1px solid var(--elfen-border)", padding: 8, flex: 1, overflowY: "auto" }}>
        <div style={{ fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.8px", color: "#9CA3AF", padding: "8px 12px 6px" }}>
          Messages
        </div>
        {messages.map(m => (
          <div key={m.agent}>
            <Link
              href={`/agents/${m.agentId}`}
              className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-semibold hover:bg-[#F0F1F3] rounded-md transition-colors"
              style={{ color: "var(--elfen-text-primary)", textDecoration: "none" }}
            >
              <span
                className={cn("w-2 h-2 rounded-full flex-shrink-0", m.status === "green" && "status-pulse")}
                style={{ background: m.status === "green" ? "#1B6B3A" : "#D97706" }}
              />
              {m.agent}
            </Link>
            {m.sessions.map(s => (
              <Link
                key={s.href}
                href={s.href}
                className={cn(
                  "block py-1 text-xs rounded transition-colors",
                  pathname === s.href
                    ? "text-[#1A1D21]"
                    : "text-[#5C6370] hover:bg-[#F0F1F3]"
                )}
                style={{
                  paddingLeft: 36, paddingRight: 12,
                  ...(pathname === s.href ? { background: "var(--elfen-brand-50)", borderLeft: "2px solid var(--elfen-brand)", paddingLeft: 34 } : {}),
                }}
              >
                {s.label}
              </Link>
            ))}
          </div>
        ))}
      </div>

      {/* User footer */}
      <div style={{ borderTop: "1px solid var(--elfen-border)", padding: "12px 16px", display: "flex", alignItems: "center", gap: 8 }}>
        <div style={{ width: 32, height: 32, borderRadius: "50%", background: "#E5E7EB", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 600, color: "#3F4550", flexShrink: 0 }}>
          S
        </div>
        <div>
          <div style={{ fontSize: 13, fontWeight: 500, color: "var(--elfen-text-primary)" }}>Stella</div>
          <div style={{ fontSize: 11, color: "#9CA3AF" }}>Regal</div>
        </div>
      </div>
    </aside>
  )
}
