"use client"
import { useState } from "react"
import { useSelectionStore } from "@/lib/store/useSelectionStore"

export function ReferenceChipBar() {
  const { selectedRows, removeRow } = useSelectionStore()
  const [hoveredId, setHoveredId] = useState<string | null>(null)

  if (selectedRows.length === 0) return null

  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 6, padding: "8px 12px 0" }}>
      {selectedRows.map(row => (
        <span
          key={row.id}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 4,
            background: "#F7F8F9",
            border: "1px solid #E5E7EB",
            borderRadius: 6,
            padding: "4px 10px",
            fontSize: 12,
            fontWeight: 500,
            color: "#1A1D21",
          }}
        >
          📎 {row.id}
          <button
            onClick={() => removeRow(row.id)}
            onMouseEnter={() => setHoveredId(row.id)}
            onMouseLeave={() => setHoveredId(null)}
            style={{
              border: "none",
              background: "transparent",
              cursor: "pointer",
              padding: "0 0 0 2px",
              fontSize: 12,
              lineHeight: 1,
              color: hoveredId === row.id ? "#DC2626" : "#9CA3AF",
              transition: "color 150ms",
            }}
          >
            ×
          </button>
        </span>
      ))}
    </div>
  )
}
