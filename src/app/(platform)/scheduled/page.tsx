import { TopBar } from "@/components/layout/TopBar"

const SCHEDULED = [
  { name: "月度 AP 对账",     agent: "AP Agent", cron: "0 9 1 * *",  nextRun: "2026-05-01 09:00", status: "active" },
  { name: "每周 PBP 状态检查", agent: "PBP Agent", cron: "0 8 * * 1", nextRun: "2026-04-21 08:00", status: "active" },
]

export default function ScheduledPage() {
  return (
    <div className="flex flex-col h-full overflow-hidden">
      <TopBar breadcrumbs={[{ label: "Scheduled Tasks" }]} />
      <div style={{ flex: 1, overflowY: "auto", padding: "24px 32px" }}>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 24 }}>
          <div>
            <h1 style={{ fontSize: 22, fontWeight: 600, color: "#1A1D21", margin: "0 0 4px" }}>Scheduled Tasks</h1>
            <p style={{ fontSize: 13, color: "#5C6370", margin: 0 }}>定时执行的 Agent 任务</p>
          </div>
          <button style={{ height: 36, padding: "0 16px", background: "#1B6B3A", color: "#FFFFFF", border: "none", borderRadius: 6, fontSize: 14, fontWeight: 500, cursor: "pointer", fontFamily: "inherit" }}>
            + 新建定时任务
          </button>
        </div>

        {SCHEDULED.map(s => (
          <div key={s.name} style={{ background: "#FFFFFF", border: "1px solid #E5E7EB", borderRadius: 8, padding: "16px 20px", marginBottom: 12, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div>
              <div style={{ fontSize: 14, fontWeight: 500, color: "#1A1D21", marginBottom: 4 }}>{s.name}</div>
              <div style={{ fontSize: 12, color: "#9CA3AF" }}>{s.agent} · cron: <code style={{ background: "#F0F1F3", padding: "1px 5px", borderRadius: 3, fontSize: 11 }}>{s.cron}</code></div>
            </div>
            <div style={{ textAlign: "right" }}>
              <span style={{ fontSize: 12, background: "#ECFDF5", color: "#0D3B1E", padding: "3px 8px", borderRadius: 4, display: "block", marginBottom: 4 }}>● 启用</span>
              <div style={{ fontSize: 11, color: "#9CA3AF" }}>下次运行：{s.nextRun}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
