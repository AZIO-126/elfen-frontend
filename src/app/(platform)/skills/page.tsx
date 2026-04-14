import { TopBar } from "@/components/layout/TopBar"

export default function SkillsPage() {
  return (
    <div className="flex flex-col h-full overflow-hidden">
      <TopBar breadcrumbs={[{ label: "Skills 库" }]} />
      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 12 }}>
        <div style={{ fontSize: 48 }}>🛠</div>
        <div style={{ fontSize: 18, fontWeight: 600, color: "#1A1D21" }}>Skills 库</div>
        <div style={{ fontSize: 14, color: "#9CA3AF" }}>所有预装 Skills 的文档库，按 Agent 分组。即将上线。</div>
      </div>
    </div>
  )
}
