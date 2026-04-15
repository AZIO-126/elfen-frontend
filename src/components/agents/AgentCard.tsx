"use client"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { AgentAvatar } from "./AgentAvatar"
import type { Agent } from "@/lib/mock/agents"

interface AgentCardProps {
  agent: Agent
}

export function AgentCard({ agent }: AgentCardProps) {
  const router = useRouter()
  return (
    <div
      className="group flex flex-col gap-2.5"
      style={{
        background: "#FFFFFF",
        border: "1px solid #E5E7EB",
        borderRadius: 8,
        padding: 16,
        boxShadow: "var(--elfen-shadow-1)",
        transition: "box-shadow 200ms, border-color 200ms",
        position: "relative",
        cursor: "pointer",
      }}
      onMouseEnter={e => {
        const el = e.currentTarget as HTMLDivElement
        el.style.boxShadow = "var(--elfen-shadow-2)"
        el.style.borderColor = "#C5CAD2"
      }}
      onMouseLeave={e => {
        const el = e.currentTarget as HTMLDivElement
        el.style.boxShadow = "var(--elfen-shadow-1)"
        el.style.borderColor = "#E5E7EB"
      }}
    >
      {/* Full-card link at z-index 0 — covers entire card */}
      <Link
        href={`/agents/${agent.id}`}
        aria-label={`打开 ${agent.name} 配置页`}
        style={{ position: "absolute", inset: 0, borderRadius: 8, zIndex: 0 }}
      />

      {/* Top row: avatar (non-interactive) + ••• button (interactive) */}
      <div className="flex items-start justify-between" style={{ position: "relative", zIndex: 1 }}>
        {/* Avatar passes clicks through to the full-card link */}
        <div style={{ pointerEvents: "none" }}>
          <AgentAvatar initials={agent.avatarInitials} size={40} />
        </div>
        {/* ••• button is interactive — stops propagation so card link doesn't fire */}
        <button
          className="w-7 h-7 flex items-center justify-center rounded text-sm text-gray-400 hover:bg-[#F0F1F3] transition-colors"
          style={{ border: "none", background: "transparent", cursor: "pointer", fontSize: 16, position: "relative", zIndex: 2 }}
          onClick={e => { e.stopPropagation(); router.push(`/agents/${agent.id}`) }}
        >
          •••
        </button>
      </div>

      {/* Name + description — pointer-events none, clicks pass to full-card link */}
      <div style={{ position: "relative", zIndex: 1, pointerEvents: "none" }}>
        <div style={{ fontSize: 14, fontWeight: 600, color: "#1A1D21", marginBottom: 3 }}>
          {agent.name}
        </div>
        <div
          style={{
            fontSize: 12,
            color: "#5C6370",
            lineHeight: 1.4,
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {agent.description}
        </div>
      </div>

      {/* Last updated — pointer-events none */}
      <div style={{ fontSize: 11, color: "#9CA3AF", position: "relative", zIndex: 1, pointerEvents: "none" }}>
        最近更新：{agent.lastUpdated}
      </div>

      {/* Recent task accent — interactive link, z-index 2 so it overrides full-card link */}
      {agent.recentTask && (
        <Link
          href={`/agents/${agent.id}/sessions/${agent.recentTask.sessionId}?state=complete`}
          style={{
            position: "relative",
            zIndex: 2,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "7px 10px",
            background: "#F7FBF9",
            borderLeft: "3px solid #1B6B3A",
            borderRadius: "0 4px 4px 0",
            textDecoration: "none",
            transition: "background 150ms",
          }}
          onMouseEnter={e => (e.currentTarget.style.background = "#ECFDF5")}
          onMouseLeave={e => (e.currentTarget.style.background = "#F7FBF9")}
          onClick={e => e.stopPropagation()}
        >
          <span style={{ fontSize: 11, color: "#1A1D21" }}>{agent.recentTask.summary}</span>
          <span style={{ fontSize: 10, color: "#1B6B3A", fontWeight: 500, flexShrink: 0 }}>查看 →</span>
        </Link>
      )}

      {/* Actions — z-index 2, fully interactive */}
      <div className="flex items-center gap-3 mt-1" style={{ position: "relative", zIndex: 2 }}>
        <Link
          href={`/agents/${agent.id}/sessions/new`}
          className="flex items-center justify-center flex-1 text-white text-sm font-medium"
          style={{
            height: 36,
            background: "#1B6B3A",
            borderRadius: 6,
            textDecoration: "none",
            transition: "background 150ms",
          }}
          onMouseEnter={e => (e.currentTarget.style.background = "#145A2B")}
          onMouseLeave={e => (e.currentTarget.style.background = "#1B6B3A")}
          onClick={e => e.stopPropagation()}
        >
          + Chat
        </Link>
        <button
          style={{
            border: "none",
            background: "transparent",
            fontSize: 13,
            color: "#5C6370",
            cursor: "pointer",
            fontFamily: "inherit",
            flexShrink: 0,
          }}
          onMouseEnter={e => {
            e.currentTarget.style.color = "#1B6B3A"
            e.currentTarget.style.textDecoration = "underline"
          }}
          onMouseLeave={e => {
            e.currentTarget.style.color = "#5C6370"
            e.currentTarget.style.textDecoration = "none"
          }}
          onClick={e => e.stopPropagation()}
        >
          👤 Create Team
        </button>
      </div>
    </div>
  )
}
