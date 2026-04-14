"use client"

import { useEffect } from "react"
import Link from "next/link"

interface ToastNotificationProps {
  visible: boolean
  message: string
  href: string
  onDismiss: () => void
}

export function ToastNotification({ visible, message, href, onDismiss }: ToastNotificationProps) {
  useEffect(() => {
    if (!visible) return
    const timer = setTimeout(() => {
      onDismiss()
    }, 5000)
    return () => clearTimeout(timer)
  }, [visible, onDismiss])

  if (!visible) return null

  return (
    <div
      className="fade-up"
      style={{
        position: "fixed",
        top: 56,
        right: 16,
        zIndex: 100,
        background: "#ECFDF5",
        border: "1px solid #1B6B3A",
        borderRadius: 8,
        padding: "12px 16px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
        display: "flex",
        alignItems: "center",
        gap: 10,
        maxWidth: 380,
      }}
    >
      <span style={{ fontSize: 13, fontWeight: 500, color: "#0D3B1E", flex: 1 }}>
        🟢 {message}
      </span>
      <Link
        href={href}
        style={{
          fontSize: 13,
          fontWeight: 500,
          color: "#0D3B1E",
          textDecoration: "underline",
          whiteSpace: "nowrap",
          flexShrink: 0,
        }}
        onMouseEnter={e => (e.currentTarget.style.opacity = "0.75")}
        onMouseLeave={e => (e.currentTarget.style.opacity = "1")}
      >
        查看 →
      </Link>
      <button
        onClick={onDismiss}
        style={{
          background: "transparent",
          border: "none",
          cursor: "pointer",
          fontSize: 16,
          color: "#0D3B1E",
          lineHeight: 1,
          padding: 0,
          flexShrink: 0,
          fontFamily: "inherit",
        }}
        aria-label="关闭"
      >
        ×
      </button>
    </div>
  )
}
