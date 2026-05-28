import { useState } from "react";
import { useMachine } from "@xstate/react";
import { checkoutMachine } from "../machines/checkoutMachine";
import StepIndicator from "../components/StepIndicator";
import StateVisualizer from "../components/StateVisualizer";

export default function CheckoutPage() {
  const [snapshot, send, actor] = useMachine(checkoutMachine);
  const state = snapshot.value;
  const context = snapshot.context;

  const topState = typeof state === "string" ? state : Object.keys(state)[0];

  const [address, setAddress] = useState(context.shippingAddress.address);
  const [city, setCity] = useState(context.shippingAddress.city);
  const [zip, setZip] = useState(context.shippingAddress.zip);

  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvc, setCvc] = useState("");

  const subtotal = context.cart.items.reduce(
    (acc, item) => acc + item.price * item.qty,
    0
  );

  const isInShipping =
    topState === "shipping" ||
    (typeof state === "object" && "shipping" in state);
  const isInPayment =
    topState === "payment" ||
    (typeof state === "object" && "payment" in state);

  const shippingSubState =
    typeof state === "object" && state.shipping
      ? state.shipping
      : null;
  const paymentSubState =
    typeof state === "object" && state.payment
      ? state.payment
      : null;

  return (
    <div className="page checkout-page">
      <h1>Checkout Wizard</h1>

      <StepIndicator currentStep={topState} />

      <div className="checkout-wizard">
        {topState === "cart" && (
          <div className="checkout-step">
            <h2>Carrito de Compras</h2>
            <table className="cart-table">
              <thead>
                <tr>
                  <th>Producto</th>
                  <th>Precio</th>
                  <th>Cant.</th>
                  <th>Subtotal</th>
                </tr>
              </thead>
              <tbody>
                {context.cart.items.map((item, i) => (
                  <tr key={i}>
                    <td>{item.name}</td>
                    <td>${item.price.toFixed(2)}</td>
                    <td>{item.qty}</td>
                    <td>${(item.price * item.qty).toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <td colSpan={3}>Total</td>
                  <td>${subtotal.toFixed(2)}</td>
                </tr>
              </tfoot>
            </table>
            <div className="step-actions">
              <button
                className="btn btn-primary"
                onClick={() => send({ type: "NEXT" })}
              >
                Continuar
              </button>
            </div>
          </div>
        )}

        {isInShipping && (
          <div className="checkout-step">
            <h2>Dirección de Envío</h2>
            {shippingSubState === "validationError" && (
              <p className="error-message">
                Todos los campos son obligatorios
              </p>
            )}
            <div className="form-group">
              <label>Dirección:</label>
              <input
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Calle 123"
              />
            </div>
            <div className="form-group">
              <label>Ciudad:</label>
              <input
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="Ciudad"
              />
            </div>
            <div className="form-group">
              <label>Código Postal:</label>
              <input
                value={zip}
                onChange={(e) => setZip(e.target.value)}
                placeholder="12345"
              />
            </div>
            <div className="step-actions">
              <button
                className="btn btn-secondary"
                onClick={() => send({ type: "BACK" })}
              >
                Atrás
              </button>
              <button
                className="btn btn-primary"
                onClick={() =>
                  send({
                    type: "SUBMIT_SHIPPING",
                    address,
                    city,
                    zip,
                  })
                }
              >
                Continuar
              </button>
            </div>
          </div>
        )}

        {isInPayment && (
          <div className="checkout-step">
            <h2>Información de Pago</h2>
            {paymentSubState === "failed" && (
              <p className="error-message">{context.error}</p>
            )}
            {paymentSubState === "processing" && (
              <div className="payment-processing">
                <div className="spinner" />
                <p>Procesando pago...</p>
              </div>
            )}
            {paymentSubState !== "processing" && (
              <>
                <div className="form-group">
                  <label>Número de Tarjeta:</label>
                  <input
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                    placeholder="4242 4242 4242 4242"
                  />
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Vencimiento:</label>
                    <input
                      value={expiry}
                      onChange={(e) => setExpiry(e.target.value)}
                      placeholder="12/28"
                    />
                  </div>
                  <div className="form-group">
                    <label>CVC:</label>
                    <input
                      value={cvc}
                      onChange={(e) => setCvc(e.target.value)}
                      placeholder="123"
                    />
                  </div>
                </div>
                <div className="step-actions">
                  <button
                    className="btn btn-secondary"
                    onClick={() => send({ type: "BACK" })}
                  >
                    Atrás
                  </button>
                  {paymentSubState === "failed" ? (
                    <button
                      className="btn btn-primary"
                      onClick={() => send({ type: "RETRY" })}
                    >
                      Reintentar
                    </button>
                  ) : (
                    <button
                      className="btn btn-primary"
                      onClick={() =>
                        send({
                          type: "SUBMIT_PAYMENT",
                          cardNumber,
                          expiry,
                          cvc,
                        })
                      }
                    >
                      Pagar Ahora
                    </button>
                  )}
                </div>
              </>
            )}
          </div>
        )}

        {topState === "review" && (
          <div className="checkout-step">
            <h2>Revisar Pedido</h2>
            <div className="review-section">
              <h4>Artículos</h4>
              {context.cart.items.map((item, i) => (
                <div key={i} className="review-item">
                  <span>
                    {item.name} x{item.qty}
                  </span>
                  <span>${(item.price * item.qty).toFixed(2)}</span>
                </div>
              ))}
              <div className="review-total">
                <strong>Total: ${subtotal.toFixed(2)}</strong>
              </div>
            </div>
            <div className="review-section">
              <h4>Dirección de Envío</h4>
              <p>
                {context.shippingAddress.address}, {context.shippingAddress.city},{" "}
                {context.shippingAddress.zip}
              </p>
            </div>
            {context.orderId && (
              <div className="review-section">
                <h4>Orden ID</h4>
                <p>{context.orderId}</p>
              </div>
            )}
            <div className="step-actions">
              <button
                className="btn btn-secondary"
                onClick={() => send({ type: "BACK" })}
              >
                Atrás
              </button>
              <button
                className="btn btn-success"
                onClick={() => send({ type: "CONFIRM_ORDER" })}
              >
                Confirmar Pedido
              </button>
            </div>
          </div>
        )}

        {topState === "confirmation" && (
          <div className="checkout-step confirmation">
            <div className="confirmation-icon">✓</div>
            <h2>¡Pedido Confirmado!</h2>
            <p>Número de orden: {context.orderId}</p>
            <p>
              Recibirás un correo con los detalles del envío.
            </p>
            <button
              className="btn btn-primary"
              onClick={() => send({ type: "CANCEL" })}
            >
              Nuevo Pedido
            </button>
          </div>
        )}

        {topState !== "confirmation" && (
          <div className="cancel-row">
            <button
              className="btn btn-danger"
              onClick={() => send({ type: "CANCEL" })}
            >
              Cancelar
            </button>
          </div>
        )}
      </div>

      <StateVisualizer actor={actor} />
    </div>
  );
}
