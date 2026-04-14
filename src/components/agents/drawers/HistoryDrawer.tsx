const SESSIONS = [
  { id: "demo-1", title: "2026-04 月结对账",    status: "running",   time: "2 分钟前",   agent: "AP Agent" },
  { id: "demo-0", title: "2026-03 月结",         status: "complete",  time: "3 天前",     agent: "AP Agent" },
  { id: "s3",     title: "2026-02 月结",         status: "complete",  time: "1 个月前",   agent: "AP Agent" },
  { id: "s4",     title: "PO-1056 单笔核对",     status: "complete",  time: "1 个月前",   agent: "AP Agent" },
  { id: "s5",     title: "Vendor 汇总 2026-Q1",  status: "complete",  time: "2 个月前",   agent: "AP Agent" },
]

const statusStyles = {
  running:  { bg: "#ECFDF5", color: "#0D3B1E", text: "进行中" },
  complete: { bg: "#F0F1F3", color: "#3F4550", text: "已完成" },
  error:    { bg: "#FEF2F2", color: "#991B1B", text: "出错"   },
}

export function HistoryDrawer() {
  return (
    <div>
      <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        <select style={{ height: 30, border: "1px solid #E5E7EB", borderRadius: 4, fontSize: 12, padding: "0 8px", background: "#FFFFFF", fontFamily: "inherit" }}>
          <option>全部状态</option>
          <option>进行中</option>
          <option>已完成</option>
        </select>
        <select style={{ height: 30, border: "1px solid #E5E7EB", borderRadius: 4, fontSize: 12, padding: "0 8px", background: "#FFFFFF", fontFamily: "inherit" }}>
          <option>最近时间 ↓</option>
          <option>最早时间 ↑</option>
        </select>
      </div>

      {SESSIONS.map(s => {
        const style = statusStyles[s.status as keyof typeof statusStyles] ?? statusStyles.complete
        return (
          <a
            key={s.id}
            href={`/agents/ap-agent/sessions/${s.id}`}
            style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 0", borderBottom: "1px solid #F0F1F3", textDecoration: "none" }}
          >
            <div>
              <div style={{ fontSize: 14, fontWeight: 500, color: "#1A1D21", marginBottom: 3 }}>{s.title}</div>
              <div style={{ fontSize: 11, color: "#9CA3AF" }}>{s.time}</div>
            </div>
            <span style={{ fontSize: 11, background: style.bg, color: style.color, padding: "3px 8px", borderRadius: 4 }}>
              {style.text}
            </span>
          </a>
        )
      })}
    </div>
  )
}
