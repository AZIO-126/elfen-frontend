export type TaskStatus = "pending_review" | "pending_send" | "pending_approval" | "done"

export interface GlobalTask {
  id: string
  agentId: "ap-agent" | "pbp-agent"
  agentLabel: string
  agentColor: "green" | "amber"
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
    agentLabel: "AP Agent",
    agentColor: "green",
    title: "PO-1025 · Acme Aero · 数量不匹配",
    detail: "Invoice INV-8805 数量 120 vs PO 数量 100 · 差异 20%",
    status: "pending_review",
    owner: { name: "Stella", initial: "S", color: "#1B6B3A" },
    updatedAt: "5 分钟前",
  },
  {
    id: "t2",
    agentId: "ap-agent",
    agentLabel: "AP Agent",
    agentColor: "green",
    title: "PO-1024 · DeltaMach · 发票未收到",
    detail: "货已入库 3/8，发票超期 30 天未收到",
    status: "pending_review",
    owner: { name: "Stella", initial: "S", color: "#1B6B3A" },
    updatedAt: "5 分钟前",
  },
  {
    id: "t3",
    agentId: "ap-agent",
    agentLabel: "AP Agent",
    agentColor: "green",
    title: "PO-1031 · NovaTech · 发票未收到",
    detail: "货已入库 3/22，发票超期 20 天未收到",
    status: "pending_review",
    owner: { name: "Stella", initial: "S", color: "#1B6B3A" },
    updatedAt: "5 分钟前",
  },
  {
    id: "t4",
    agentId: "pbp-agent",
    agentLabel: "PBP Agent",
    agentColor: "amber",
    title: "Raytheon-Q2 · Milestone 3 · 验收文件缺失",
    detail: "里程碑 3 已完工，但验收文件未上传到系统",
    status: "pending_review",
    owner: { name: "Peter", initial: "P", color: "#2563EB" },
    updatedAt: "12 分钟前",
  },
  {
    id: "t5",
    agentId: "ap-agent",
    agentLabel: "AP Agent",
    agentColor: "green",
    title: "PO-1045 · SkyForge · 发票未收到",
    detail: "货已入库 3/25，发票超期 17 天未收到",
    status: "pending_review",
    owner: { name: "Stella", initial: "S", color: "#1B6B3A" },
    updatedAt: "5 分钟前",
  },
  {
    id: "t6",
    agentId: "ap-agent",
    agentLabel: "AP Agent",
    agentColor: "green",
    title: "PO-1031 · NovaTech · 催函待发送",
    detail: "催函已生成，等待发送确认",
    status: "pending_send",
    owner: { name: "Stella", initial: "S", color: "#1B6B3A" },
    updatedAt: "2 分钟前",
  },
  {
    id: "t7",
    agentId: "ap-agent",
    agentLabel: "AP Agent",
    agentColor: "green",
    title: "PO-1024 · DeltaMach · 催函待发送",
    detail: "催函已生成，等待发送确认",
    status: "pending_send",
    owner: null,
    updatedAt: "2 分钟前",
  },
  {
    id: "t8",
    agentId: "pbp-agent",
    agentLabel: "PBP Agent",
    agentColor: "amber",
    title: "Raytheon-Q2 · Milestone 2 · 付款待审批",
    detail: "里程碑 2 已验收，等待财务审批付款",
    status: "pending_approval",
    owner: { name: "Peter", initial: "P", color: "#2563EB" },
    updatedAt: "1 小时前",
  },
]
