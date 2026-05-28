export default function MaterialSelector({ material, onChange, onClose }) {
  return (
    <div className="material-selector">
      <label>
        Metal
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={material.metalness}
          onChange={(e) => onChange({ ...material, metalness: parseFloat(e.target.value) })}
        />
      </label>
      <label>
        Rough
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={material.roughness}
          onChange={(e) => onChange({ ...material, roughness: parseFloat(e.target.value) })}
        />
      </label>
      <label>
        Opacity
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={material.opacity}
          onChange={(e) => onChange({ ...material, opacity: parseFloat(e.target.value) })}
        />
      </label>
      <label>
        <input
          type="color"
          value={material.color}
          onChange={(e) => onChange({ ...material, color: e.target.value })}
        />
      </label>
      <label>
        <input
          type="checkbox"
          checked={material.wireframe}
          onChange={(e) => onChange({ ...material, wireframe: e.target.checked })}
        />
        Wire
      </label>
      <button className="close-btn" onClick={onClose}>×</button>
    </div>
  )
}
