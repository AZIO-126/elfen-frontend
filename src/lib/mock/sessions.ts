// ─── Types ────────────────────────────────────────────────────
export type POStatus = "verified" | "needs_review" | "no_invoice"
export type ActionPointType = "send_reminder" | "check_discrepancy" | "post" | "review"

export interface PORow {
  id: string          // "PO-1024"
  vendor: string
  invoicePdf: string | null
  invoiceAP: ActionPointType | null    // action point on invoice cell
  email: string
  gr: string
  statusText: string
  statusType: POStatus
  statusAP: ActionPointType | null     // action point on status cell
  claimedBy: string | null
}

export interface TaskStep {
  index: number
  label: string
  status: "done" | "active" | "pending"
}

export type SessionState =
  | "empty"
  | "claiming"
  | "running"
  | "complete"
  | "action-point"
  | "multi-select"
  | "email-reply"
  | "canvas"

export interface GeneratedFile {
  name: string
  size: string
  time: string
  icon: string
}

// ─── Claimed orders (shown on new session page) ────────────────
export const CLAIMED_PO_ROWS: PORow[] = [
  { id: "PO-1025", vendor: "Acme Aero",    invoicePdf: null,           invoiceAP: "send_reminder",     email: "3/5 收到",   gr: "3/6 入库",   statusText: "⚠ 待复核",  statusType: "needs_review", statusAP: "review", claimedBy: "Stella" },
  { id: "PO-1024", vendor: "DeltaMach",    invoicePdf: null,           invoiceAP: "send_reminder",     email: "未收到",      gr: "3/8 入库",   statusText: "⚠ 待复核",  statusType: "no_invoice",   statusAP: null,     claimedBy: "Stella" },
  { id: "PO-1031", vendor: "NovaTech",     invoicePdf: null,           invoiceAP: "send_reminder",     email: "3/22 收到",  gr: "3/22 入库",  statusText: "⚠ 待复核",  statusType: "no_invoice",   statusAP: null,     claimedBy: "Stella" },
  { id: "PO-1038", vendor: "Vendor X",     invoicePdf: "INV-9001.pdf", invoiceAP: null,                email: "3/28 收到",  gr: "3/30 入库",  statusText: "✉ 待发送",  statusType: "needs_review", statusAP: null,     claimedBy: "Stella" },
]

// ─── Full AP table (session complete state — 23 rows) ─────────
export const AP_TABLE_ROWS: PORow[] = [
  { id: "PO-1021", vendor: "Acme Aero",    invoicePdf: "INV-8801.pdf", invoiceAP: null,                email: "3/5 收到",   gr: "3/5 入库",   statusText: "✓ 验证成功 3/3",  statusType: "verified",     statusAP: "post",           claimedBy: "Stella" },
  { id: "PO-1022", vendor: "BoltWing",     invoicePdf: "INV-8802.pdf", invoiceAP: null,                email: "3/3 收到",   gr: "3/6 入库",   statusText: "✓ 验证成功 3/3",  statusType: "verified",     statusAP: "post",           claimedBy: "Stella" },
  { id: "PO-1023", vendor: "CastleAir",    invoicePdf: "INV-8803.pdf", invoiceAP: null,                email: "3/4 收到",   gr: "3/7 入库",   statusText: "✓ 验证成功 3/3",  statusType: "verified",     statusAP: "post",           claimedBy: "Stella" },
  { id: "PO-1024", vendor: "DeltaMach",    invoicePdf: null,           invoiceAP: "send_reminder",     email: "未收到",      gr: "3/8 入库",   statusText: "⚠ 待验证 1/3",   statusType: "no_invoice",   statusAP: null,             claimedBy: "Stella" },
  { id: "PO-1025", vendor: "Acme Aero",    invoicePdf: "INV-8805.pdf", invoiceAP: "check_discrepancy", email: "3/5 收到",   gr: "3/6 入库",   statusText: "⚠ 待验证 2/3",   statusType: "needs_review", statusAP: "review",         claimedBy: "Stella" },
  { id: "PO-1026", vendor: "FlyCore",      invoicePdf: "INV-8806.pdf", invoiceAP: null,                email: "3/6 收到",   gr: "3/9 入库",   statusText: "✓ 验证成功 3/3",  statusType: "verified",     statusAP: "post",           claimedBy: "Stella" },
  { id: "PO-1027", vendor: "HighTech",     invoicePdf: "INV-8807.pdf", invoiceAP: null,                email: "3/7 收到",   gr: "3/10 入库",  statusText: "✓ 验证成功 3/3",  statusType: "verified",     statusAP: "post",           claimedBy: "Stella" },
  { id: "PO-1028", vendor: "FlyCore",      invoicePdf: "INV-8808.pdf", invoiceAP: null,                email: "3/6 收到",   gr: "3/12 入库",  statusText: "✓ 验证成功 3/3",  statusType: "verified",     statusAP: "post",           claimedBy: "Stella" },
  { id: "PO-1029", vendor: "IronWing",     invoicePdf: "INV-8809.pdf", invoiceAP: null,                email: "3/9 收到",   gr: "3/14 入库",  statusText: "✓ 验证成功 3/3",  statusType: "verified",     statusAP: "post",           claimedBy: "Stella" },
  { id: "PO-1030", vendor: "JetParts",     invoicePdf: "INV-8810.pdf", invoiceAP: null,                email: "3/10 收到",  gr: "3/15 入库",  statusText: "✓ 验证成功 3/3",  statusType: "verified",     statusAP: "post",           claimedBy: "Stella" },
  { id: "PO-1031", vendor: "NovaTech",     invoicePdf: null,           invoiceAP: "send_reminder",     email: "3/22 收到",  gr: "3/22 入库",  statusText: "⚠ 待验证 1/3",   statusType: "no_invoice",   statusAP: null,             claimedBy: "Stella" },
  { id: "PO-1032", vendor: "KeyAero",      invoicePdf: "INV-8812.pdf", invoiceAP: null,                email: "3/12 收到",  gr: "3/17 入库",  statusText: "✓ 验证成功 3/3",  statusType: "verified",     statusAP: "post",           claimedBy: "Peter"  },
  { id: "PO-1033", vendor: "LiftCo",       invoicePdf: "INV-8813.pdf", invoiceAP: null,                email: "3/13 收到",  gr: "3/18 入库",  statusText: "✓ 验证成功 3/3",  statusType: "verified",     statusAP: "post",           claimedBy: "Peter"  },
  { id: "PO-1034", vendor: "MachPro",      invoicePdf: "INV-8814.pdf", invoiceAP: null,                email: "3/14 收到",  gr: "3/19 入库",  statusText: "✓ 验证成功 3/3",  statusType: "verified",     statusAP: "post",           claimedBy: "Peter"  },
  { id: "PO-1035", vendor: "NanoFlight",   invoicePdf: "INV-8815.pdf", invoiceAP: null,                email: "3/15 收到",  gr: "3/20 入库",  statusText: "✓ 验证成功 3/3",  statusType: "verified",     statusAP: "post",           claimedBy: "Peter"  },
  { id: "PO-1036", vendor: "OmniParts",    invoicePdf: "INV-8816.pdf", invoiceAP: null,                email: "3/16 收到",  gr: "3/21 入库",  statusText: "✓ 验证成功 3/3",  statusType: "verified",     statusAP: "post",           claimedBy: "Peter"  },
  { id: "PO-1037", vendor: "ProWing",      invoicePdf: "INV-8817.pdf", invoiceAP: null,                email: "3/17 收到",  gr: "3/23 入库",  statusText: "✓ 验证成功 3/3",  statusType: "verified",     statusAP: "post",           claimedBy: "Peter"  },
  { id: "PO-1038", vendor: "Vendor X",     invoicePdf: "INV-8818.pdf", invoiceAP: null,                email: "3/18 收到",  gr: "3/24 入库",  statusText: "✓ 验证成功 3/3",  statusType: "verified",     statusAP: "post",           claimedBy: "Peter"  },
  { id: "PO-1039", vendor: "QuickAero",    invoicePdf: "INV-8819.pdf", invoiceAP: null,                email: "3/19 收到",  gr: "3/25 入库",  statusText: "✓ 验证成功 3/3",  statusType: "verified",     statusAP: "post",           claimedBy: "Peter"  },
  { id: "PO-1040", vendor: "RocketParts",  invoicePdf: "INV-8820.pdf", invoiceAP: null,                email: "3/20 收到",  gr: "3/26 入库",  statusText: "✓ 验证成功 3/3",  statusType: "verified",     statusAP: "post",           claimedBy: "Peter"  },
  { id: "PO-1045", vendor: "SkyForge",     invoicePdf: null,           invoiceAP: "send_reminder",     email: "未收到",      gr: "3/25 入库",  statusText: "⚠ 待验证 1/3",   statusType: "no_invoice",   statusAP: null,             claimedBy: "Stella" },
  { id: "PO-1055", vendor: "TurboAir",     invoicePdf: "INV-8822.pdf", invoiceAP: "check_discrepancy", email: "3/22 收到",  gr: "3/27 入库",  statusText: "⚠ 待验证 2/3",   statusType: "needs_review", statusAP: "review",         claimedBy: "Stella" },
  { id: "PO-1062", vendor: "TitanParts",   invoicePdf: null,           invoiceAP: "send_reminder",     email: "未收到",      gr: "3/28 入库",  statusText: "⚠ 待验证 1/3",   statusType: "no_invoice",   statusAP: null,             claimedBy: "Stella" },
]

// ─── Demo task progress steps ─────────────────────────────────
export const TASK_STEPS_RUNNING: TaskStep[] = [
  { index: 0, label: "认领 PO",    status: "done"    },
  { index: 1, label: "拉发票",     status: "done"    },
  { index: 2, label: "查 MAX PO",  status: "active"  },
  { index: 3, label: "比对仓库",   status: "pending" },
  { index: 4, label: "出报表",     status: "pending" },
]

export const TASK_STEPS_COMPLETE: TaskStep[] = [
  { index: 0, label: "认领 PO",    status: "done" },
  { index: 1, label: "拉发票",     status: "done" },
  { index: 2, label: "查 MAX PO",  status: "done" },
  { index: 3, label: "比对仓库",   status: "done" },
  { index: 4, label: "出报表",     status: "done" },
]

// ─── Generated files ──────────────────────────────────────────
export const GENERATED_FILES: GeneratedFile[] = [
  { name: "AP-2026-03-Recon.md",        size: "14 KB", time: "刚刚", icon: "📄" },
  { name: "AP-2026-03-Exceptions.xlsx", size: "8 KB",  time: "刚刚", icon: "📊" },
]

// ─── Demo pick tasks ──────────────────────────────────────────
export const PICK_TASKS = [
  { label: "跑 2026-03 整月对账", href: "?state=claiming" },
  { label: "查昨天新到的 PO",     href: "?state=claiming" },
  { label: "生成月度报表",         href: "?state=complete" },
]
