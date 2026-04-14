"use client"
import { useState } from "react"
import { TopBar } from "@/components/layout/TopBar"
import {
  GLOBAL_TASKS,
  AGENT_CONFIG,
  getStatusCounts,
  type TaskStatus,
  type AgentId,
  type OwnerFilter,
} from "@/lib/mock/tasks"

// ─── Types ─────────────────────────────────────────────────────
type AgentFilter = "all" | AgentId
type StatusFilter = TaskStatus | "all"

// ─── Status badge styles ────────────────────────────────────────
const statusBadge = (status: TaskStatus): React.CSSProperties => {
  switch (status) {
    case "pending_review":   return { background: "#FEF3C7", color: "#92400E" }
    case "pending_send":     return { background: "#DBEAFE", color: "#1E40AF" }
    case "pending_approval": return { background: "#F0F1F3", color: "#3F4550" }
    case "done":             return { background: "#ECFDF5", color: "#0D3B1E" }
  }
}

const statusLabel = (status: TaskStatus) => {
  const m: Record<TaskStatus, string> = {
    pending_review:   "⚠ 待复核",
    pending_send:     "✉ 待发送",
    pending_approval: "🔄 待审批",
    done:             "✓ 已完成",
  }
  return m[status]
}

// ─── Segmented tabs component ───────────────────────────────────
function SegmentedTabs<T extends string>({
  options, value, onChange,
}: {
  options: { key: T; label: string; badge?: number }[]
  value: T
  onChange: (v: T) => void
}) {
  return (
    <div style={{ display: "flex", background: "#F0F1F3", borderRadius: 8, padding: 3, gap: 2 }}>
      {options.map(opt => {
        const active = opt.key === value
        return (
          <button
            key={opt.key}
            onClick={() => onChange(opt.key)}
            style={{
              padding: "6px 12px",
              borderRadius: 6,
              border: "none",
              cursor: "pointer",
              fontSize: 13,
              fontWeight: active ? 600 : 500,
              background: active ? "#FFFFFF" : "transparent",
              color: active ? "#1A1D21" : "#5C6370",
              boxShadow: active ? "0 1px 3px rgba(0,0,0,0.06)" : "none",
              fontFamily: "inherit",
              display: "flex",
              alignItems: "center",
              gap: 6,
              transition: "all 150ms",
            }}
          >
            {opt.label}
            {opt.badge != null && opt.badge > 0 && (
              <span style={{
                fontSize: 11,
                fontWeight: 600,
                background: active ? "#1B6B3A" : "#C5CAD2",
                color: "#FFFFFF",
                padding: "1px 5px",
                borderRadius: 10,
                minWidth: 18,
                textAlign: "center",
              }}>
                {opt.badge}
              </span>
            )}
          </button>
        )
      })}
    </div>
  )
}

// ─── Main page ─────────────────────────────────────────────────
export default function TaskCenterPage() {
  // Level 0: which agent
  const [agentFilter, setAgentFilter] = useState<AgentFilter>("all")
  // Level 1: owner (only for agents with claim logic)
  const [ownerTab, setOwnerTab] = useState<OwnerFilter>("mine")
  // Level 2: status (only for specific agents)
  const [statusTab, setStatusTab] = useState<StatusFilter>("all")
  // Sort
  const [sortOrder, setSortOrder] = useState<"desc" | "asc">("desc")

  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set())

  // Derived config
  const agentCfg = agentFilter !== "all" ? AGENT_CONFIG[agentFilter] : null
  const showOwnerTabs  = agentCfg?.hasClaimLogic ?? false
  const showStatusTabs = agentCfg != null

  // ── Filtering ──────────────────────────────────────────────
  const filteredTasks = GLOBAL_TASKS.filter(task => {
    // Level 0
    if (agentFilter !== "all" && task.agentId !== agentFilter) return false

    // Level 1 (owner)
    if (showOwnerTabs) {
      if (ownerTab === "mine"      && task.owner?.name !== "Stella") return false
      if (ownerTab === "unclaimed" && task.owner !== null)            return false
      // "all" → no filter
    }

    // Level 2 (status)
    if (showStatusTabs && statusTab !== "all") {
      if (task.status !== statusTab) return false
    }

    return true
  })

  // ── Selection ─────────────────────────────────────────────
  const toggleSelect = (id: string) => {
    setSelectedIds(prev => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })
  }
  const selectAll = () => {
    setSelectedIds(
      selectedIds.size === filteredTasks.length
        ? new Set()
        : new Set(filteredTasks.map(t => t.id))
    )
  }

  // Reset level-1/2 when agent changes
  const handleAgentChange = (agent: AgentFilter) => {
    setAgentFilter(agent)
    setOwnerTab("mine")
    setStatusTab("all")
    setSelectedIds(new Set())
  }

  // Counts for status tab badges
  const counts = agentFilter !== "all" ? getStatusCounts(agentFilter) : null

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* No persistent pill per PRD v5 §11.1 — TopBar shows event toasts */}
      <TopBar breadcrumbs={[{ label: "任务中心" }]} />

      <div style={{ flex: 1, overflowY: "auto", padding: "24px 32px" }}>
        {/* Page header */}
        <h1 style={{ fontSize: 22, fontWeight: 600, color: "#1A1D21", margin: "0 0 4px" }}>
          任务中心
        </h1>
        <p style={{ fontSize: 13, color: "#5C6370", margin: "0 0 20px" }}>
          跨所有 Agent 的待办
        </p>

        {/* ── Controls ── */}
        <div style={{ marginBottom: 16 }}>
          {/* Row 1: Level 1 + Level 0 on same row, space-between */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
            {/* Level 1: Owner tabs (conditional) */}
            <div>
              {showOwnerTabs && (
                <SegmentedTabs<OwnerFilter>
                  value={ownerTab}
                  onChange={v => { setOwnerTab(v); setSelectedIds(new Set()) }}
                  options={[
                    { key: "mine",      label: "👤 我的"  },
                    { key: "unclaimed", label: "未认领"    },
                    { key: "all",       label: "全部"      },
                  ]}
                />
              )}
            </div>

            {/* Level 0: Agent selector + sort (always right-aligned) */}
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <select
                value={agentFilter}
                onChange={e => handleAgentChange(e.target.value as AgentFilter)}
                style={{
                  height: 32,
                  border: "1px solid #E5E7EB",
                  borderRadius: 6,
                  fontSize: 12,
                  fontWeight: 500,
                  padding: "0 10px",
                  background: "#FFFFFF",
                  fontFamily: "inherit",
                  color: "#3F4550",
                  cursor: "pointer",
                }}
              >
                <option value="all">全部 Agent ▼</option>
                <option value="ap-agent">AP Agent</option>
                <option value="pbp-agent">PBP Agent</option>
              </select>
              <select
                value={sortOrder}
                onChange={e => setSortOrder(e.target.value as "desc" | "asc")}
                style={{
                  height: 32,
                  border: "1px solid #E5E7EB",
                  borderRadius: 6,
                  fontSize: 12,
                  padding: "0 10px",
                  background: "#FFFFFF",
                  fontFamily: "inherit",
                  color: "#3F4550",
                  cursor: "pointer",
                }}
              >
                <option value="desc">时间 ↓</option>
                <option value="asc">时间 ↑</option>
              </select>
            </div>
          </div>

          {/* Level 2: Agent-specific status tabs (conditional) */}
          {showStatusTabs && agentCfg && (
            <SegmentedTabs<StatusFilter>
              value={statusTab}
              onChange={v => { setStatusTab(v); setSelectedIds(new Set()) }}
              options={agentCfg.statusTabs.map(tab => ({
                key: tab.key as StatusFilter,
                label: tab.label,
                badge: tab.key !== "all" && tab.key !== "done" && counts
                  ? counts[tab.key as TaskStatus]
                  : undefined,
              }))}
            />
          )}
        </div>

        {/* Select all + bulk actions */}
        <div style={{ display: "flex", alignItems: "center", padding: "8px 0", marginBottom: 8, gap: 8, minHeight: 36 }}>
          <input
            type="checkbox"
            checked={filteredTasks.length > 0 && selectedIds.size === filteredTasks.length}
            onChange={selectAll}
            style={{ width: 16, height: 16, accentColor: "#1B6B3A", cursor: "pointer" }}
          />
          <span style={{ fontSize: 13, color: "#5C6370" }}>全选</span>
          {selectedIds.size > 0 && (
            <div style={{ display: "flex", gap: 8, marginLeft: "auto" }}>
              <button
                style={{
                  height: 30,
                  padding: "0 12px",
                  background: "#FFFFFF",
                  border: "1px solid #DC2626",
                  borderRadius: 4,
                  fontSize: 12,
                  color: "#DC2626",
                  cursor: "pointer",
                  fontFamily: "inherit",
                }}
              >
                取消认领 ({selectedIds.size})
              </button>
              <button
                style={{
                  height: 30,
                  padding: "0 12px",
                  background: "#1B6B3A",
                  border: "none",
                  borderRadius: 4,
                  fontSize: 12,
                  color: "#FFFFFF",
                  cursor: "pointer",
                  fontFamily: "inherit",
                }}
              >
                📎 Reference 到 Chat ({selectedIds.size})
              </button>
            </div>
          )}
        </div>

        {/* Task list */}
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {filteredTasks.length === 0 ? (
            <div style={{ textAlign: "center", padding: "60px 0", color: "#9CA3AF" }}>
              <div style={{ fontSize: 32, marginBottom: 12 }}>✓</div>
              <div style={{ fontSize: 14 }}>暂无匹配的任务</div>
            </div>
          ) : (
            filteredTasks.map(task => {
              const cfg = AGENT_CONFIG[task.agentId]
              const isSelected = selectedIds.has(task.id)

              return (
                <div
                  key={task.id}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    background: isSelected ? "#ECFDF5" : "#FFFFFF",
                    border: `1px solid ${isSelected ? "#A7F3C9" : "#E5E7EB"}`,
                    borderRadius: 8,
                    padding: "14px 20px",
                    boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
                    transition: "background 100ms, border-color 100ms, box-shadow 200ms",
                    cursor: "default",
                  }}
                  onMouseEnter={e => {
                    if (!isSelected) {
                      (e.currentTarget as HTMLDivElement).style.boxShadow = "0 4px 12px rgba(0,0,0,0.08)"
                    }
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLDivElement).style.boxShadow = "0 1px 3px rgba(0,0,0,0.06)"
                  }}
                >
                  {/* Checkbox */}
                  <input
                    type="checkbox"
                    checked={isSelected}
                    onChange={() => toggleSelect(task.id)}
                    style={{ width: 16, height: 16, accentColor: "#1B6B3A", cursor: "pointer", flexShrink: 0 }}
                    onClick={e => e.stopPropagation()}
                  />

                  {/* Agent badge */}
                  <span style={{
                    fontSize: 11,
                    fontWeight: 600,
                    padding: "3px 9px",
                    borderRadius: 999,
                    flexShrink: 0,
                    display: "flex",
                    alignItems: "center",
                    gap: 4,
                    background: cfg.color === "green" ? "#D1FAE5" : "#FEF3C7",
                    color:      cfg.color === "green" ? "#0D3B1E" : "#92400E",
                  }}>
                    <span style={{
                      width: 6, height: 6, borderRadius: "50%", flexShrink: 0,
                      background: cfg.color === "green" ? "#1B6B3A" : "#D97706",
                    }} />
                    {cfg.label}
                  </span>

                  {/* Task info */}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 14, fontWeight: 500, color: "#1A1D21", marginBottom: 3 }}>
                      {task.title}
                    </div>
                    <div style={{ fontSize: 12, color: "#5C6370", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                      {task.detail}
                    </div>
                  </div>

                  {/* Status badge (Agent-defined, not global) */}
                  <span style={{
                    fontSize: 11,
                    fontWeight: 500,
                    padding: "3px 9px",
                    borderRadius: 4,
                    flexShrink: 0,
                    ...statusBadge(task.status),
                  }}>
                    {statusLabel(task.status)}
                  </span>

                  {/* Owner */}
                  <div style={{ display: "flex", alignItems: "center", gap: 5, width: 80, flexShrink: 0 }}>
                    {task.owner ? (
                      <>
                        <div style={{
                          width: 20, height: 20,
                          borderRadius: "50%",
                          background: task.owner.color,
                          display: "flex", alignItems: "center", justifyContent: "center",
                          fontSize: 10, fontWeight: 600, color: "#FFFFFF", flexShrink: 0,
                        }}>
                          {task.owner.initial}
                        </div>
                        <span style={{ fontSize: 12, color: "#3F4550" }}>{task.owner.name}</span>
                      </>
                    ) : (
                      <>
                        <div style={{
                          width: 20, height: 20,
                          borderRadius: "50%",
                          background: "#E5E7EB",
                          display: "flex", alignItems: "center", justifyContent: "center",
                          fontSize: 11, color: "#9CA3AF", flexShrink: 0,
                        }}>?</div>
                        <span style={{ fontSize: 12, color: "#9CA3AF" }}>未认领</span>
                      </>
                    )}
                  </div>

                  {/* Time */}
                  <span style={{ fontSize: 12, color: "#9CA3AF", width: 70, textAlign: "right", flexShrink: 0 }}>
                    {task.updatedAt}
                  </span>
                </div>
              )
            })
          )}
        </div>
      </div>
    </div>
  )
}
