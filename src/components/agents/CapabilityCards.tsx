"use client"
import { useUIStore, type DrawerType } from "@/lib/store/useUIStore"
import type { Agent } from "@/lib/mock/agents"

interface CardDef {
  key: DrawerType
  icon: string
  label: string
  value: number
  sub: string
  detail: string
}

function getCards(agent: Agent): CardDef[] {
  return [
    { key: "connectors", icon: "🔌", label: "CONNECTORS", value: agent.connectorCount, sub: "全连接",  detail: agent.connectors.join(" · ") },
    { key: "skills",     icon: "🛠", label: "SKILLS",     value: agent.skillCount,     sub: "启用",    detail: "三路匹配 · 催函 · 报表 等" },
    { key: "history",    icon: "💬", label: "历史会话",    value: agent.sessionCount,   sub: "条",      detail: "最近: 2026-04 月结对账" },
    { key: "files",      icon: "📁", label: "生成物",      value: agent.artifactCount,  sub: "个",      detail: "最近: AP-2026-03-Recon.md" },
  ]
}

export function CapabilityCards({ agent }: { agent: Agent }) {
  const openDrawer = useUIStore(s => s.openDrawer)

  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
      {getCards(agent).map(card => (
        <button
          key={card.key}
          onClick={() => openDrawer(card.key, agent.id)}
          style={{
            background: "#FFFFFF",
            border: "1px solid #E5E7EB",
            borderRadius: 8,
            padding: 20,
            textAlign: "left",
            cursor: "pointer",
            boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
            transition: "box-shadow 200ms, border-color 200ms",
            width: "100%",
            fontFamily: "inherit",
          }}
          onMouseEnter={e => {
            const el = e.currentTarget
            el.style.boxShadow = "0 4px 12px rgba(0,0,0,0.08)"
            el.style.borderColor = "#C5CAD2"
          }}
          onMouseLeave={e => {
            const el = e.currentTarget
            el.style.boxShadow = "0 1px 3px rgba(0,0,0,0.06)"
            el.style.borderColor = "#E5E7EB"
          }}
        >
          <div style={{ fontSize: 16, marginBottom: 6 }}>{card.icon}</div>
          <div style={{ fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.3px", color: "#5C6370", marginBottom: 4 }}>
            {card.label}
          </div>
          <div style={{ fontSize: 28, fontWeight: 600, color: "#1B6B3A", lineHeight: 1, marginBottom: 2 }}>
            {card.value}
          </div>
          <div style={{ fontSize: 12, color: "#5C6370", marginBottom: 4 }}>{card.sub}</div>
          <div style={{ fontSize: 11, color: "#9CA3AF" }}>{card.detail}</div>
        </button>
      ))}
    </div>
  )
}
