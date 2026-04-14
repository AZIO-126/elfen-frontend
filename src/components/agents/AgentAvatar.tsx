import { cn } from "@/lib/utils"

interface AgentAvatarProps {
  initials: string
  size?: 40 | 48 | 64 | 80
  className?: string
}

const sizeConfig = {
  40: { radius: 10, fontSize: 14 },
  48: { radius: 12, fontSize: 16 },
  64: { radius: 14, fontSize: 20 },
  80: { radius: 20, fontSize: 28 },
}

export function AgentAvatar({ initials, size = 40, className }: AgentAvatarProps) {
  const { radius, fontSize } = sizeConfig[size]
  return (
    <div
      className={cn("flex items-center justify-center text-white font-semibold flex-shrink-0", className)}
      style={{
        width: size,
        height: size,
        borderRadius: radius,
        background: "linear-gradient(135deg, #1B6B3A, #27AE50)",
        fontSize,
      }}
    >
      {initials}
    </div>
  )
}
