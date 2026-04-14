import type { TaskStep } from "@/lib/mock/sessions"

interface TasksProgressBarProps {
  steps: TaskStep[]
  done: number
  total: number
}

export function TasksProgressBar({ steps, done, total }: TasksProgressBarProps) {
  const percent = total > 0 ? Math.round((done / total) * 100) : 0
  const activeStep = steps.find(s => s.status === "active")
  const isComplete = done === total

  return (
    <div
      style={{
        background: "#FAFBFC",
        borderBottom: "1px solid #E5E7EB",
        padding: "12px 24px",
        flexShrink: 0,
      }}
    >
      {/* Title row */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
        <span style={{ fontSize: 13, fontWeight: 600, color: "#1A1D21" }}>
          Tasks {done}/{total} · {percent}%
        </span>
        <span
          style={{
            fontSize: 11,
            fontWeight: 500,
            color: isComplete ? "#0D3B1E" : "#1B6B3A",
            background: isComplete ? "#D1FAE5" : "#ECFDF5",
            border: `1px solid ${isComplete ? "#A7F3C9" : "#A7F3C9"}`,
            borderRadius: 999,
            padding: "2px 8px",
          }}
        >
          {isComplete ? "✓ 已完成" : activeStep ? `◐ ${activeStep.label}` : "等待中"}
        </span>
      </div>

      {/* Progress track */}
      <div
        style={{
          height: 4,
          background: "#E5E7EB",
          borderRadius: 999,
          overflow: "hidden",
          marginBottom: 10,
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${percent}%`,
            background: "#1B6B3A",
            borderRadius: 999,
            transition: "width 500ms ease",
          }}
        />
      </div>

      {/* Step pills */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
        {steps.map(step => {
          let pillStyle: React.CSSProperties
          let label: string

          if (step.status === "done") {
            pillStyle = {
              background: "#D1FAE5",
              color: "#0D3B1E",
              border: "none",
            }
            label = `✓ ${step.label}`
          } else if (step.status === "active") {
            pillStyle = {
              background: "#FFFFFF",
              color: "#1B6B3A",
              border: "1px solid #1B6B3A",
            }
            label = `◐ ${step.label}`
          } else {
            pillStyle = {
              background: "#F0F1F3",
              color: "#5C6370",
              border: "none",
            }
            label = step.label
          }

          return (
            <span
              key={step.index}
              style={{
                fontSize: 11,
                fontWeight: 500,
                borderRadius: 999,
                padding: "3px 10px",
                ...pillStyle,
              }}
            >
              {label}
            </span>
          )
        })}
      </div>
    </div>
  )
}
