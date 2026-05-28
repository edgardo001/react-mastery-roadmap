import { useState } from "react";
import { useMachine } from "@xstate/react";
import { authMachine } from "../machines/authMachine";
import StateVisualizer from "../components/StateVisualizer";

export default function AuthFlowPage() {
  const [snapshot, send, actor] = useMachine(authMachine);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const state = snapshot.value;

  const handleLogin = (e) => {
    e.preventDefault();
    send({ type: "LOGIN", username, password });
  };

  return (
    <div className="page auth-flow-page">
      <h1>Flujo de Autenticación</h1>
      <p>
        Máquina con estados: idle → loading → authenticated / error / expired.
        Incluye guardia de maxRetries (3 intentos), acciones de asignación y
        timeout simulado.
      </p>

      <div className="auth-demo">
        {state === "idle" && (
          <form className="auth-form" onSubmit={handleLogin}>
            <h3>Iniciar Sesión</h3>
            <label>
              Usuario:
              <input
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="admin"
              />
            </label>
            <label>
              Contraseña:
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="..."
              />
            </label>
            <button className="btn btn-primary" type="submit">
              Ingresar
            </button>
            <p className="hint">
              Usa "admin" como usuario para éxito, cualquier otro falla
            </p>
          </form>
        )}

        {state === "loading" && (
          <div className="auth-loading">
            <div className="spinner" />
            <p>Verificando credenciales...</p>
            <button
              className="btn btn-danger"
              onClick={() => send({ type: "LOGOUT" })}
            >
              Cancelar
            </button>
          </div>
        )}

        {state === "authenticated" && (
          <div className="auth-authenticated">
            <h3>Bienvenido, {snapshot.context.user}</h3>
            <p>Token: {snapshot.context.token}</p>
            <button
              className="btn btn-warning"
              onClick={() => send({ type: "TOKEN_EXPIRED" })}
            >
              Expirar Token
            </button>
            <button
              className="btn btn-danger"
              onClick={() => send({ type: "LOGOUT" })}
            >
              Cerrar Sesión
            </button>
          </div>
        )}

        {state === "expired" && (
          <div className="auth-expired">
            <h3>Sesión Expirada</h3>
            <p>Tu token ha expirado. ¿Deseas renovarlo?</p>
            <button
              className="btn btn-primary"
              onClick={() => send({ type: "RETRY" })}
            >
              Renovar
            </button>
            <button
              className="btn btn-danger"
              onClick={() => send({ type: "LOGOUT" })}
            >
              Cerrar Sesión
            </button>
          </div>
        )}

        {state === "error" && (
          <div className="auth-error">
            <h3>Error de Autenticación</h3>
            <p className="error-message">{snapshot.context.error}</p>
            <p>Intentos: {snapshot.context.attempts} / 3</p>
            {snapshot.context.attempts < 3 ? (
              <button
                className="btn btn-primary"
                onClick={() => send({ type: "RETRY" })}
              >
                Reintentar
              </button>
            ) : (
              <p className="locked-message">
                Demasiados intentos. Cuenta bloqueada.
              </p>
            )}
            <button
              className="btn btn-danger"
              onClick={() => send({ type: "LOGOUT" })}
            >
              Cerrar
            </button>
          </div>
        )}
      </div>

      <StateVisualizer actor={actor} />
    </div>
  );
}
