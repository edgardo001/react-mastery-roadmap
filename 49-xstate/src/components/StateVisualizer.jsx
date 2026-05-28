import { useSelector } from "@xstate/react";

export default function StateVisualizer({ actor }) {
  const state = useSelector(actor, (s) => s);
  const snap = actor.getSnapshot();

  const getStatePath = (stateValue) => {
    if (typeof stateValue === "string") return stateValue;
    if (typeof stateValue === "object") {
      const keys = Object.keys(stateValue);
      const last = keys.find((k) => typeof stateValue[k] === "string");
      return keys[0] + "." + stateValue[keys[0]];
    }
    return String(stateValue);
  };

  const getAvailableEvents = () => {
    const nextEvents = snap?.nextEvents || [];
    return nextEvents;
  };

  return (
    <div className="state-visualizer">
      <h4>Estado Actual</h4>
      <div className="state-name">{getStatePath(state.value)}</div>

      <h4>Contexto</h4>
      <pre className="state-context">
        {JSON.stringify(state.context, null, 2)}
      </pre>

      <h4>Eventos Disponibles</h4>
      <div className="state-events">
        {getAvailableEvents().map((evt) => (
          <span key={evt} className="event-badge">
            {evt}
          </span>
        ))}
      </div>
    </div>
  );
}
