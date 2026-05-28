const suggestions = [
  '¿Qué son los hooks de React?',
  'Escribe un poema sobre programación',
  'Depura este código: const x = null; console.log(x.length);',
  'Explica cómo funciona el streaming con SSE',
  '¿Qué es RAG en IA?',
]

export default function SuggestionChips({ onSelect }) {
  return (
    <div className="suggestion-chips">
      {suggestions.map((text, i) => (
        <button key={i} className="chip" onClick={() => onSelect(text)}>
          {text}
        </button>
      ))}
    </div>
  )
}
