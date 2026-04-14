"use client"

import { useState, useEffect, useRef } from "react"
import { useRouter } from "next/navigation"
import { TopBar } from "@/components/layout/TopBar"
import { TasksProgressBar } from "@/components/session/TasksProgressBar"
import { ChatMessage } from "@/components/session/ChatMessage"
import { SuggestionBubbles } from "@/components/session/SuggestionBubbles"
import { MarkdownTable } from "@/components/session/MarkdownTable"
import { ChatTableExpandedModal } from "@/components/session/ChatTableExpandedModal"
import { ReferenceChipBar } from "@/components/session/ReferenceChipBar"
import { FilesPanel } from "@/components/session/FilesPanel"
import { CanvasPanel } from "@/components/session/CanvasPanel"
import { AGENTS } from "@/lib/mock/agents"
import {
  AP_TABLE_ROWS,
  TASK_STEPS_RUNNING,
  TASK_STEPS_COMPLETE,
  GENERATED_FILES,
} from "@/lib/mock/sessions"
import { useUIStore } from "@/lib/store/useUIStore"
import { useSelectionStore } from "@/lib/store/useSelectionStore"
import type { SessionState } from "@/lib/mock/sessions"

interface Props {
  params: Promise<{ agentId: string; sessionId: string }>
  searchParams: Promise<{ state?: string }>
}

// Email data for canvas state
const NOVATECH_EMAIL = {
  title: "催款邮件 · NovaTech (PO-1031)",
  to: "ap@novatech.com",
  subject: "[催函] PO-1031 发票未收到 · 请于 2026-04-20 前提交",
  body: `Dear NovaTech AP Team,

我方于 2026-03-22 已完成 PO-1031 收货入库，但截至今日尚未收到对应发票。

按合同约定，请于 2026-04-20 前将发票（含税额 ¥128,500.00）发送至 ap@elfen.com 或通过供应商门户上传。

如已发送，请回复本邮件告知邮件日期及金额，便于我方核查。

如有疑问，请随时联系。

Best regards,
Stella Wang
应付账款部 · Elfen Corp
`,
}

// Demo email drafts for email-reply / canvas states
const EMAIL_DRAFTS = [
  {
    poId: "PO-1024",
    vendor: "DeltaMach",
    title: "催款邮件 · DeltaMach (PO-1024)",
    to: "ap@deltamach.com",
    subject: "[催函] PO-1024 发票未收到",
    body: "Dear DeltaMach AP Team,\n\n您好，PO-1024 的发票尚未收到，请尽快处理。\n\nBest regards,\nStella",
  },
  {
    poId: "PO-1025",
    vendor: "Acme Aero",
    title: "差异确认 · Acme Aero (PO-1025)",
    to: "ap@acmeaero.com",
    subject: "[差异确认] PO-1025 发票金额不符",
    body: "Dear Acme Aero AP Team,\n\n我方发现 PO-1025 发票金额与 PO 金额存在差异，请确认。\n\nBest regards,\nStella",
  },
  {
    poId: "PO-1031",
    vendor: "NovaTech",
    title: "催款邮件 · NovaTech (PO-1031)",
    to: "ap@novatech.com",
    subject: "[催函] PO-1031 发票未收到",
    body: "Dear NovaTech AP Team,\n\nPO-1031 入库已完成，但发票尚未收到。\n\nBest regards,\nStella",
  },
  {
    poId: "PO-1045",
    vendor: "SkyForge",
    title: "催款邮件 · SkyForge (PO-1045)",
    to: "ap@skyforge.com",
    subject: "[催函] PO-1045 发票未收到",
    body: "Dear SkyForge AP Team,\n\nPO-1045 入库已完成，但发票尚未收到，请尽快处理。\n\nBest regards,\nStella",
  },
]

export default function SessionPage({ params, searchParams }: Props) {
  const router = useRouter()
  const chatRef = useRef<HTMLDivElement>(null)

  const [agentId, setAgentId] = useState("ap-agent")
  const [sessionState, setSessionState] = useState<SessionState>("empty")
  const [inputValue, setInputValue] = useState("")
  const [claimSelected, setClaimSelected] = useState<Set<string>>(new Set())

  const { openCanvas, openExpandedTable, expandedTableOpen, closeExpandedTable, canvasOpen } = useUIStore()
  const { selectedRows, autoPrompt, clearRows, addRow } = useSelectionStore()

  // Resolve async params
  useEffect(() => {
    params.then(p => setAgentId(p.agentId))
    searchParams.then(sp => {
      const s = sp.state as SessionState | undefined
      setSessionState(s ?? "empty")
    })
  }, [params, searchParams])

  // Sync autoPrompt to input
  useEffect(() => {
    if (autoPrompt) setInputValue(autoPrompt)
  }, [autoPrompt])

  // Pre-fill multi-select state
  useEffect(() => {
    if (sessionState === "multi-select") {
      clearRows()
      const ids = ["PO-1024", "PO-1031", "PO-1045", "PO-1025"]
      AP_TABLE_ROWS.filter(r => ids.includes(r.id)).forEach(r => addRow(r))
    }
    if (sessionState === "action-point") {
      clearRows()
      const row = AP_TABLE_ROWS.find(r => r.id === "PO-1024")
      if (row) addRow(row)
    }
    // Canvas opens automatically
    if (sessionState === "canvas") {
      openCanvas(NOVATECH_EMAIL)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sessionState])

  const agent = AGENTS.find(a => a.id === agentId) ?? AGENTS[0]

  const showProgressBar = sessionState !== "claiming" && sessionState !== "empty"
  const isRunning = sessionState === "running"
  const isComplete = ["complete", "action-point", "multi-select", "email-reply", "canvas"].includes(sessionState)

  const steps = isRunning ? TASK_STEPS_RUNNING : TASK_STEPS_COMPLETE
  const doneCount = isRunning ? 2 : 5

  const displayFiles = isComplete ? GENERATED_FILES : []
  const displayRows = AP_TABLE_ROWS.slice(0, 9)

  // Claim table rows (simple mock)
  const claimRows = [
    { id: "PO-1024", vendor: "DeltaMach" },
    { id: "PO-1025", vendor: "Acme Aero" },
    { id: "PO-1031", vendor: "NovaTech" },
    { id: "PO-1038", vendor: "Vendor X" },
    { id: "PO-1045", vendor: "SkyForge" },
  ]

  const toggleClaim = (id: string) => {
    setClaimSelected(prev => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  // Auto-advance running → complete after 3 seconds
  useEffect(() => {
    if (sessionState === "running") {
      const timer = setTimeout(() => {
        router.push("?state=complete")
      }, 3000)
      return () => clearTimeout(timer)
    }
  }, [sessionState, router])

  const handleSend = () => {
    if (!inputValue.trim()) return
    setInputValue("")
    clearRows()
    if (sessionState === "action-point" || sessionState === "multi-select") {
      router.push("?state=email-reply")
    }
  }

  const handleSuggestion = (s: string) => {
    if (s.includes("催函") || s.includes("催发票")) {
      router.push("?state=email-reply")
    } else if (s.includes("Excel")) {
      window.alert("已导出 AP-2026-03.xlsx")
    } else if (s === "全选认领") {
      setClaimSelected(new Set(claimRows.map(r => r.id)))
      router.push("?state=running")
    } else {
      setInputValue(s)
    }
  }

  const handleOpenCanvas = (idx: number) => {
    openCanvas(EMAIL_DRAFTS[idx])
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", overflow: "hidden" }}>
      {/* Top bar */}
      <TopBar
        breadcrumbs={[
          { label: "Agents 广场", href: "/agents" },
          { label: agent.name, href: `/agents/${agentId}` },
          { label: "会话" },
        ]}
        pill={
          isRunning
            ? { text: "● 运行中", variant: "success" }
            : isComplete
            ? { text: "✓ 已完成", variant: "success" }
            : undefined
        }
      />

      {/* Progress bar */}
      {showProgressBar && (
        <TasksProgressBar steps={steps} done={doneCount} total={5} />
      )}

      {/* Main content row */}
      <div style={{ flex: 1, display: "flex", overflow: "hidden" }}>
        {/* Chat panel */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden", position: "relative" }}>
          {/* Messages scroll area */}
          <div
            ref={chatRef}
            style={{
              flex: 1,
              overflowY: "auto",
              padding: "24px 32px",
              display: "flex",
              flexDirection: "column",
            }}
          >
            {/* ── CLAIMING STATE ── */}
            {sessionState === "claiming" && (
              <>
                <ChatMessage role="agent" content="好的，我找到了以下未认领的上周 PO，请勾选你要负责的：" avatarInitials={agent.avatarInitials}>
                  {/* Simplified claim table */}
                  <div style={{ marginTop: 8, border: "1px solid #E5E7EB", borderRadius: 8, overflow: "hidden", maxWidth: 480 }}>
                    <div style={{ background: "#F0F1F3", display: "flex", padding: "8px 12px", gap: 12 }}>
                      <span style={{ width: 20 }} />
                      <span style={{ fontSize: 11, fontWeight: 600, color: "#5C6370", textTransform: "uppercase", flex: "0 0 80px" }}>PO</span>
                      <span style={{ fontSize: 11, fontWeight: 600, color: "#5C6370", textTransform: "uppercase", flex: 1 }}>Vendor</span>
                    </div>
                    {claimRows.map((row, idx) => (
                      <div
                        key={row.id}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          padding: "8px 12px",
                          gap: 12,
                          background: claimSelected.has(row.id) ? "#ECFDF5" : idx % 2 === 1 ? "#FAFBFC" : "#FFFFFF",
                          borderBottom: idx < claimRows.length - 1 ? "1px solid #F0F1F3" : "none",
                          cursor: "pointer",
                        }}
                        onClick={() => toggleClaim(row.id)}
                      >
                        <input
                          type="checkbox"
                          checked={claimSelected.has(row.id)}
                          onChange={() => toggleClaim(row.id)}
                          onClick={e => e.stopPropagation()}
                          style={{ width: 13, height: 13, accentColor: "#1B6B3A", cursor: "pointer" }}
                        />
                        <span style={{ fontSize: 13, fontWeight: 600, color: "#1A1D21", flex: "0 0 80px" }}>{row.id}</span>
                        <span style={{ fontSize: 13, color: "#3F4550", flex: 1 }}>{row.vendor}</span>
                      </div>
                    ))}
                  </div>

                  <SuggestionBubbles
                    suggestions={["全选认领", "只认领 Acme 的"]}
                    onSelect={s => {
                      if (s === "全选认领") {
                        handleSuggestion(s)
                      } else {
                        setClaimSelected(new Set(claimRows.filter(r => r.vendor.includes("Acme")).map(r => r.id)))
                      }
                    }}
                  />

                  <div style={{ marginTop: 12 }}>
                    <button
                      onClick={() => router.push(`?state=running`)}
                      style={{
                        height: 32,
                        padding: "0 16px",
                        background: claimSelected.size > 0 ? "#1B6B3A" : "#E5E7EB",
                        color: claimSelected.size > 0 ? "#FFFFFF" : "#9CA3AF",
                        border: "none",
                        borderRadius: 6,
                        fontSize: 13,
                        fontWeight: 500,
                        cursor: claimSelected.size > 0 ? "pointer" : "default",
                        fontFamily: "inherit",
                        transition: "background 150ms",
                      }}
                    >
                      确认认领 {claimSelected.size > 0 ? `(${claimSelected.size})` : ""}
                    </button>
                  </div>
                </ChatMessage>
              </>
            )}

            {/* ── RUNNING STATE ── */}
            {sessionState === "running" && (
              <>
                <ChatMessage
                  role="user"
                  content="跑 2026-03 整月 AP 对账流程"
                />
                <ChatMessage
                  role="agent"
                  avatarInitials={agent.avatarInitials}
                  content={`收到。开始执行 2026-03 整月 AP 对账流程。\n✓ 步骤 1：从 Outlook 拉取 23 张发票... 已完成。\n✓ 步骤 2：匹配 MAX ERP 采购订单... 已完成，23 条 PO 匹配成功。\n◐ 步骤 3：正在比对仓库 GR 收货记录... ●●●`}
                />
                <div style={{ fontSize: 12, color: "#9CA3AF", textAlign: "center", margin: "8px 0" }}>
                  等待输出...
                </div>
              </>
            )}

            {/* ── COMPLETE / ACTION-POINT / MULTI-SELECT STATE ── */}
            {(sessionState === "complete" || sessionState === "action-point" || sessionState === "multi-select") && (
              <>
                <ChatMessage
                  role="user"
                  content="跑 2026-03 整月 AP 对账流程"
                />
                <ChatMessage
                  role="agent"
                  avatarInitials={agent.avatarInitials}
                  content="已完成 2026-03 整月 AP 对账。以下是匹配结果："
                >
                  <MarkdownTable
                    rows={displayRows}
                    onExpand={() => openExpandedTable()}
                  />
                  <SuggestionBubbles
                    suggestions={["⚡ 给未收到的发催函", "⚡ 导出 Excel", "⚡ 按 Vendor 汇总"]}
                    onSelect={handleSuggestion}
                  />
                </ChatMessage>
              </>
            )}

            {/* ── EMAIL-REPLY / CANVAS STATE ── */}
            {(sessionState === "email-reply" || sessionState === "canvas") && (
              <>
                <ChatMessage
                  role="user"
                  content="跑 2026-03 整月 AP 对账流程"
                />
                <ChatMessage
                  role="agent"
                  avatarInitials={agent.avatarInitials}
                  content="已完成 2026-03 整月 AP 对账。以下是匹配结果："
                >
                  <MarkdownTable
                    rows={displayRows}
                    onExpand={() => openExpandedTable()}
                  />
                </ChatMessage>

                <ChatMessage
                  role="user"
                  content="帮我给 PO-1024、PO-1025、PO-1031、PO-1045 写催函"
                />
                <ChatMessage
                  role="agent"
                  avatarInitials={agent.avatarInitials}
                  content="已为 4 个 PO 生成催函草稿："
                >
                  {/* Email draft table */}
                  <div style={{ marginTop: 8, border: "1px solid #E5E7EB", borderRadius: 8, overflow: "hidden", maxWidth: 560 }}>
                    <div style={{ background: "#F0F1F3", display: "flex", padding: "8px 12px", gap: 12 }}>
                      <span style={{ fontSize: 11, fontWeight: 600, color: "#5C6370", textTransform: "uppercase", flex: "0 0 80px" }}>PO</span>
                      <span style={{ fontSize: 11, fontWeight: 600, color: "#5C6370", textTransform: "uppercase", flex: 1 }}>Vendor</span>
                      <span style={{ fontSize: 11, fontWeight: 600, color: "#5C6370", textTransform: "uppercase", width: 80 }}>操作</span>
                    </div>
                    {EMAIL_DRAFTS.map((draft, idx) => (
                      <div
                        key={draft.poId}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          padding: "9px 12px",
                          gap: 12,
                          background: idx % 2 === 1 ? "#FAFBFC" : "#FFFFFF",
                          borderBottom: idx < EMAIL_DRAFTS.length - 1 ? "1px solid #F0F1F3" : "none",
                        }}
                      >
                        <span style={{ fontSize: 13, fontWeight: 600, color: "#1A1D21", flex: "0 0 80px" }}>{draft.poId}</span>
                        <span style={{ fontSize: 13, color: "#3F4550", flex: 1 }}>{draft.vendor}</span>
                        <button
                          onClick={() => handleOpenCanvas(idx)}
                          style={{
                            width: 80,
                            height: 26,
                            background: "#F7F8F9",
                            border: "1px solid #E5E7EB",
                            borderRadius: 4,
                            fontSize: 11,
                            color: "#1B6B3A",
                            cursor: "pointer",
                            fontFamily: "inherit",
                            fontWeight: 500,
                          }}
                        >
                          查看详情
                        </button>
                      </div>
                    ))}
                  </div>
                </ChatMessage>
              </>
            )}
          </div>

          {/* Chat input */}
          <div
            style={{
              flexShrink: 0,
              borderTop: "1px solid #E5E7EB",
              background: "#FFFFFF",
              padding: "0 0 8px",
            }}
          >
            <ReferenceChipBar />

            <div
              style={{
                margin: "8px 16px 0",
                border: "1px solid #E5E7EB",
                borderRadius: 8,
                background: "#FFFFFF",
                display: "flex",
                alignItems: "flex-end",
              }}
            >
              <textarea
                value={inputValue}
                onChange={e => setInputValue(e.target.value)}
                onKeyDown={e => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault()
                    handleSend()
                  }
                }}
                placeholder="Ask anything... (@ 引用文件)"
                rows={2}
                style={{
                  flex: 1,
                  border: "none",
                  outline: "none",
                  padding: "12px 14px",
                  fontSize: 14,
                  color: "#1A1D21",
                  background: "transparent",
                  resize: "none",
                  fontFamily: "inherit",
                  lineHeight: 1.5,
                }}
              />
              <button
                onClick={handleSend}
                style={{
                  width: 32,
                  height: 32,
                  background: inputValue.trim() ? "#1B6B3A" : "#E5E7EB",
                  border: "none",
                  borderRadius: 6,
                  cursor: inputValue.trim() ? "pointer" : "default",
                  color: "#FFFFFF",
                  fontSize: 16,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 10px 8px 0",
                  flexShrink: 0,
                  transition: "background 150ms",
                }}
              >
                ↑
              </button>
            </div>

            <div style={{ textAlign: "center", fontSize: 11, color: "#9CA3AF", marginTop: 6 }}>
              Elfen can make mistakes. Please double-check responses.
            </div>
          </div>
        </div>

        {/* Right panels */}
        {isComplete && <FilesPanel files={displayFiles} />}
        {canvasOpen && <CanvasPanel />}
      </div>

      {/* Expanded table modal */}
      {expandedTableOpen && (
        <ChatTableExpandedModal
          rows={AP_TABLE_ROWS}
          onClose={closeExpandedTable}
        />
      )}
    </div>
  )
}
