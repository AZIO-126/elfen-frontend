"use client"
import { useState, useEffect } from "react"
import { useUIStore } from "@/lib/store/useUIStore"

interface CanvasPanelProps {
  onClose?: () => void
}

export function CanvasPanel({ onClose }: CanvasPanelProps) {
  const { canvasOpen, canvasEmail, closeCanvas } = useUIStore()

  const [to, setTo] = useState("")
  const [subject, setSubject] = useState("")
  const [body, setBody] = useState("")
  const [sent, setSent] = useState(false)

  useEffect(() => {
    if (canvasEmail) {
      setTo(canvasEmail.to)
      setSubject(canvasEmail.subject)
      setBody(canvasEmail.body)
      setSent(false)
    }
  }, [canvasEmail])

  if (!canvasOpen || !canvasEmail) return null

  const handleSend = () => {
    setSent(true)
  }

  const handleClose = () => {
    setSent(false)
    closeCanvas()
    onClose?.()
  }

  return (
    <div
      className="slide-in-right"
      style={{
        width: 420,
        flexShrink: 0,
        background: "#FFFFFF",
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
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexShrink: 0,
        }}
      >
        <span style={{ fontSize: 14, fontWeight: 600, color: "#1A1D21" }}>
          {canvasEmail.title}
        </span>
        <button
          onClick={handleClose}
          style={{
            width: 24,
            height: 24,
            border: "none",
            background: "transparent",
            cursor: "pointer",
            fontSize: 16,
            color: "#5C6370",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          ×
        </button>
      </div>

      {sent ? (
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 12,
            padding: 32,
          }}
        >
          <div
            style={{
              width: 48,
              height: 48,
              borderRadius: "50%",
              background: "#D1FAE5",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 24,
            }}
          >
            ✓
          </div>
          <div style={{ fontSize: 15, fontWeight: 600, color: "#1A1D21" }}>已发送</div>
          <div style={{ fontSize: 13, color: "#5C6370", textAlign: "center" }}>
            邮件已成功发送至 {to}
          </div>
          <button
            onClick={handleClose}
            style={{
              marginTop: 8,
              padding: "8px 16px",
              background: "#1B6B3A",
              color: "#FFFFFF",
              border: "none",
              borderRadius: 6,
              fontSize: 13,
              fontWeight: 500,
              cursor: "pointer",
              fontFamily: "inherit",
            }}
          >
            关闭
          </button>
        </div>
      ) : (
        <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
          {/* Email fields */}
          <div style={{ flex: 1, overflowY: "auto", padding: "16px" }}>
            {/* To */}
            <div style={{ marginBottom: 12 }}>
              <label style={{ fontSize: 11, fontWeight: 600, color: "#5C6370", textTransform: "uppercase", letterSpacing: "0.3px", display: "block", marginBottom: 4 }}>
                To
              </label>
              <input
                type="text"
                value={to}
                onChange={e => setTo(e.target.value)}
                style={{
                  width: "100%",
                  border: "1px solid #E5E7EB",
                  borderRadius: 6,
                  padding: "8px 10px",
                  fontSize: 13,
                  color: "#1A1D21",
                  outline: "none",
                  fontFamily: "inherit",
                  boxSizing: "border-box",
                }}
              />
            </div>

            {/* Subject */}
            <div style={{ marginBottom: 12 }}>
              <label style={{ fontSize: 11, fontWeight: 600, color: "#5C6370", textTransform: "uppercase", letterSpacing: "0.3px", display: "block", marginBottom: 4 }}>
                Subject
              </label>
              <input
                type="text"
                value={subject}
                onChange={e => setSubject(e.target.value)}
                style={{
                  width: "100%",
                  border: "1px solid #E5E7EB",
                  borderRadius: 6,
                  padding: "8px 10px",
                  fontSize: 13,
                  color: "#1A1D21",
                  outline: "none",
                  fontFamily: "inherit",
                  boxSizing: "border-box",
                }}
              />
            </div>

            {/* Body */}
            <div>
              <label style={{ fontSize: 11, fontWeight: 600, color: "#5C6370", textTransform: "uppercase", letterSpacing: "0.3px", display: "block", marginBottom: 4 }}>
                Body
              </label>
              <textarea
                value={body}
                onChange={e => setBody(e.target.value)}
                rows={10}
                style={{
                  width: "100%",
                  minHeight: 200,
                  border: "1px solid #E5E7EB",
                  borderRadius: 6,
                  padding: "8px 10px",
                  fontSize: 13,
                  color: "#1A1D21",
                  outline: "none",
                  fontFamily: "inherit",
                  resize: "vertical",
                  lineHeight: 1.6,
                  boxSizing: "border-box",
                }}
              />
            </div>
          </div>

          {/* Footer buttons */}
          <div
            style={{
              padding: "12px 16px",
              borderTop: "1px solid #E5E7EB",
              display: "flex",
              gap: 8,
              flexShrink: 0,
            }}
          >
            {/* Send */}
            <button
              onClick={handleSend}
              style={{
                height: 32,
                padding: "0 14px",
                background: "#1B6B3A",
                color: "#FFFFFF",
                border: "none",
                borderRadius: 6,
                fontSize: 13,
                fontWeight: 500,
                cursor: "pointer",
                fontFamily: "inherit",
                display: "flex",
                alignItems: "center",
                gap: 4,
              }}
            >
              ✉ 发送
            </button>

            {/* Save draft */}
            <button
              style={{
                height: 32,
                padding: "0 14px",
                background: "#FFFFFF",
                color: "#1A1D21",
                border: "1px solid #E5E7EB",
                borderRadius: 6,
                fontSize: 13,
                fontWeight: 500,
                cursor: "pointer",
                fontFamily: "inherit",
              }}
            >
              保存草稿
            </button>

            {/* AI edit */}
            <button
              style={{
                height: 32,
                padding: "0 14px",
                background: "#FFFFFF",
                color: "#1B6B3A",
                border: "2px solid transparent",
                borderRadius: 6,
                fontSize: 13,
                fontWeight: 500,
                cursor: "pointer",
                fontFamily: "inherit",
                backgroundImage: "linear-gradient(#FFFFFF, #FFFFFF), linear-gradient(135deg, #1B6B3A, #27AE50)",
                backgroundOrigin: "border-box",
                backgroundClip: "padding-box, border-box",
              }}
            >
              ✨ 让 AI 改
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
