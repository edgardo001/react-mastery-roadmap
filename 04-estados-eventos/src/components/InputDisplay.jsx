const InputDisplay = ({ value, onChange }) => {
  return (
    <div className="component-card">
      <h3>Input Controlado (Lifting State Up)</h3>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Escribe algo..."
        className="text-input"
      />
      <p className="echo-text">
        {value ? `Escribiste: "${value}"` : 'Esperando entrada...'}
      </p>
    </div>
  );
};

export default InputDisplay;
