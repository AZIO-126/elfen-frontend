"use client"

import { TopBar } from "@/components/layout/TopBar"

const CONNECTORS = [
  { name: "Outlook",    type: "Email",    status: "connected", agents: ["AP Agent"],              lastSync: "2 分钟前",    icon: "📧" },
  { name: "MAX ERP",    type: "ERP",      status: "connected", agents: ["AP Agent", "PBP Agent"], lastSync: "5 分钟前",    icon: "🏭" },
  { name: "仓库系统",   type: "Inventory",status: "connected", agents: ["AP Agent"],              lastSync: "10 分钟前",   icon: "📦" },
  { name: "Export+GP",  type: "Export",   status: "connected", agents: ["AP Agent", "PBP Agent"], lastSync: "1 小时前",    icon: "📤" },
  { name: "文件库",     type: "Storage",  status: "connected", agents: ["PBP Agent"],             lastSync: "30 分钟前",   icon: "🗄️"  },
]

export default function ConnectorsPage() {
  return (
    <div className="flex flex-col h-full overflow-hidden">
      <TopBar breadcrumbs={[{ label: "Connectors" }]} />
      <div style={{ flex: 1, overflowY: "auto", padding: "24px 32px" }}>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 24 }}>
          <div>
            <h1 style={{ fontSize: 22, fontWeight: 600, color: "#1A1D21", margin: "0 0 4px" }}>Connectors</h1>
            <p style={{ fontSize: 13, color: "#5C6370", margin: 0 }}>跨 Agent 的数据源连接总览</p>
          </div>
          <button
            onClick={() => window.alert("Connector 配置功能即将推出")}
            style={{ height: 36, padding: "0 16px", background: "#1B6B3A", color: "#FFFFFF", border: "none", borderRadius: 6, fontSize: 14, fontWeight: 500, cursor: "pointer", fontFamily: "inherit" }}
          >
            + 添加新 Connector
          </button>
        </div>

        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "#F0F1F3" }}>
              {["名称", "类型", "状态", "使用的 Agent", "最后同步", "操作"].map(h => (
                <th key={h} style={{ fontSize: 12, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.3px", color: "#5C6370", padding: "10px 16px", textAlign: "left" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {CONNECTORS.map((c, i) => (
              <tr key={c.name} style={{ background: i % 2 === 1 ? "#FAFBFC" : "#FFFFFF", borderBottom: "1px solid #E5E7EB" }}>
                <td style={{ padding: "12px 16px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ fontSize: 18 }}>{c.icon}</span>
                    <span style={{ fontSize: 14, fontWeight: 500, color: "#1A1D21" }}>{c.name}</span>
                  </div>
                </td>
                <td style={{ padding: "12px 16px", fontSize: 13, color: "#5C6370" }}>{c.type}</td>
                <td style={{ padding: "12px 16px" }}>
                  <span style={{ fontSize: 12, background: "#ECFDF5", color: "#0D3B1E", padding: "3px 8px", borderRadius: 4 }}>● 已连接</span>
                </td>
                <td style={{ padding: "12px 16px", fontSize: 13, color: "#5C6370" }}>{c.agents.join(", ")}</td>
                <td style={{ padding: "12px 16px", fontSize: 13, color: "#9CA3AF" }}>{c.lastSync}</td>
                <td style={{ padding: "12px 16px" }}>
                  <div style={{ display: "flex", gap: 6 }}>
                    <button
                      onClick={() => window.alert("连接测试中... 连接成功 ✓")}
                      style={{ height: 28, padding: "0 10px", border: "1px solid #E5E7EB", borderRadius: 4, fontSize: 12, background: "#FFFFFF", cursor: "pointer", fontFamily: "inherit" }}
                    >
                      测试
                    </button>
                    <button
                      onClick={() => window.alert("日志功能即将推出")}
                      style={{ height: 28, padding: "0 10px", border: "1px solid #E5E7EB", borderRadius: 4, fontSize: 12, background: "#FFFFFF", cursor: "pointer", fontFamily: "inherit" }}
                    >
                      日志
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
