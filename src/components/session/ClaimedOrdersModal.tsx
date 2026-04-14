"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useUIStore } from "@/lib/store/useUIStore"
import { CLAIMED_PO_ROWS } from "@/lib/mock/sessions"
import type { PORow } from "@/lib/mock/sessions"

// 8 additional fake rows to pad to 12 total
const EXTRA_PO_ROWS: PORow[] = [
  { id: "PO-1039", vendor: "QuickAero",   invoicePdf: "INV-8819.pdf", invoiceAP: null, email: "3/19 收到", gr: "3/25 入库", statusText: "✓ 已完成", statusType: "verified",     statusAP: null, claimedBy: "Stella" },
  { id: "PO-1040", vendor: "RocketParts", invoicePdf: "INV-8820.pdf", invoiceAP: null, email: "3/20 收到", gr: "3/26 入库", statusText: "✓ 已完成", statusType: "verified",     statusAP: null, claimedBy: "Stella" },
  { id: "PO-1041", vendor: "SkyForge",    invoicePdf: "INV-8821.pdf", invoiceAP: null, email: "3/21 收到", gr: "3/27 入库", statusText: "✓ 已完成", statusType: "verified",     statusAP: null, claimedBy: "Stella" },
  { id: "PO-1042", vendor: "TurboAir",    invoicePdf: "INV-8822.pdf", invoiceAP: null, email: "3/22 收到", gr: "3/28 入库", statusText: "✓ 已完成", statusType: "verified",     statusAP: null, claimedBy: "Stella" },
  { id: "PO-1043", vendor: "UltraMach",   invoicePdf: "INV-8823.pdf", invoiceAP: null, email: "3/23 收到", gr: "3/29 入库", statusText: "✓ 已完成", statusType: "verified",     statusAP: null, claimedBy: "Stella" },
  { id: "PO-1044", vendor: "VaultParts",  invoicePdf: null,           invoiceAP: "send_reminder", email: "未收到",   gr: "3/30 入库", statusText: "⚠ 待复核", statusType: "no_invoice",   statusAP: null, claimedBy: "Stella" },
  { id: "PO-1046", vendor: "WingTech",    invoicePdf: "INV-8826.pdf", invoiceAP: null, email: "3/26 收到", gr: "3/31 入库", statusText: "✓ 已完成", statusType: "verified",     statusAP: null, claimedBy: "Stella" },
  { id: "PO-1047", vendor: "XeroFlight",  invoicePdf: "INV-8827.pdf", invoiceAP: null, email: "3/27 收到", gr: "3/31 入库", statusText: "✓ 已完成", statusType: "verified",     statusAP: null, claimedBy: "Stella" },
]

const ALL_CLAIMED_ROWS: PORow[] = [...CLAIMED_PO_ROWS, ...EXTRA_PO_ROWS]

export function ClaimedOrdersModal() {
  const router = useRouter()
  const { claimedOrdersModalOpen, closeClaimedOrdersModal } = useUIStore()
  const [selected, setSelected] = useState<Set<string>>(new Set())

  if (!claimedOrdersModalOpen) return null

  const toggleRow = (id: string) => {
    setSelected(prev => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const toggleAll = () => {
    if (selected.size === ALL_CLAIMED_ROWS.length) {
      setSelected(new Set())
    } else {
      setSelected(new Set(ALL_CLAIMED_ROWS.map(r => r.id)))
    }
  }

  const handleReference = () => {
    closeClaimedOrdersModal()
    router.push("/agents/ap-agent/sessions/demo-1?state=multi-select")
  }

  const handleCancelClaim = () => {
    setSelected(new Set())
  }

  const statusBadgeStyle = (statusText: string): React.CSSProperties => {
    if (statusText.includes("待复核")) return { background: "#FFFBEB", color: "#92400E" }
    if (statusText.includes("待发送")) return { background: "#DBEAFE", color: "#1E40AF" }
    return { background: "#ECFDF5", color: "#0D3B1E" }
  }

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.5)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1000,
      }}
      onClick={e => { if (e.target === e.currentTarget) closeClaimedOrdersModal() }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 760,
          maxHeight: "90vh",
          borderRadius: 12,
          background: "#FFFFFF",
          boxShadow: "0 20px 60px rgba(0,0,0,0.15)",
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: "16px 20px",
            borderBottom: "1px solid #E5E7EB",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexShrink: 0,
          }}
        >
          <span style={{ fontSize: 15, fontWeight: 600, color: "#1A1D21" }}>
            我认领的订单 · {ALL_CLAIMED_ROWS.length} 条
          </span>
          <button
            onClick={closeClaimedOrdersModal}
            style={{
              width: 28,
              height: 28,
              border: "1px solid #E5E7EB",
              borderRadius: 6,
              background: "#FFFFFF",
              cursor: "pointer",
              fontSize: 14,
              color: "#5C6370",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: "inherit",
            }}
          >
            ×
          </button>
        </div>

        {/* Selection bar */}
        {selected.size > 0 && (
          <div
            style={{
              padding: "8px 20px",
              background: "#FAFBFC",
              borderBottom: "1px solid #E5E7EB",
              display: "flex",
              alignItems: "center",
              gap: 10,
              flexShrink: 0,
            }}
          >
            <span style={{ fontSize: 12, color: "#5C6370" }}>已选 {selected.size} 条</span>
            <button
              onClick={handleReference}
              style={{
                height: 28,
                padding: "0 12px",
                background: "#1B6B3A",
                color: "#FFFFFF",
                border: "none",
                borderRadius: 4,
                fontSize: 12,
                cursor: "pointer",
                fontFamily: "inherit",
              }}
            >
              📎 Reference 到 Chat ({selected.size})
            </button>
            <button
              onClick={handleCancelClaim}
              style={{
                height: 28,
                padding: "0 12px",
                background: "#FFFFFF",
                color: "#DC2626",
                border: "1px solid #FCA5A5",
                borderRadius: 4,
                fontSize: 12,
                cursor: "pointer",
                fontFamily: "inherit",
              }}
            >
              取消认领 ({selected.size})
            </button>
          </div>
        )}

        {/* Table */}
        <div style={{ overflowY: "auto", flex: 1 }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead style={{ position: "sticky", top: 0 }}>
              <tr style={{ background: "#F0F1F3" }}>
                <th style={{ width: 40, padding: "8px 12px", textAlign: "center" }}>
                  <input
                    type="checkbox"
                    checked={ALL_CLAIMED_ROWS.length > 0 && selected.size === ALL_CLAIMED_ROWS.length}
                    onChange={toggleAll}
                    style={{ width: 13, height: 13, accentColor: "#1B6B3A", cursor: "pointer" }}
                  />
                </th>
                {["PO#", "Vendor", "状态", "时间"].map(col => (
                  <th
                    key={col}
                    style={{
                      padding: "8px 12px",
                      fontSize: 11,
                      fontWeight: 600,
                      color: "#5C6370",
                      textTransform: "uppercase",
                      letterSpacing: "0.3px",
                      textAlign: "left",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ALL_CLAIMED_ROWS.map((row, idx) => {
                const isSelected = selected.has(row.id)
                return (
                  <tr
                    key={row.id}
                    style={{
                      background: isSelected ? "#ECFDF5" : idx % 2 === 1 ? "#FAFBFC" : "#FFFFFF",
                      transition: "background 100ms",
                      cursor: "pointer",
                    }}
                    onClick={() => toggleRow(row.id)}
                    onMouseEnter={e => { if (!isSelected) e.currentTarget.style.background = "#F7F8F9" }}
                    onMouseLeave={e => { if (!isSelected) e.currentTarget.style.background = idx % 2 === 1 ? "#FAFBFC" : "#FFFFFF" }}
                  >
                    <td style={{ padding: "8px 12px", textAlign: "center" }}>
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => toggleRow(row.id)}
                        onClick={e => e.stopPropagation()}
                        style={{ width: 13, height: 13, accentColor: "#1B6B3A", cursor: "pointer" }}
                      />
                    </td>
                    <td style={{ padding: "8px 12px", fontSize: 13, fontWeight: 600, color: "#1A1D21", whiteSpace: "nowrap" }}>
                      {row.id}
                    </td>
                    <td style={{ padding: "8px 12px", fontSize: 13, color: "#3F4550" }}>
                      {row.vendor}
                    </td>
                    <td style={{ padding: "8px 12px" }}>
                      <span style={{ fontSize: 11, padding: "2px 7px", borderRadius: 4, ...statusBadgeStyle(row.statusText) }}>
                        {row.statusText}
                      </span>
                    </td>
                    <td style={{ padding: "8px 12px", fontSize: 11, color: "#9CA3AF", whiteSpace: "nowrap" }}>
                      {5 + idx} 分钟前
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div
          style={{
            padding: "12px 20px",
            borderTop: "1px solid #E5E7EB",
            background: "#FAFBFC",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexShrink: 0,
          }}
        >
          <span style={{ fontSize: 12, color: "#9CA3AF" }}>共 {ALL_CLAIMED_ROWS.length} 条认领记录</span>
          <div style={{ display: "flex", gap: 8 }}>
            {selected.size > 0 && (
              <>
                <button
                  onClick={handleReference}
                  style={{
                    height: 32,
                    padding: "0 14px",
                    background: "#1B6B3A",
                    color: "#FFFFFF",
                    border: "none",
                    borderRadius: 6,
                    fontSize: 13,
                    cursor: "pointer",
                    fontFamily: "inherit",
                    fontWeight: 500,
                  }}
                >
                  📎 Reference 到 Chat ({selected.size})
                </button>
                <button
                  onClick={handleCancelClaim}
                  style={{
                    height: 32,
                    padding: "0 14px",
                    background: "#FFFFFF",
                    color: "#DC2626",
                    border: "1px solid #FCA5A5",
                    borderRadius: 6,
                    fontSize: 13,
                    cursor: "pointer",
                    fontFamily: "inherit",
                    fontWeight: 500,
                  }}
                >
                  取消认领 ({selected.size})
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
