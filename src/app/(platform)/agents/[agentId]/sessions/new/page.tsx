"use client"
import { use, useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { AgentAvatar } from "@/components/agents/AgentAvatar"
import { AGENTS } from "@/lib/mock/agents"
import { CLAIMED_PO_ROWS, PICK_TASKS } from "@/lib/mock/sessions"
import { ClaimedOrdersModal } from "@/components/session/ClaimedOrdersModal"
import { useUIStore } from "@/lib/store/useUIStore"

interface Props {
  params: Promise<{ agentId: string }>
}

export default function NewSessionPage({ params }: Props) {
  const { agentId } = use(params)
  const agent = AGENTS.find(a => a.id === agentId) ?? AGENTS[0]
  const router = useRouter()
  const [selected, setSelected] = useState<Set<string>>(new Set())
  const [inputValue, setInputValue] = useState("")
  const [pendingRefIds, setPendingRefIds] = useState<string[]>([])
  const { openClaimedOrdersModal } = useUIStore()

  // Bug #6: read sessionStorage pendingRefs set by ClaimedOrdersModal → Reference 到 Chat
  useEffect(() => {
    const raw = sessionStorage.getItem("pendingRefs")
    if (raw) {
      try {
        const ids: string[] = JSON.parse(raw)
        setPendingRefIds(ids)
        sessionStorage.removeItem("pendingRefs")  // consume once
      } catch { /* ignore parse errors */ }
    }
  }, [])

  const toggleRow = (id: string) => {
    setSelected(prev => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const handlePickTask = (href: string) => {
    router.push(`/agents/${agentId}/sessions/demo-1${href}`)
  }

  const statusBadgeStyle = (status: string): React.CSSProperties => {
    if (status.includes("待复核")) return { background: "#FFFBEB", color: "#92400E" }
    if (status.includes("待发送")) return { background: "#DBEAFE", color: "#1E40AF" }
    return { background: "#ECFDF5", color: "#0D3B1E" }
  }

  return (
    <div
      style={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "48px 24px 80px",
        background: "#FFFFFF",
        overflowY: "auto",
        position: "relative",
      }}
    >
      <div style={{ width: "100%", maxWidth: 640 }}>
        {/* Agent avatar + name */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginBottom: 28 }}>
          <AgentAvatar initials={agent.avatarInitials} size={80} />
          <div style={{ marginTop: 12, fontSize: 22, fontWeight: 600, color: "#1A1D21", display: "flex", alignItems: "center", gap: 6 }}>
            {agent.name}
            <span style={{ fontSize: 16, color: "#9CA3AF", cursor: "pointer" }}>▼</span>
          </div>
        </div>

        {/* Pending Reference chips (from ClaimedOrdersModal → sessionStorage) */}
        {pendingRefIds.length > 0 && (
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 8 }}>
            {pendingRefIds.map(id => (
              <span
                key={id}
                style={{ display: "flex", alignItems: "center", gap: 4, background: "#F7F8F9", border: "1px solid #E5E7EB", borderRadius: 6, padding: "3px 10px", fontSize: 12, fontWeight: 500, color: "#3F4550" }}
              >
                📎 {id}
                <button
                  onClick={() => setPendingRefIds(prev => prev.filter(i => i !== id))}
                  style={{ border: "none", background: "transparent", cursor: "pointer", padding: 0, fontSize: 12, color: "#9CA3AF", lineHeight: 1 }}
                  onMouseEnter={e => (e.currentTarget.style.color = "#DC2626")}
                  onMouseLeave={e => (e.currentTarget.style.color = "#9CA3AF")}
                >×</button>
              </span>
            ))}
          </div>
        )}

        {/* Input box */}
        <div style={{ border: "1px solid #E5E7EB", borderRadius: 8, background: "#FFFFFF", marginBottom: 28 }}
          onFocus={e => (e.currentTarget.style.borderColor = "#1B6B3A")}
          onBlur={e => (e.currentTarget.style.borderColor = "#E5E7EB")}
        >
          <textarea
            value={inputValue}
            onChange={e => setInputValue(e.target.value)}
            placeholder="Ask anything... (@ 引用文件)"
            rows={3}
            style={{
              width: "100%",
              border: "none",
              outline: "none",
              padding: "14px 16px",
              fontSize: 15,
              color: "#1A1D21",
              background: "transparent",
              resize: "none",
              fontFamily: "inherit",
              lineHeight: 1.5,
            }}
          />
          {/* Toolbar */}
          <div style={{ display: "flex", alignItems: "center", padding: "8px 12px", borderTop: "1px solid #F0F1F3", gap: 8 }}>
            <button style={{ width: 28, height: 28, border: "1px solid #E5E7EB", borderRadius: 4, background: "#FFFFFF", cursor: "pointer", fontSize: 14 }}>+</button>
            <span style={{ fontSize: 12, color: "#5C6370", background: "#F7F8F9", border: "1px solid #E5E7EB", borderRadius: 4, padding: "3px 8px", cursor: "pointer" }}>📁 project</span>
            <span style={{ fontSize: 12, color: "#5C6370", background: "#F7F8F9", border: "1px solid #E5E7EB", borderRadius: 4, padding: "3px 8px", cursor: "pointer" }}>Default Permission ▼</span>
            <span style={{ fontSize: 12, color: "#5C6370", background: "#F7F8F9", border: "1px solid #E5E7EB", borderRadius: 4, padding: "3px 8px", cursor: "pointer" }}>Auto ▼</span>
            <button
              onClick={() => inputValue && handlePickTask("?state=running")}
              style={{
                marginLeft: "auto",
                width: 32, height: 32,
                background: inputValue ? "#1B6B3A" : "#E5E7EB",
                border: "none", borderRadius: 6, cursor: inputValue ? "pointer" : "default",
                color: "#FFFFFF", fontSize: 16, display: "flex", alignItems: "center", justifyContent: "center",
              }}
            >
              ↓
            </button>
          </div>
        </div>

        {/* PICK A TASK */}
        <div style={{ marginBottom: 24 }}>
          <div style={{ fontSize: 12, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.5px", color: "#9CA3AF", textAlign: "center", marginBottom: 12 }}>
            PICK A TASK, ANY TASK
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
            {PICK_TASKS.map(task => (
              <button
                key={task.label}
                onClick={() => handlePickTask(task.href)}
                style={{
                  background: "#F7F8F9",
                  border: "1px solid #E5E7EB",
                  borderRadius: 8,
                  padding: "14px 16px",
                  textAlign: "left",
                  cursor: "pointer",
                  fontFamily: "inherit",
                  transition: "border-color 150ms, box-shadow 150ms",
                }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "#C5CAD2"; e.currentTarget.style.boxShadow = "0 2px 6px rgba(0,0,0,0.06)" }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "#E5E7EB"; e.currentTarget.style.boxShadow = "none" }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 4, marginBottom: 4 }}>
                  <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#1B6B3A", flexShrink: 0 }} />
                  <span style={{ fontSize: 12, color: "#5C6370" }}>AP Agent</span>
                </div>
                <div style={{ fontSize: 14, fontWeight: 500, color: "#1A1D21" }}>{task.label}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Claimed Orders Module */}
        <div style={{ border: "1px solid #E5E7EB", borderRadius: 10, overflow: "hidden" }}>
          {/* Module header */}
          <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "10px 16px", borderBottom: "1px solid #F0F1F3", background: "#FAFBFC" }}>
            <input
              type="checkbox"
              style={{ width: 14, height: 14, accentColor: "#1B6B3A", cursor: "pointer" }}
              checked={selected.size === CLAIMED_PO_ROWS.length}
              onChange={() => {
                if (selected.size === CLAIMED_PO_ROWS.length) setSelected(new Set())
                else setSelected(new Set(CLAIMED_PO_ROWS.map(r => r.id)))
              }}
            />
            <span style={{ fontSize: 14, fontWeight: 600, color: "#1A1D21" }}>我认领的订单</span>
            <span style={{ fontSize: 11, background: "#FFFBEB", color: "#92400E", padding: "2px 7px", borderRadius: 4 }}>⚠ 3 待复核</span>
            <span style={{ fontSize: 11, background: "#DBEAFE", color: "#1E40AF", padding: "2px 7px", borderRadius: 4 }}>✉ 1 待发送</span>
            <span style={{ fontSize: 11, background: "#ECFDF5", color: "#0D3B1E", padding: "2px 7px", borderRadius: 4 }}>✓ 8 已完成</span>
            <button
              onClick={openClaimedOrdersModal}
              style={{ marginLeft: "auto", fontSize: 11, color: "#5C6370", background: "#F7F8F9", border: "1px solid #E5E7EB", borderRadius: 4, padding: "3px 8px", cursor: "pointer", fontFamily: "inherit" }}
            >
              展开详情 ↗
            </button>
          </div>

          {/* Rows */}
          {CLAIMED_PO_ROWS.map(row => (
            <div
              key={row.id}
              style={{
                display: "flex",
                alignItems: "center",
                padding: "9px 16px",
                borderBottom: "1px solid #F0F1F3",
                gap: 10,
                background: selected.has(row.id) ? "#ECFDF5" : "#FFFFFF",
                transition: "background 100ms",
              }}
            >
              <input
                type="checkbox"
                checked={selected.has(row.id)}
                onChange={() => toggleRow(row.id)}
                style={{ width: 14, height: 14, accentColor: "#1B6B3A", cursor: "pointer", flexShrink: 0 }}
              />
              <span style={{ width: 70, fontSize: 13, fontWeight: 600, color: "#1A1D21", flexShrink: 0 }}>{row.id}</span>
              <span style={{ flex: 1, fontSize: 13, color: "#3F4550" }}>{row.vendor}</span>
              <span style={{ fontSize: 11, padding: "2px 7px", borderRadius: 4, ...statusBadgeStyle(row.statusText) }}>
                {row.statusText}
              </span>
              <span style={{ fontSize: 11, color: "#9CA3AF", width: 60, textAlign: "right", flexShrink: 0 }}>5 分钟前</span>
            </div>
          ))}

          {/* Footer */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 16px", background: "#FAFBFC" }}>
            <span style={{ fontSize: 11, color: "#9CA3AF" }}>显示 4 / 12 条 · 翻页 &gt;</span>
            <div style={{ display: "flex", gap: 8 }}>
              {selected.size > 0 && (
                <>
                  <button
                    onClick={() => router.push(`/agents/${agentId}/sessions/demo-1?state=multi-select`)}
                    style={{ height: 28, padding: "0 10px", background: "#1B6B3A", color: "#FFFFFF", border: "none", borderRadius: 4, fontSize: 11, cursor: "pointer", fontFamily: "inherit" }}
                  >
                    📎 Reference 到 Chat ({selected.size})
                  </button>
                  <button
                    style={{ height: 28, padding: "0 10px", background: "#FFFFFF", color: "#DC2626", border: "1px solid #FCA5A5", borderRadius: 4, fontSize: 11, cursor: "pointer", fontFamily: "inherit" }}
                  >
                    取消认领 ({selected.size})
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Disclaimer */}
      <div style={{ position: "absolute", bottom: 20, fontSize: 12, color: "#9CA3AF" }}>
        Elfen can make mistakes. Please double-check responses.
      </div>

      <ClaimedOrdersModal />
    </div>
  )
}
