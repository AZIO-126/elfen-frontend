"use client"
import { useState } from "react"
import { useSelectionStore } from "@/lib/store/useSelectionStore"
import { ActionPoint } from "./ActionPoint"
import type { PORow } from "@/lib/mock/sessions"

interface ChatTableExpandedModalProps {
  rows: PORow[]
  onClose: () => void
}

export function ChatTableExpandedModal({ rows, onClose }: ChatTableExpandedModalProps) {
  const { selectedRows, addRow, removeRow, clearRows } = useSelectionStore()
  const [searchQuery, setSearchQuery] = useState("")
  const [filterStatus, setFilterStatus] = useState<"all" | "verified" | "needs_review" | "no_invoice">("all")
  const selectedIds = new Set(selectedRows.map(r => r.id))

  const filteredRows = rows.filter(row => {
    const matchesSearch =
      searchQuery === "" ||
      row.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      row.vendor.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesFilter =
      filterStatus === "all" || row.statusType === filterStatus
    return matchesSearch && matchesFilter
  })

  const needsReviewCount = rows.filter(r => r.statusType === "needs_review" || r.statusType === "no_invoice").length
  const verifiedCount = rows.filter(r => r.statusType === "verified").length

  const isSelected = (id: string) => selectedIds.has(id)
  const toggleRow = (row: PORow) => {
    if (isSelected(row.id)) removeRow(row.id)
    else addRow(row)
  }

  const toggleAll = () => {
    if (selectedIds.size === filteredRows.length) {
      filteredRows.forEach(r => removeRow(r.id))
    } else {
      filteredRows.forEach(r => addRow(r))
    }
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
      onClick={e => { if (e.target === e.currentTarget) onClose() }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 960,
          maxHeight: "90vh",
          borderRadius: 12,
          background: "#FFFFFF",
          boxShadow: "0 20px 60px rgba(0,0,0,0.15)",
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
        }}
      >
        {/* Modal header */}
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
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span style={{ fontSize: 15, fontWeight: 600, color: "#1A1D21" }}>
              AP 对账结果 · {rows.length} 条
            </span>
            <span
              style={{
                fontSize: 11,
                background: "#FFFBEB",
                color: "#92400E",
                border: "1px solid #D97706",
                borderRadius: 4,
                padding: "2px 7px",
              }}
            >
              ⚠ {needsReviewCount} 待复核
            </span>
            <span
              style={{
                fontSize: 11,
                background: "#ECFDF5",
                color: "#0D3B1E",
                border: "1px solid #A7F3C9",
                borderRadius: 4,
                padding: "2px 7px",
              }}
            >
              ✓ {verifiedCount} 验证成功
            </span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            {/* Search */}
            <input
              type="text"
              placeholder="搜索 PO# 或 Vendor..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              style={{
                border: "1px solid #E5E7EB",
                borderRadius: 6,
                padding: "6px 10px",
                fontSize: 12,
                color: "#1A1D21",
                outline: "none",
                width: 180,
                fontFamily: "inherit",
              }}
            />

            {/* Filter */}
            <select
              value={filterStatus}
              onChange={e => setFilterStatus(e.target.value as typeof filterStatus)}
              style={{
                border: "1px solid #E5E7EB",
                borderRadius: 6,
                padding: "6px 10px",
                fontSize: 12,
                color: "#1A1D21",
                outline: "none",
                background: "#FFFFFF",
                cursor: "pointer",
                fontFamily: "inherit",
              }}
            >
              <option value="all">全部状态</option>
              <option value="verified">验证成功</option>
              <option value="needs_review">待复核</option>
              <option value="no_invoice">无发票</option>
            </select>

            <button
              onClick={onClose}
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
              }}
            >
              ×
            </button>
          </div>
        </div>

        {/* Selection bar */}
        {selectedIds.size > 0 && (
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
            <span style={{ fontSize: 12, color: "#5C6370" }}>
              已选 {selectedIds.size} 条
            </span>
            <button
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
              📎 Reference 到 Chat ({selectedIds.size})
            </button>
            <button
              onClick={() => { filteredRows.forEach(r => removeRow(r.id)); clearRows() }}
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
              取消认领 ({selectedIds.size})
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
                    checked={filteredRows.length > 0 && filteredRows.every(r => isSelected(r.id))}
                    onChange={toggleAll}
                    style={{ width: 13, height: 13, accentColor: "#1B6B3A", cursor: "pointer" }}
                  />
                </th>
                {["PO", "Vendor", "Invoice PDF", "邮件", "GR", "状态"].map(col => (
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
              {filteredRows.map((row, idx) => {
                const selected = isSelected(row.id)
                return (
                  <tr
                    key={row.id}
                    style={{
                      background: selected ? "#ECFDF5" : idx % 2 === 1 ? "#FAFBFC" : "#FFFFFF",
                      transition: "background 100ms",
                    }}
                    onMouseEnter={e => {
                      if (!selected) e.currentTarget.style.background = "#ECFDF5"
                    }}
                    onMouseLeave={e => {
                      if (!selected) e.currentTarget.style.background = idx % 2 === 1 ? "#FAFBFC" : "#FFFFFF"
                    }}
                  >
                    <td style={{ padding: "8px 12px", textAlign: "center" }}>
                      <input
                        type="checkbox"
                        checked={selected}
                        onChange={() => toggleRow(row)}
                        style={{ width: 13, height: 13, accentColor: "#1B6B3A", cursor: "pointer" }}
                      />
                    </td>
                    <td style={{ padding: "8px 12px", fontSize: 13, color: "#1A1D21", fontWeight: 600, whiteSpace: "nowrap" }}>
                      {row.id}
                    </td>
                    <td style={{ padding: "8px 12px", fontSize: 13, color: "#1A1D21" }}>
                      {row.vendor}
                    </td>
                    <td style={{ padding: "8px 12px", fontSize: 13, color: "#1A1D21" }}>
                      {row.invoicePdf === null ? (
                        <>
                          <span style={{ color: "#9CA3AF" }}>—</span>
                          {row.invoiceAP === "send_reminder" && (
                            <ActionPoint label="催发票" row={row} actionType="send_reminder" />
                          )}
                        </>
                      ) : (
                        <>
                          <span style={{ color: "#1B6B3A", fontSize: 12 }}>{row.invoicePdf}</span>
                          {row.invoiceAP === "check_discrepancy" && (
                            <ActionPoint label="查差异" row={row} actionType="check_discrepancy" />
                          )}
                        </>
                      )}
                    </td>
                    <td style={{ padding: "8px 12px", fontSize: 13, color: "#1A1D21", whiteSpace: "nowrap" }}>
                      {row.email}
                    </td>
                    <td style={{ padding: "8px 12px", fontSize: 13, color: "#1A1D21", whiteSpace: "nowrap" }}>
                      {row.gr}
                    </td>
                    <td style={{ padding: "8px 12px", fontSize: 13, color: "#1A1D21", whiteSpace: "nowrap" }}>
                      {row.statusText}
                      {row.statusAP === "post" && (
                        <ActionPoint label="过账" row={row} actionType="post" />
                      )}
                      {row.statusAP === "review" && (
                        <ActionPoint label="复核" row={row} actionType="review" />
                      )}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
