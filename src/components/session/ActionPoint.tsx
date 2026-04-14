"use client"
import type { PORow, ActionPointType } from "@/lib/mock/sessions"
import { useSelectionStore } from "@/lib/store/useSelectionStore"

interface ActionPointProps {
  label: string
  row: PORow
  actionType: ActionPointType
  onTriggered?: () => void
}

export function ActionPoint({ label, row, actionType, onTriggered }: ActionPointProps) {
  const { setFromActionPoint } = useSelectionStore()

  const handleClick = () => {
    setFromActionPoint(row, actionType)
    onTriggered?.()
  }

  return (
    <span
      onClick={handleClick}
      style={{
        fontSize: 12,
        fontWeight: 500,
        color: "#1B6B3A",
        cursor: "pointer",
        marginLeft: 4,
      }}
      onMouseEnter={e => { e.currentTarget.style.textDecoration = "underline" }}
      onMouseLeave={e => { e.currentTarget.style.textDecoration = "none" }}
    >
      · {label}
    </span>
  )
}
