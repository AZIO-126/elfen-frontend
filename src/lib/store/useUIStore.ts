import { create } from "zustand"

export type DrawerType = "connectors" | "skills" | "history" | "files" | "settings"

export interface EmailDraft {
  title: string
  to: string
  subject: string
  body: string
}

interface UIStore {
  // Drawer
  drawerOpen: DrawerType | null
  drawerAgentId: string | null
  openDrawer: (type: DrawerType, agentId: string) => void
  closeDrawer: () => void

  // Canvas (email editor)
  canvasOpen: boolean
  canvasEmail: EmailDraft | null
  openCanvas: (email: EmailDraft) => void
  closeCanvas: () => void

  // Expanded table modal
  expandedTableOpen: boolean
  openExpandedTable: () => void
  closeExpandedTable: () => void

  // Claimed orders modal
  claimedOrdersModalOpen: boolean
  openClaimedOrdersModal: () => void
  closeClaimedOrdersModal: () => void
}

export const useUIStore = create<UIStore>((set) => ({
  drawerOpen: null,
  drawerAgentId: null,
  openDrawer: (type, agentId) => set({ drawerOpen: type, drawerAgentId: agentId }),
  closeDrawer: () => set({ drawerOpen: null, drawerAgentId: null }),

  canvasOpen: false,
  canvasEmail: null,
  openCanvas: (email) => set({ canvasOpen: true, canvasEmail: email }),
  closeCanvas: () => set({ canvasOpen: false, canvasEmail: null }),

  expandedTableOpen: false,
  openExpandedTable: () => set({ expandedTableOpen: true }),
  closeExpandedTable: () => set({ expandedTableOpen: false }),

  claimedOrdersModalOpen: false,
  openClaimedOrdersModal: () => set({ claimedOrdersModalOpen: true }),
  closeClaimedOrdersModal: () => set({ claimedOrdersModalOpen: false }),
}))
