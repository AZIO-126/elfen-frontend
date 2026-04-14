"use client"
import { useState } from "react"
import type { Agent } from "@/lib/mock/agents"

export function SettingsDrawer({ agent }: { agent: Agent }) {
  const [enabled, setEnabled] = useState(true)
  const [notifications, setNotifications] = useState(true)

  return (
    <div>
      {/* Enable/Disable */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 0", borderBottom: "1px solid #F0F1F3" }}>
        <div>
          <div style={{ fontSize: 14, fontWeight: 500, color: "#1A1D21" }}>启用 Agent</div>
          <div style={{ fontSize: 12, color: "#9CA3AF", marginTop: 2 }}>禁用后该 Agent 将停止接受新会话</div>
        </div>
        <button
          onClick={() => setEnabled(e => !e)}
          style={{
            width: 44, height: 24,
            borderRadius: 12,
            background: enabled ? "#1B6B3A" : "#E5E7EB",
            border: "none", cursor: "pointer",
            position: "relative", transition: "background 200ms",
          }}
        >
          <span style={{
            position: "absolute", top: 2,
            left: enabled ? 22 : 2,
            width: 20, height: 20,
            borderRadius: "50%",
            background: "#FFFFFF",
            boxShadow: "0 1px 3px rgba(0,0,0,0.2)",
            transition: "left 200ms",
          }} />
        </button>
      </div>

      {/* Notifications */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 0", borderBottom: "1px solid #F0F1F3" }}>
        <div>
          <div style={{ fontSize: 14, fontWeight: 500, color: "#1A1D21" }}>通知</div>
          <div style={{ fontSize: 12, color: "#9CA3AF", marginTop: 2 }}>异常任务发送通知到 Outlook</div>
        </div>
        <button
          onClick={() => setNotifications(n => !n)}
          style={{
            width: 44, height: 24,
            borderRadius: 12,
            background: notifications ? "#1B6B3A" : "#E5E7EB",
            border: "none", cursor: "pointer",
            position: "relative", transition: "background 200ms",
          }}
        >
          <span style={{
            position: "absolute", top: 2,
            left: notifications ? 22 : 2,
            width: 20, height: 20,
            borderRadius: "50%",
            background: "#FFFFFF",
            boxShadow: "0 1px 3px rgba(0,0,0,0.2)",
            transition: "left 200ms",
          }} />
        </button>
      </div>

      {/* Version info */}
      <div style={{ padding: "14px 0", borderBottom: "1px solid #F0F1F3" }}>
        <div style={{ fontSize: 14, fontWeight: 500, color: "#1A1D21", marginBottom: 8 }}>版本信息</div>
        <div style={{ fontSize: 12, color: "#5C6370" }}>当前版本：{agent.version}</div>
        <div style={{ fontSize: 12, color: "#9CA3AF", marginTop: 4 }}>最后更新：2026-04-12</div>
      </div>

      {/* Danger zone */}
      <div style={{ padding: "20px 0" }}>
        <div style={{ fontSize: 12, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.5px", color: "#DC2626", marginBottom: 12 }}>
          危险区域
        </div>
        <button
          style={{
            width: "100%", height: 36,
            border: "1px solid #DC2626",
            borderRadius: 6, fontSize: 14,
            color: "#DC2626", background: "transparent",
            cursor: "pointer", fontFamily: "inherit",
            transition: "background 150ms",
          }}
          onMouseEnter={e => { e.currentTarget.style.background = "#FEF2F2" }}
          onMouseLeave={e => { e.currentTarget.style.background = "transparent" }}
        >
          卸载此 Agent
        </button>
      </div>
    </div>
  )
}
