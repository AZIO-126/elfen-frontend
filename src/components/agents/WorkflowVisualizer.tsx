"use client"

import type { WorkflowStep } from "@/lib/mock/agents"

interface WorkflowVisualizerProps {
  steps: WorkflowStep[]
}

const STEP_LABELS = ["⓪", "①", "②", "③", "④"]

export function WorkflowVisualizer({ steps }: WorkflowVisualizerProps) {
  return (
    <div
      style={{
        background: "linear-gradient(180deg, #FAFBFC, #FFFFFF)",
        border: "1px solid #E5E7EB",
        borderRadius: 10,
        padding: "14px 20px",
      }}
    >
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
        <span style={{ fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.6px", color: "#5C6370" }}>
          核心工作流 · 🔒 由 ELFEN 交付
        </span>
        <a
          href="#"
          style={{ fontSize: 12, color: "#1B6B3A", textDecoration: "none" }}
          onMouseEnter={e => (e.currentTarget.style.textDecoration = "underline")}
          onMouseLeave={e => (e.currentTarget.style.textDecoration = "none")}
        >
          查看详情 →
        </a>
      </div>

      {/* Nodes row */}
      <div style={{ display: "flex", alignItems: "stretch", overflowX: "auto" }}>
        {steps.map((step, i) => (
          <div key={step.index} style={{ display: "flex", alignItems: "center" }}>
            {/* Node card */}
            <div
              style={{
                width: 185,
                flexShrink: 0,
                borderRadius: 10,
                padding: 10,
                border: `1px solid ${step.isOptional ? "#D97706" : "#A7F3C9"}`,
                background: step.isOptional ? "#FFFBEB" : "#FFFFFF",
              }}
            >
              {/* Step label */}
              <div style={{ display: "flex", alignItems: "center", gap: 4, marginBottom: 4 }}>
                <span
                  style={{
                    fontSize: 9,
                    fontWeight: 700,
                    textTransform: "uppercase",
                    letterSpacing: "0.6px",
                    color: step.isOptional ? "#D97706" : "#1B6B3A",
                  }}
                >
                  步骤 {STEP_LABELS[step.index] ?? step.index}
                </span>
                {step.isOptional && (
                  <span
                    style={{
                      fontSize: 9,
                      background: "#FEF3C7",
                      color: "#92400E",
                      padding: "1px 4px",
                      borderRadius: 3,
                    }}
                  >
                    可选
                  </span>
                )}
              </div>

              {/* Name */}
              <div style={{ fontSize: 13, fontWeight: 600, color: "#1A1D21", marginBottom: 3 }}>
                {step.name}
              </div>

              {/* Description */}
              <div
                style={{
                  fontSize: 11,
                  color: "#5C6370",
                  lineHeight: 1.4,
                  marginBottom: 6,
                  display: "-webkit-box",
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: "vertical",
                  overflow: "hidden",
                }}
              >
                {step.description}
              </div>

              {/* Connector chips */}
              <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
                {step.connectors.map(c => (
                  <span
                    key={c}
                    style={{
                      fontSize: 9,
                      background: "#ECFDF5",
                      border: "1px solid #A7F3C9",
                      color: "#0D3B1E",
                      padding: "2px 6px",
                      borderRadius: 4,
                    }}
                  >
                    🔌 {c}
                  </span>
                ))}
              </div>
            </div>

            {/* Arrow */}
            {i < steps.length - 1 && (
              <div style={{ padding: "0 8px", color: "#1B6B3A", fontSize: 16, fontWeight: 600, flexShrink: 0 }}>
                →
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
