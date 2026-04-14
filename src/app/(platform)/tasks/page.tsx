"use client"
import { useState } from "react"
import { TopBar } from "@/components/layout/TopBar"
import { GLOBAL_TASKS, type TaskStatus } from "@/lib/mock/tasks"

const STATUS_TABS: { key: TaskStatus; label: string; count: number }[] = [
  { key: "pending_review",   label: "⚠ 待复核",  count: GLOBAL_TASKS.filter(t => t.status === "pending_review").length   },
  { key: "pending_send",     label: "✉ 待发送",  count: GLOBAL_TASKS.filter(t => t.status === "pending_send").length     },
  { key: "pending_approval", label: "🔄 待审批", count: GLOBAL_TASKS.filter(t => t.status === "pending_approval").length },
  { key: "done",             label: "✓ 已完成",  count: 18 },
]

const OWNER_FILTERS = ["我的", "未认领", "全部"] as const

const badgeStyle = (status: TaskStatus): React.CSSProperties => {
  switch (status) {
    case "pending_review":   return { background: "#FEF3C7", color: "#92400E" }
    case "pending_send":     return { background: "#DBEAFE", color: "#1E40AF" }
    case "pending_approval": return { background: "#F0F1F3", color: "#3F4550" }
    default:                 return { background: "#ECFDF5", color: "#0D3B1E" }
  }
}

const badgeText = (status: TaskStatus) => {
  const map: Record<TaskStatus, string> = {
    pending_review:   "⚠ 待复核",
    pending_send:     "✉ 待发送",
    pending_approval: "🔄 待审批",
    done:             "✓ 已完成",
  }
  return map[status]
}

export default function TaskCenterPage() {
  const [activeTab, setActiveTab] = useState<TaskStatus>("pending_review")
  const [ownerFilter, setOwnerFilter] = useState<"我的" | "未认领" | "全部">("我的")
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set())

  const filteredTasks = GLOBAL_TASKS.filter(t => t.status === activeTab)

  const toggleSelect = (id: string) => {
    setSelectedIds(prev => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const selectAll = () => {
    if (selectedIds.size === filteredTasks.length) setSelectedIds(new Set())
    else setSelectedIds(new Set(filteredTasks.map(t => t.id)))
  }

  return (
    <div className="flex flex-col h-full overflow-hidden">
      <TopBar
        breadcrumbs={[{ label: "任务中心" }]}
        pill={{ text: "✉ 2 待发送", variant: "info" }}
      />

      <div style={{ flex: 1, overflowY: "auto", padding: "24px 32px" }}>
        {/* Page header */}
        <h1 style={{ fontSize: 22, fontWeight: 600, color: "#1A1D21", margin: "0 0 4px" }}>任务中心</h1>
        <p style={{ fontSize: 13, color: "#5C6370", margin: "0 0 20px" }}>跨所有 Agent 的待办，按状态分组</p>

        {/* Controls */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
          {/* Tabs */}
          <div style={{ display: "flex", background: "#F0F1F3", borderRadius: 8, padding: 3, gap: 2 }}>
            {STATUS_TABS.map(tab => (
              <button
                key={tab.key}
                onClick={() => { setActiveTab(tab.key); setSelectedIds(new Set()) }}
                style={{
                  padding: "6px 12px",
                  borderRadius: 6,
                  border: "none",
                  cursor: "pointer",
                  fontSize: 13,
                  fontWeight: activeTab === tab.key ? 600 : 500,
                  background: activeTab === tab.key ? "#FFFFFF" : "transparent",
                  color: activeTab === tab.key ? "#1A1D21" : "#5C6370",
                  boxShadow: activeTab === tab.key ? "0 1px 3px rgba(0,0,0,0.06)" : "none",
                  fontFamily: "inherit",
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                }}
              >
                {tab.label}
                {tab.count > 0 && activeTab !== "done" && (
                  <span style={{
                    fontSize: 11,
                    fontWeight: 600,
                    background: activeTab === tab.key ? "#1B6B3A" : "#C5CAD2",
                    color: "#FFFFFF",
                    padding: "1px 5px",
                    borderRadius: 10,
                    minWidth: 18,
                    textAlign: "center",
                  }}>
                    {tab.count}
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Filters */}
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            {OWNER_FILTERS.map(f => (
              <button
                key={f}
                onClick={() => setOwnerFilter(f)}
                style={{
                  height: 30,
                  padding: "0 10px",
                  borderRadius: 4,
                  border: ownerFilter === f ? "1px solid #1B6B3A" : "1px solid #E5E7EB",
                  cursor: "pointer",
                  fontSize: 12,
                  fontWeight: 500,
                  background: ownerFilter === f ? "#ECFDF5" : "#FFFFFF",
                  color: ownerFilter === f ? "#1B6B3A" : "#5C6370",
                  fontFamily: "inherit",
                }}
              >
                {f === "我的" ? "👤 " : ""}{f}
              </button>
            ))}
            <span style={{ color: "#E5E7EB", margin: "0 4px" }}>|</span>
            <select style={{ height: 30, border: "1px solid #E5E7EB", borderRadius: 4, fontSize: 12, padding: "0 8px", background: "#FFFFFF", fontFamily: "inherit" }}>
              <option>全部 Agent ▼</option>
              <option>AP Agent</option>
              <option>PBP Agent</option>
            </select>
            <select style={{ height: 30, border: "1px solid #E5E7EB", borderRadius: 4, fontSize: 12, padding: "0 8px", background: "#FFFFFF", fontFamily: "inherit" }}>
              <option>时间 ↓</option>
              <option>时间 ↑</option>
            </select>
          </div>
        </div>

        {/* Select all header + bulk actions */}
        <div style={{ display: "flex", alignItems: "center", padding: "8px 0", marginBottom: 8, gap: 8 }}>
          <input
            type="checkbox"
            checked={selectedIds.size === filteredTasks.length && filteredTasks.length > 0}
            onChange={selectAll}
            style={{ width: 16, height: 16, accentColor: "#1B6B3A", cursor: "pointer" }}
          />
          <span style={{ fontSize: 13, color: "#5C6370" }}>全选</span>
          {selectedIds.size > 0 && (
            <div style={{ display: "flex", gap: 8, marginLeft: "auto" }}>
              <button
                style={{ height: 28, padding: "0 12px", background: "#FFFFFF", border: "1px solid #DC2626", borderRadius: 4, fontSize: 12, color: "#DC2626", cursor: "pointer", fontFamily: "inherit" }}
              >
                取消认领 ({selectedIds.size})
              </button>
            </div>
          )}
        </div>

        {/* Task list */}
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {filteredTasks.length === 0 ? (
            <div style={{ textAlign: "center", padding: "60px 0", color: "#9CA3AF", fontSize: 14 }}>
              暂无待处理任务 ✓
            </div>
          ) : (
            filteredTasks.map(task => (
              <div
                key={task.id}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  background: selectedIds.has(task.id) ? "#ECFDF5" : "#FFFFFF",
                  border: "1px solid #E5E7EB",
                  borderRadius: 8,
                  padding: "14px 20px",
                  boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
                  transition: "background 100ms, box-shadow 200ms",
                  cursor: "pointer",
                }}
                onMouseEnter={e => {
                  if (!selectedIds.has(task.id)) {
                    (e.currentTarget as HTMLDivElement).style.boxShadow = "0 4px 12px rgba(0,0,0,0.08)"
                    ;(e.currentTarget as HTMLDivElement).style.background = "#FAFBFC"
                  }
                }}
                onMouseLeave={e => {
                  if (!selectedIds.has(task.id)) {
                    (e.currentTarget as HTMLDivElement).style.boxShadow = "0 1px 3px rgba(0,0,0,0.06)"
                    ;(e.currentTarget as HTMLDivElement).style.background = "#FFFFFF"
                  }
                }}
              >
                {/* Checkbox */}
                <input
                  type="checkbox"
                  checked={selectedIds.has(task.id)}
                  onChange={() => toggleSelect(task.id)}
                  style={{ width: 16, height: 16, accentColor: "#1B6B3A", cursor: "pointer", flexShrink: 0 }}
                  onClick={e => e.stopPropagation()}
                />

                {/* Agent badge */}
                <span style={{
                  fontSize: 11,
                  fontWeight: 600,
                  padding: "3px 8px",
                  borderRadius: 999,
                  flexShrink: 0,
                  background: task.agentColor === "green" ? "#D1FAE5" : "#FEF3C7",
                  color: task.agentColor === "green" ? "#0D3B1E" : "#92400E",
                }}>
                  <span style={{
                    width: 6, height: 6, borderRadius: "50%",
                    background: task.agentColor === "green" ? "#1B6B3A" : "#D97706",
                    display: "inline-block", marginRight: 5,
                  }} />
                  {task.agentLabel}
                </span>

                {/* Task info */}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 14, fontWeight: 500, color: "#1A1D21", marginBottom: 2 }}>{task.title}</div>
                  <div style={{ fontSize: 12, color: "#5C6370", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{task.detail}</div>
                </div>

                {/* Status badge */}
                <span style={{ fontSize: 11, padding: "3px 8px", borderRadius: 4, flexShrink: 0, ...badgeStyle(task.status) }}>
                  {badgeText(task.status)}
                </span>

                {/* Owner */}
                <div style={{ display: "flex", alignItems: "center", gap: 5, width: 80, flexShrink: 0 }}>
                  {task.owner ? (
                    <>
                      <div style={{ width: 20, height: 20, borderRadius: "50%", background: task.owner.color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 600, color: "#FFFFFF" }}>
                        {task.owner.initial}
                      </div>
                      <span style={{ fontSize: 12, color: "#3F4550" }}>{task.owner.name}</span>
                    </>
                  ) : (
                    <>
                      <div style={{ width: 20, height: 20, borderRadius: "50%", background: "#E5E7EB", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, color: "#9CA3AF" }}>?</div>
                      <span style={{ fontSize: 12, color: "#9CA3AF" }}>未认领</span>
                    </>
                  )}
                </div>

                {/* Time */}
                <span style={{ fontSize: 12, color: "#9CA3AF", width: 70, textAlign: "right", flexShrink: 0 }}>{task.updatedAt}</span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
