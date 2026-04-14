interface SuggestionBubblesProps {
  suggestions: string[]
  onSelect: (s: string) => void
}

export function SuggestionBubbles({ suggestions, onSelect }: SuggestionBubblesProps) {
  return (
    <div className="fade-up" style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 8 }}>
      {suggestions.map(s => (
        <button
          key={s}
          onClick={() => onSelect(s)}
          style={{
            background: "#FFFFFF",
            border: "1px solid #A7F3C9",
            borderRadius: 999,
            padding: "6px 14px",
            fontSize: 12,
            fontWeight: 500,
            color: "#0D3B1E",
            cursor: "pointer",
            fontFamily: "inherit",
            transition: "background 150ms",
          }}
          onMouseEnter={e => { e.currentTarget.style.background = "#ECFDF5" }}
          onMouseLeave={e => { e.currentTarget.style.background = "#FFFFFF" }}
        >
          {s}
        </button>
      ))}
    </div>
  )
}
