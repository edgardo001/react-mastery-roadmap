import { setup, assign } from "xstate";

export const authMachine = setup({
  guards: {
    maxRetries: ({ context }) => context.attempts < 3,
  },
  actions: {
    assignUser: assign({
      user: ({ event }) =>
        event.type === "LOGIN" ? event.username : null,
      token: ({ event }) =>
        event.type === "LOGIN" ? "tok_" + Math.random().toString(36).slice(2) : null,
      error: null,
    }),
    assignError: assign({
      error: () => "Credenciales inválidas",
    }),
    clearError: assign({ error: null }),
    logAttempt: assign({
      attempts: ({ context }) => context.attempts + 1,
    }),
    clearUser: assign({
      user: null,
      token: null,
      error: null,
      attempts: 0,
    }),
  },
}).createMachine({
  id: "auth",
  initial: "idle",
  context: {
    user: null,
    error: null,
    token: null,
    attempts: 0,
  },
  states: {
    idle: {
      on: {
        LOGIN: [
          {
            guard: "maxRetries",
            target: "loading",
            actions: ["assignUser", "logAttempt"],
          },
          { target: "error", actions: ["assignError"] },
        ],
      },
    },
    loading: {
      on: {
        LOGOUT: {
          target: "idle",
          actions: "clearUser",
        },
      },
      after: {
        1500: [
          {
            guard: ({ context }) =>
              context.user === "admin" && context.token !== null,
            target: "authenticated",
          },
          { target: "error", actions: "assignError" },
        ],
      },
    },
    authenticated: {
      on: {
        LOGOUT: { target: "idle", actions: "clearUser" },
        TOKEN_EXPIRED: "expired",
      },
    },
    expired: {
      on: {
        LOGOUT: { target: "idle", actions: "clearUser" },
        RETRY: { target: "loading", actions: "clearError" },
      },
    },
    error: {
      on: {
        RETRY: { target: "idle", actions: "clearError" },
        LOGOUT: { target: "idle", actions: "clearUser" },
      },
    },
  },
});
