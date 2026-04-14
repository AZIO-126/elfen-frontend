"use client"

import type { Agent } from "@/lib/mock/agents"

const PREINSTALLED = [
  { name: "Outlook",   status: "connected", icon: "📧" },
  { name: "MAX ERP",   status: "connected", icon: "🏭" },
  { name: "仓库系统",  status: "connected", icon: "📦" },
  { name: "Export+GP", status: "connected", icon: "📤" },
]

export function ConnectorsDrawer({ agent }: { agent: Agent }) {
  return (
    <div>
      <div style={{ fontSize: 12, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.5px", color: "#5C6370", marginBottom: 12 }}>
        🔒 Elfen 预装 · {PREINSTALLED.length} 个
      </div>

      {PREINSTALLED.map(c => (
        <div
          key={c.name}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "10px 14px",
            background: "#F7F8F9",
            borderRadius: 6,
            marginBottom: 8,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ fontSize: 18 }}>{c.icon}</span>
            <div>
              <div style={{ fontSize: 14, fontWeight: 500, color: "#1A1D21" }}>{c.name}</div>
              <div style={{ fontSize: 11, color: "#1B6B3A", marginTop: 1 }}>● 已连接</div>
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <button
              style={{
                height: 28,
                padding: "0 10px",
                border: "1px solid #E5E7EB",
                borderRadius: 4,
                fontSize: 12,
                background: "#FFFFFF",
                cursor: "pointer",
                fontFamily: "inherit",
                color: "#3F4550",
              }}
            >
              测试
            </button>
            <span style={{ color: "#9CA3AF", fontSize: 14 }}>🔒</span>
          </div>
        </div>
      ))}

      <div style={{ borderTop: "1px solid #E5E7EB", marginTop: 20, paddingTop: 20 }}>
        <div style={{ fontSize: 12, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.5px", color: "#5C6370", marginBottom: 12 }}>
          ✨ 我自己添加的
        </div>
        <p style={{ fontSize: 12, color: "#9CA3AF", marginBottom: 12 }}>你还没有添加自己的 Connector。</p>
        <button
          style={{
            width: "100%",
            height: 36,
            border: "1px dashed #C5CAD2",
            borderRadius: 6,
            fontSize: 14,
            color: "#5C6370",
            background: "transparent",
            cursor: "pointer",
            fontFamily: "inherit",
            transition: "border-color 150ms, color 150ms",
          }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = "#1B6B3A"; e.currentTarget.style.color = "#1B6B3A" }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = "#C5CAD2"; e.currentTarget.style.color = "#5C6370" }}
        >
          + 添加我自己的 Connector
        </button>
      </div>
    </div>
  )
}
