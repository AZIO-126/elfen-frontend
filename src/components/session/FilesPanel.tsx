import type { GeneratedFile } from "@/lib/mock/sessions"

interface FilesPanelProps {
  files: GeneratedFile[]
}

export function FilesPanel({ files }: FilesPanelProps) {
  return (
    <div
      style={{
        width: 240,
        flexShrink: 0,
        background: "#FAFBFC",
        borderLeft: "1px solid #E5E7EB",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
      }}
    >
      {/* Header */}
      <div
        style={{
          padding: "14px 16px",
          borderBottom: "1px solid #E5E7EB",
          flexShrink: 0,
        }}
      >
        <span style={{ fontSize: 13, fontWeight: 600, color: "#1A1D21" }}>
          Files · 本次会话产出
        </span>
      </div>

      {/* File list */}
      <div style={{ flex: 1, overflowY: "auto", padding: "8px 0" }}>
        {files.length === 0 ? (
          <div style={{ padding: "16px", fontSize: 12, color: "#9CA3AF", textAlign: "center" }}>
            暂无输出文件
          </div>
        ) : (
          files.map(file => (
            <div
              key={file.name}
              style={{
                padding: "8px 16px",
                display: "flex",
                alignItems: "flex-start",
                gap: 8,
                cursor: "pointer",
                transition: "background 150ms",
              }}
              onMouseEnter={e => { e.currentTarget.style.background = "#ECFDF5" }}
              onMouseLeave={e => { e.currentTarget.style.background = "transparent" }}
            >
              <span style={{ fontSize: 16, flexShrink: 0, marginTop: 1 }}>{file.icon}</span>
              <div style={{ minWidth: 0 }}>
                <div
                  style={{
                    fontSize: 12,
                    fontWeight: 500,
                    color: "#1A1D21",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                  }}
                >
                  {file.name}
                </div>
                <div style={{ fontSize: 11, color: "#9CA3AF", marginTop: 2 }}>
                  {file.size} · {file.time}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
