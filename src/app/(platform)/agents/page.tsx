"use client"
import { useState } from "react"
import { TopBar } from "@/components/layout/TopBar"
import { AgentCard } from "@/components/agents/AgentCard"
import { ToastNotification } from "@/components/layout/ToastNotification"
import { AGENTS } from "@/lib/mock/agents"

function NewAgentCard() {
  return (
    <div
      className="flex flex-col items-center justify-center gap-2 cursor-pointer transition-colors"
      style={{
        background: "#FFFFFF",
        border: "1px dashed #C5CAD2",
        borderRadius: 8,
        padding: 16,
        minHeight: 200,
        transition: "background 150ms, border-color 150ms",
      }}
      onMouseEnter={e => {
        const el = e.currentTarget as HTMLDivElement
        el.style.background = "#F7F8F9"
        el.style.borderColor = "#9CA3AF"
      }}
      onMouseLeave={e => {
        const el = e.currentTarget as HTMLDivElement
        el.style.background = "#FFFFFF"
        el.style.borderColor = "#C5CAD2"
      }}
    >
      <div style={{ width: 48, height: 48, borderRadius: 12, background: "#F0F1F3", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, color: "#9CA3AF" }}>
        +
      </div>
      <span style={{ fontSize: 14, fontWeight: 500, color: "#9CA3AF" }}>New Agent</span>
    </div>
  )
}

export default function AgentsPage() {
  const [toastVisible, setToastVisible] = useState(true)

  return (
    <div className="flex flex-col h-full overflow-hidden">
      <TopBar
        breadcrumbs={[{ label: "Agents" }]}
        pill={{ text: "⚠ 5 待复核", variant: "warning" }}
      />

      {/* Page header */}
      <div style={{ padding: "20px 32px 0", display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 600, color: "#1A1D21", margin: 0 }}>Agents</h1>
          <p style={{ fontSize: 13, color: "#5C6370", margin: "4px 0 0" }}>
            管理预装 Agent，启动新会话，或配置定时任务。
          </p>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 12, fontWeight: 500, color: "#5C6370", background: "#F0F1F3", padding: "5px 10px", borderRadius: 6 }}>
            我的 Agent {AGENTS.length}
          </span>
          <input
            placeholder="🔍 搜索..."
            style={{
              height: 32,
              border: "1px solid #E5E7EB",
              borderRadius: 6,
              padding: "0 10px",
              fontSize: 13,
              background: "#FFFFFF",
              width: 160,
              outline: "none",
              fontFamily: "inherit",
            }}
            onFocus={e => (e.target.style.borderColor = "#1B6B3A")}
            onBlur={e => (e.target.style.borderColor = "#E5E7EB")}
          />
        </div>
      </div>

      {/* Card grid */}
      <div style={{ flex: 1, overflowY: "auto", padding: "20px 32px 32px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
          <NewAgentCard />
          {AGENTS.map(agent => (
            <AgentCard key={agent.id} agent={agent} />
          ))}
        </div>
      </div>

      <ToastNotification
        visible={toastVisible}
        message="AP Agent · 2026-04 月结完成，点击查看 →"
        href="/agents/ap-agent/sessions/demo-1?state=complete"
        onDismiss={() => setToastVisible(false)}
      />
    </div>
  )
}
