import { useMachine } from "@xstate/react";
import { trafficLightMachine } from "../machines/trafficLightMachine";
import StateVisualizer from "../components/StateVisualizer";

const LIGHT_ORDER = ["green", "yellow", "red"];

export default function TrafficLightPage() {
  const [snapshot, send, actor] = useMachine(trafficLightMachine);
  const current = snapshot.value;

  return (
    <div className="page traffic-light-page">
      <h1>Semáforo - Máquina Simple</h1>
      <p>
        Esta máquina tiene 3 estados (green → yellow → red → green) y un
        solo evento: TIMER. Cada estado ejecuta una acción (console.log) al
        entrar.
      </p>

      <div className="traffic-light-demo">
        <div className="traffic-light">
          {LIGHT_ORDER.map((color) => (
            <div
              key={color}
              className={`light ${color} ${current === color ? "active" : ""}`}
            />
          ))}
        </div>

        <div className="traffic-light-controls">
          <div className="current-state">
            Estado actual: <strong>{current}</strong>
          </div>
          <button
            className="btn btn-primary"
            onClick={() => send({ type: "TIMER" })}
          >
            Siguiente (TIMER)
          </button>
        </div>
      </div>

      <div className="diagram">
        <pre>{`  ┌─────────┐   TIMER    ┌──────────┐   TIMER    ┌──────┐
  │  Green  │ ────────→  │  Yellow  │ ────────→  │ Red  │
  └─────────┘ ←───────────────────────────────────┘`}</pre>
      </div>

      <StateVisualizer actor={actor} />
    </div>
  );
}
