"use client"
import { useSelectionStore } from "@/lib/store/useSelectionStore"
import type { PORow } from "@/lib/mock/sessions"
import { ActionPoint } from "./ActionPoint"

interface MarkdownTableProps {
  rows: PORow[]
  onExpand?: () => void
}

export function MarkdownTable({ rows, onExpand }: MarkdownTableProps) {
  const { selectedRows, addRow, removeRow } = useSelectionStore()
  const selectedIds = new Set(selectedRows.map(r => r.id))

  const needsReviewCount = rows.filter(r => r.statusType === "needs_review" || r.statusType === "no_invoice").length
  const verifiedCount = rows.filter(r => r.statusType === "verified").length

  const isSelected = (id: string) => selectedIds.has(id)
  const toggleRow = (row: PORow) => {
    if (isSelected(row.id)) removeRow(row.id)
    else addRow(row)
  }

  return (
    <div
      style={{
        borderRadius: 8,
        border: "1px solid #E5E7EB",
        overflow: "hidden",
        maxWidth: 680,
      }}
    >
      {/* Header bar */}
      <div
        style={{
          padding: "8px 12px",
          borderBottom: "1px solid #E5E7EB",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          background: "#FFFFFF",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ fontSize: 12, fontWeight: 600, color: "#1A1D21" }}>
            AP 对账结果 · {rows.length} 条
          </span>
          {needsReviewCount > 0 && (
            <span
              style={{
                fontSize: 10,
                fontWeight: 500,
                background: "#FFFBEB",
                color: "#92400E",
                border: "1px solid #D97706",
                borderRadius: 4,
                padding: "1px 6px",
              }}
            >
              ⚠ {needsReviewCount} 待复核
            </span>
          )}
          {verifiedCount > 0 && (
            <span
              style={{
                fontSize: 10,
                fontWeight: 500,
                background: "#ECFDF5",
                color: "#0D3B1E",
                border: "1px solid #A7F3C9",
                borderRadius: 4,
                padding: "1px 6px",
              }}
            >
              ✓ {verifiedCount} 验证成功
            </span>
          )}
        </div>
        {onExpand && (
          <button
            onClick={onExpand}
            style={{
              fontSize: 11,
              background: "#F7F8F9",
              border: "1px solid #E5E7EB",
              borderRadius: 4,
              padding: "3px 8px",
              cursor: "pointer",
              fontFamily: "inherit",
              color: "#5C6370",
            }}
          >
            展开 ↗
          </button>
        )}
      </div>

      {/* Table */}
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ background: "#F0F1F3" }}>
            <th style={{ width: 24, padding: "8px 12px", textAlign: "left" }}></th>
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
          {rows.map((row, idx) => {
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
                <td style={{ padding: "8px 12px" }}>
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
  )
}
