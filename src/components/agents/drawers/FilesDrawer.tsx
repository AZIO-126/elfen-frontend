const FILES = [
  { name: "AP-2026-04-Recon.md",       size: "14 KB", time: "2 分钟前",   icon: "📄" },
  { name: "AP-2026-04-Exceptions.xlsx", size: "8 KB",  time: "2 分钟前",   icon: "📊" },
  { name: "AP-2026-03-Recon.md",       size: "12 KB", time: "3 天前",     icon: "📄" },
  { name: "AP-2026-03-Exceptions.xlsx", size: "6 KB",  time: "3 天前",     icon: "📊" },
  { name: "Vendor-Summary-Q1.pdf",     size: "234 KB", time: "2 个月前",  icon: "📑" },
]

export function FilesDrawer() {
  return (
    <div>
      <div style={{ fontSize: 12, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.5px", color: "#5C6370", marginBottom: 16 }}>
        所有生成物 · {FILES.length} 个文件
      </div>

      {FILES.map(f => (
        <div
          key={f.name}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "10px 0",
            borderBottom: "1px solid #F0F1F3",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ fontSize: 20 }}>{f.icon}</span>
            <div>
              <div style={{ fontSize: 13, fontWeight: 500, color: "#1A1D21" }}>{f.name}</div>
              <div style={{ fontSize: 11, color: "#9CA3AF" }}>{f.size} · {f.time}</div>
            </div>
          </div>
          <div style={{ display: "flex", gap: 6 }}>
            <button style={{ height: 26, padding: "0 8px", border: "1px solid #E5E7EB", borderRadius: 4, fontSize: 11, background: "#FFFFFF", cursor: "pointer", fontFamily: "inherit" }}>
              预览
            </button>
            <button style={{ height: 26, padding: "0 8px", border: "1px solid #E5E7EB", borderRadius: 4, fontSize: 11, background: "#FFFFFF", cursor: "pointer", fontFamily: "inherit" }}>
              下载
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}
