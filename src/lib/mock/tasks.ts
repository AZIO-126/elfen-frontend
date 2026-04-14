export type TaskStatus = "pending_review" | "pending_send" | "pending_approval" | "done"
export type AgentId = "ap-agent" | "pbp-agent"

// ─── Agent config for task center filtering ───────────────────
// hasClaimLogic: whether Level 1 (owner tabs) should be shown
// statusTabs: Level 2 agent-specific status options
export const AGENT_CONFIG: Record<AgentId, {
  label: string
  color: "green" | "amber"
  hasClaimLogic: boolean
  statusTabs: { key: TaskStatus | "all"; label: string }[]
}> = {
  "ap-agent": {
    label: "AP Agent",
    color: "green",
    hasClaimLogic: true,
    statusTabs: [
      { key: "all",            label: "全部"     },
      { key: "pending_review", label: "⚠ 待复核" },
      { key: "pending_send",   label: "✉ 待发送"  },
      { key: "done",           label: "✓ 已完成"  },
    ],
  },
  "pbp-agent": {
    label: "PBP Agent",
    color: "amber",
    hasClaimLogic: false,
    statusTabs: [
      { key: "all",              label: "全部"    },
      { key: "pending_approval", label: "🔄 待审批" },
      { key: "done",             label: "✓ 已完成" },
    ],
  },
}

export type OwnerFilter = "mine" | "unclaimed" | "all"

export interface GlobalTask {
  id: string
  agentId: AgentId
  title: string
  detail: string
  status: TaskStatus
  owner: { name: string; initial: string; color: string } | null
  updatedAt: string
}

export const GLOBAL_TASKS: GlobalTask[] = [
  {
    id: "t1",
    agentId: "ap-agent",
    title: "PO-1025 · Acme Aero · 数量不匹配",
    detail: "Invoice INV-8805 数量 120 vs PO 数量 100 · 差异 20%",
    status: "pending_review",
    owner: { name: "Stella", initial: "S", color: "#1B6B3A" },
    updatedAt: "5 分钟前",
  },
  {
    id: "t2",
    agentId: "ap-agent",
    title: "PO-1024 · DeltaMach · 发票未收到",
    detail: "货已入库 3/8，发票超期 30 天未收到",
    status: "pending_review",
    owner: { name: "Stella", initial: "S", color: "#1B6B3A" },
    updatedAt: "5 分钟前",
  },
  {
    id: "t3",
    agentId: "ap-agent",
    title: "PO-1031 · NovaTech · 发票未收到",
    detail: "货已入库 3/22，发票超期 20 天未收到",
    status: "pending_review",
    owner: { name: "Stella", initial: "S", color: "#1B6B3A" },
    updatedAt: "5 分钟前",
  },
  {
    id: "t4",
    agentId: "pbp-agent",
    title: "Raytheon-Q2 · Milestone 3 · 验收文件缺失",
    detail: "里程碑 3 已完工，但验收文件未上传到系统",
    status: "pending_approval",
    owner: { name: "Peter", initial: "P", color: "#2563EB" },
    updatedAt: "12 分钟前",
  },
  {
    id: "t5",
    agentId: "ap-agent",
    title: "PO-1045 · SkyForge · 发票未收到",
    detail: "货已入库 3/25，发票超期 17 天未收到",
    status: "pending_review",
    owner: { name: "Stella", initial: "S", color: "#1B6B3A" },
    updatedAt: "5 分钟前",
  },
  {
    id: "t6",
    agentId: "ap-agent",
    title: "PO-1031 · NovaTech · 催函待发送",
    detail: "催函已生成，等待发送确认",
    status: "pending_send",
    owner: { name: "Stella", initial: "S", color: "#1B6B3A" },
    updatedAt: "2 分钟前",
  },
  {
    id: "t7",
    agentId: "ap-agent",
    title: "PO-1024 · DeltaMach · 催函待发送",
    detail: "催函已生成，等待发送确认",
    status: "pending_send",
    owner: null,   // unclaimed
    updatedAt: "2 分钟前",
  },
  {
    id: "t8",
    agentId: "pbp-agent",
    title: "Raytheon-Q2 · Milestone 2 · 付款待审批",
    detail: "里程碑 2 已验收，等待财务审批付款",
    status: "pending_approval",
    owner: { name: "Peter", initial: "P", color: "#2563EB" },
    updatedAt: "1 小时前",
  },
]

// ─── Derived counts (for badges) ──────────────────────────────
export function getStatusCounts(agentId: AgentId) {
  const tasks = GLOBAL_TASKS.filter(t => t.agentId === agentId)
  return {
    pending_review:   tasks.filter(t => t.status === "pending_review").length,
    pending_send:     tasks.filter(t => t.status === "pending_send").length,
    pending_approval: tasks.filter(t => t.status === "pending_approval").length,
    done:             0,
  }
}
