const STEPS = [
  { key: "cart", label: "Carrito" },
  { key: "shipping", label: "Envío" },
  { key: "payment", label: "Pago" },
  { key: "review", label: "Revisar" },
  { key: "confirmation", label: "Confirmación" },
];

export default function StepIndicator({ currentStep }) {
  const currentIndex = STEPS.findIndex((s) => s.key === currentStep);

  return (
    <div className="step-indicator">
      {STEPS.map((step, i) => {
        const isCompleted = i < currentIndex;
        const isCurrent = i === currentIndex;
        return (
          <div
            key={step.key}
            className={`step-item ${isCompleted ? "completed" : ""} ${isCurrent ? "current" : ""}`}
          >
            <div className="step-number">
              {isCompleted ? "✓" : i + 1}
            </div>
            <div className="step-label">{step.label}</div>
          </div>
        );
      })}
    </div>
  );
}
