import type { Agent } from "@/lib/mock/agents"

const SKILLS = [
  { name: "三路匹配引擎",   desc: "Invoice × PO × GR 自动比对，支持模糊匹配与异常标记" },
  { name: "催函生成",       desc: "基于模板生成专业催款函，支持多语言与自定义字段" },
  { name: "月度报表生成",   desc: "自动汇总对账结果，生成可审计的 Excel/PDF 报表" },
  { name: "OCR 发票解析",   desc: "解析 PDF/图片发票，提取关键字段并结构化输出" },
  { name: "Outlook 搜索",   desc: "按 PO#/Vendor/日期范围搜索 Outlook 邮件附件" },
  { name: "MAX PO 查询",    desc: "从 MAX ERP 实时查询采购订单状态与 GR 记录" },
  { name: "异常分类",       desc: "将对账差异分类为：金额差、数量差、未收、重复等" },
  { name: "自动过账建议",   desc: "满足三路匹配的 PO 自动生成过账建议，减少人工操作" },
]

export function SkillsDrawer({ agent }: { agent: Agent }) {
  return (
    <div>
      <div style={{ fontSize: 12, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.5px", color: "#5C6370", marginBottom: 4 }}>
        🔒 Elfen 预装 · {SKILLS.length} 个 Skills
      </div>
      <p style={{ fontSize: 12, color: "#9CA3AF", marginBottom: 16 }}>Skills 由 Elfen 交付，只读，不可修改。</p>
      {SKILLS.map(s => (
        <div
          key={s.name}
          style={{
            padding: "12px 0",
            borderBottom: "1px solid #F0F1F3",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 3 }}>
            <span style={{ fontSize: 14, fontWeight: 500, color: "#1A1D21" }}>{s.name}</span>
            <span style={{ color: "#9CA3AF", fontSize: 13 }}>🔒</span>
          </div>
          <p style={{ fontSize: 12, color: "#5C6370", margin: 0, lineHeight: 1.5 }}>{s.desc}</p>
        </div>
      ))}
    </div>
  )
}
