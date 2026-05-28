import { useState } from 'react';

const TemperatureConverter = () => {
  const [celsius, setCelsius] = useState('');
  const fahrenheit = celsius !== ''
    ? ((parseFloat(celsius) * 9) / 5 + 32).toFixed(1)
    : '';

  return (
    <div className="component-card">
      <h3>Conversor de Temperatura</h3>
      <div className="converter-row">
        <div>
          <label>°C</label>
          <input
            type="number"
            value={celsius}
            onChange={(e) => setCelsius(e.target.value)}
            placeholder="0"
            className="text-input"
          />
        </div>
        <span className="equals">=</span>
        <div>
          <label>°F</label>
          <input
            type="text"
            value={fahrenheit}
            readOnly
            className="text-input result-input"
            placeholder="32.0"
          />
        </div>
      </div>
    </div>
  );
};

export default TemperatureConverter;
