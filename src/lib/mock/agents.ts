export type AgentStatus = "enabled" | "disabled"

export interface WorkflowStep {
  index: number
  name: string
  description: string
  connectors: string[]
  isOptional?: boolean
}

export interface Agent {
  id: string
  name: string
  description: string
  avatarInitials: string
  status: AgentStatus
  version: string
  isPreinstalled: boolean
  lastUpdated: string
  recentTask: { summary: string; sessionId: string } | null
  workflow: WorkflowStep[]
  connectorCount: number
  connectors: string[]
  skillCount: number
  sessionCount: number
  artifactCount: number
}

export const AGENTS: Agent[] = [
  {
    id: "ap-agent",
    name: "AP 发票三路匹配 Agent",
    description: "自动化 AP 发票对账流：Invoice × PO × GR 三路匹配，异常标记、催函生成、月度报表。",
    avatarInitials: "AP",
    status: "enabled",
    version: "v1.2.3",
    isPreinstalled: true,
    lastUpdated: "2 分钟前 · Stella",
    recentTask: { summary: "✓ 2026-04 月结对账 · 18验证/5待复核", sessionId: "demo-1" },
    workflow: [
      { index: 0, name: "认领 PO",    description: "选择要负责的 PO 工单（多租户）",     connectors: [],               isOptional: true },
      { index: 1, name: "拉 GR 报告", description: "ECIMax Unposted Receipts",           connectors: ["ECIMax"]        },
      { index: 2, name: "搜发票",     description: "按 PO# 搜 Outlook + OCR",            connectors: ["Outlook", "OCR"]},
      { index: 3, name: "三路匹配",   description: "Invoice × PO × GR 自动对照",         connectors: ["匹配引擎"]      },
      { index: 4, name: "生成报表",   description: "匹配结果 · 异常标记 · 过账",         connectors: ["Export+GP"]     },
    ],
    connectorCount: 4,
    connectors: ["Outlook", "MAX", "仓库", "Export"],
    skillCount: 12,
    sessionCount: 8,
    artifactCount: 24,
  },
  {
    id: "pbp-agent",
    name: "PBP 追踪 Agent",
    description: "Performance-Based Payment 追踪：里程碑进度、付款条件验证与审批流。",
    avatarInitials: "PB",
    status: "enabled",
    version: "v1.0.1",
    isPreinstalled: true,
    lastUpdated: "15 分钟前 · Peter",
    recentTask: { summary: "✓ Raytheon-Q2 里程碑3 · 已审批通过", sessionId: "pbp-1" },
    workflow: [
      { index: 1, name: "拉里程碑", description: "从 MAX ERP 拉取里程碑计划",        connectors: ["MAX"]          },
      { index: 2, name: "验证条件", description: "核查付款触发条件",                  connectors: ["MAX", "文件库"] },
      { index: 3, name: "生成报告", description: "PBP 状态报告 + 待审批项",           connectors: ["Export"]       },
    ],
    connectorCount: 3,
    connectors: ["MAX", "文件库", "Export"],
    skillCount: 8,
    sessionCount: 5,
    artifactCount: 12,
  },
  {
    id: "demo-agent",
    name: "Demo Agent",
    description: "示例 Agent，用于演示平台核心功能与交互模式，可自由体验。",
    avatarInitials: "D",
    status: "enabled",
    version: "v0.9.0",
    isPreinstalled: true,
    lastUpdated: "1 小时前",
    recentTask: { summary: "✓ 平台功能演示 · 流程完成", sessionId: "demo-0" },
    workflow: [
      { index: 1, name: "示例步骤 1", description: "展示基础工作流执行",  connectors: ["Demo API"] },
      { index: 2, name: "示例步骤 2", description: "展示多步骤执行结果",  connectors: []           },
    ],
    connectorCount: 1,
    connectors: ["Demo API"],
    skillCount: 3,
    sessionCount: 2,
    artifactCount: 5,
  },
]
