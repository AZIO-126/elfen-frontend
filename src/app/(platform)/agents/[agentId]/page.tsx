import { notFound } from "next/navigation"
import Link from "next/link"
import { TopBar } from "@/components/layout/TopBar"
import { AgentAvatar } from "@/components/agents/AgentAvatar"
import { WorkflowVisualizer } from "@/components/agents/WorkflowVisualizer"
import { CapabilityCards } from "@/components/agents/CapabilityCards"
import { DrawerShell } from "@/components/agents/drawers/DrawerShell"
import { AGENTS } from "@/lib/mock/agents"

interface Props {
  params: Promise<{ agentId: string }>
}

export default async function AgentDetailPage({ params }: Props) {
  const { agentId } = await params
  const agent = AGENTS.find(a => a.id === agentId)
  if (!agent) notFound()

  return (
    <div className="flex flex-col h-full overflow-hidden">
      <TopBar
        breadcrumbs={[
          { label: "Agents 广场", href: "/agents" },
          { label: agent.name },
        ]}
      />

      <div style={{ flex: 1, overflowY: "auto", padding: "24px 32px", display: "flex", flexDirection: "column", gap: 20 }}>
        {/* Hero */}
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <AgentAvatar initials={agent.avatarInitials} size={48} />
            <div>
              <h1 style={{ fontSize: 18, fontWeight: 600, color: "#1A1D21", margin: "0 0 4px" }}>
                {agent.name}
              </h1>
              <p style={{ fontSize: 13, color: "#5C6370", margin: "0 0 10px" }}>
                {agent.description}
              </p>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                <span style={{ fontSize: 12, background: "#D1FAE5", color: "#0D3B1E", padding: "3px 8px", borderRadius: 4 }}>
                  🟢 已启用
                </span>
                <span style={{ fontSize: 12, background: "#F0F1F3", color: "#3F4550", padding: "3px 8px", borderRadius: 4 }}>
                  预装
                </span>
                <span style={{ fontSize: 12, background: "#F0F1F3", color: "#3F4550", padding: "3px 8px", borderRadius: 4 }}>
                  {agent.version}
                </span>
              </div>
            </div>
          </div>

          {/* CTAs */}
          <div style={{ display: "flex", gap: 8, flexShrink: 0 }}>
            <Link
              href={`/agents/${agent.id}/sessions/new`}
              style={{
                height: 34,
                padding: "0 16px",
                background: "#1B6B3A",
                color: "#FFFFFF",
                borderRadius: 6,
                fontSize: 14,
                fontWeight: 500,
                display: "flex",
                alignItems: "center",
                textDecoration: "none",
              }}
            >
              + 开始新会话
            </Link>
            <button
              style={{
                width: 34, height: 34,
                border: "1px solid #E5E7EB",
                borderRadius: 6,
                background: "#FFFFFF",
                cursor: "pointer",
                fontSize: 16,
              }}
            >
              ⚙
            </button>
          </div>
        </div>

        {/* Workflow visualizer */}
        <WorkflowVisualizer steps={agent.workflow} />

        {/* Capability summary cards (client — opens drawers) */}
        <CapabilityCards agent={agent} />
      </div>

      {/* Drawers (client component overlay) */}
      <DrawerShell agent={agent} />
    </div>
  )
}
