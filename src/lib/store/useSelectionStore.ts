import { create } from "zustand"
import type { PORow } from "@/lib/mock/sessions"

interface SelectionStore {
  selectedRows: PORow[]
  autoPrompt: string
  addRow: (row: PORow) => void
  removeRow: (id: string) => void
  clearRows: () => void
  setFromActionPoint: (row: PORow, actionType: "send_reminder" | "check_discrepancy" | "post" | "review") => void
}

const ACTION_PROMPTS: Record<string, string> = {
  send_reminder:     "帮我给 {id} 写催发票邮件",
  check_discrepancy: "帮我查一下 {id} 的发票差异",
  post:              "帮我过账 {id}",
  review:            "帮我复核 {id} 的匹配结果",
}

function buildAutoPrompt(rows: PORow[]): string {
  if (rows.length === 0) return ""
  if (rows.length === 1) return `帮我处理 ${rows[0].id}`
  const ids = rows.map(r => r.id).join("、")
  return `帮我给 ${ids} 写催函`
}

export const useSelectionStore = create<SelectionStore>((set, get) => ({
  selectedRows: [],
  autoPrompt: "",

  addRow: (row) => {
    const current = get().selectedRows
    if (current.find(r => r.id === row.id)) return
    const updated = [...current, row]
    set({ selectedRows: updated, autoPrompt: buildAutoPrompt(updated) })
  },

  removeRow: (id) => {
    const updated = get().selectedRows.filter(r => r.id !== id)
    set({ selectedRows: updated, autoPrompt: buildAutoPrompt(updated) })
  },

  clearRows: () => set({ selectedRows: [], autoPrompt: "" }),

  setFromActionPoint: (row, actionType) => {
    const prompt = ACTION_PROMPTS[actionType]?.replace("{id}", row.id) ?? `帮我处理 ${row.id}`
    set({ selectedRows: [row], autoPrompt: prompt })
  },
}))
