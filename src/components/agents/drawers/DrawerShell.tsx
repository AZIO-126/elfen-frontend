"use client"
import { useUIStore } from "@/lib/store/useUIStore"
import { ConnectorsDrawer } from "./ConnectorsDrawer"
import { SkillsDrawer } from "./SkillsDrawer"
import { HistoryDrawer } from "./HistoryDrawer"
import { FilesDrawer } from "./FilesDrawer"
import { SettingsDrawer } from "./SettingsDrawer"
import type { Agent } from "@/lib/mock/agents"

const DRAWER_TITLES: Record<string, string> = {
  connectors: "Connectors",
  skills:     "Skills 库",
  history:    "历史会话",
  files:      "生成物",
  settings:   "设置",
}

export function DrawerShell({ agent }: { agent: Agent }) {
  const { drawerOpen, closeDrawer } = useUIStore()

  if (!drawerOpen) return null

  const content = {
    connectors: <ConnectorsDrawer agent={agent} />,
    skills:     <SkillsDrawer agent={agent} />,
    history:    <HistoryDrawer />,
    files:      <FilesDrawer />,
    settings:   <SettingsDrawer agent={agent} />,
  }[drawerOpen]

  return (
    <>
      {/* Overlay */}
      <div
        onClick={closeDrawer}
        style={{
          position: "fixed",
          inset: 0,
          background: "rgba(0,0,0,0.3)",
          zIndex: 40,
        }}
      />

      {/* Drawer panel */}
      <div
        className="slide-in-right"
        style={{
          position: "fixed",
          top: 0,
          right: 0,
          width: 420,
          height: "100vh",
          background: "#FFFFFF",
          boxShadow: "0 20px 60px rgba(0,0,0,0.15)",
          zIndex: 50,
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: "18px 24px",
            borderBottom: "1px solid #E5E7EB",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexShrink: 0,
          }}
        >
          <div style={{ fontSize: 18, fontWeight: 600, color: "#1A1D21" }}>
            {DRAWER_TITLES[drawerOpen]}
          </div>
          <button
            onClick={closeDrawer}
            style={{
              width: 28, height: 28,
              border: "none",
              background: "transparent",
              cursor: "pointer",
              fontSize: 18,
              color: "#9CA3AF",
              borderRadius: 4,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              lineHeight: 1,
            }}
            onMouseEnter={e => (e.currentTarget.style.background = "#F0F1F3")}
            onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
          >
            ×
          </button>
        </div>

        {/* Content */}
        <div style={{ flex: 1, overflowY: "auto", padding: 24 }}>
          {content}
        </div>
      </div>
    </>
  )
}
