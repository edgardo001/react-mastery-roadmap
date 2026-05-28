import { setup, assign } from "xstate";

const submitOrder = async ({ context }) => {
  await new Promise((r) => setTimeout(r, 2000));
  const orderId = "ORD-" + Math.random().toString(36).slice(2).toUpperCase();
  return { orderId };
};

export const checkoutMachine = setup({
  guards: {
    validateShipping: ({ context }) => {
      const s = context.shippingAddress;
      return s.address.length > 0 && s.city.length > 0 && s.zip.length > 0;
    },
    validatePayment: ({ context }) => {
      const p = context.paymentInfo;
      return p.cardNumber.length > 0 && p.expiry.length > 0 && p.cvc.length > 0;
    },
  },
  actions: {
    assignShipping: assign({
      shippingAddress: ({ event }) => {
        return {
          address: event.address || "",
          city: event.city || "",
          zip: event.zip || "",
        };
      },
    }),
    assignPayment: assign({
      paymentInfo: ({ event }) => {
        return {
          cardNumber: event.cardNumber || "",
          expiry: event.expiry || "",
          cvc: event.cvc || "",
        };
      },
    }),
    clearError: assign({ error: null }),
    assignError: assign({
      error: () => "Error al procesar el pedido. Intente de nuevo.",
    }),
    assignOrderId: assign({
      orderId: ({ event }) => {
        if (event.type !== "xstate.done.actor.submitOrderService") return null;
        return event.output.orderId;
      },
    }),
  },
  actors: {
    submitOrderActor: submitOrder,
  },
}).createMachine({
  id: "checkout",
  initial: "cart",
  context: {
    cart: {
      items: [
        { name: "Camiseta Premium", price: 29.99, qty: 2 },
        { name: "Mochila Viajera", price: 89.99, qty: 1 },
      ],
    },
    shippingAddress: { address: "", city: "", zip: "" },
    paymentInfo: { cardNumber: "", expiry: "", cvc: "" },
    orderId: null,
    error: null,
  },
  states: {
    cart: {
      on: { NEXT: "shipping", CANCEL: "cart" },
    },
    shipping: {
      initial: "editing",
      states: {
        editing: {
          on: {
            SUBMIT_SHIPPING: {
              target: "submitted",
              actions: "assignShipping",
            },
            BACK: "#checkout.cart",
          },
        },
        submitted: {
          always: [
            { guard: "validateShipping", target: "#checkout.payment" },
            { target: "validationError" },
          ],
        },
        validationError: {
          on: {
            SUBMIT_SHIPPING: {
              target: "submitted",
              actions: "assignShipping",
            },
            BACK: "#checkout.cart",
          },
        },
      },
      on: { CANCEL: "cart" },
    },
    payment: {
      initial: "idle",
      states: {
        idle: {
          on: {
            SUBMIT_PAYMENT: {
              target: "processing",
              actions: "assignPayment",
            },
            BACK: "#checkout.shipping",
          },
        },
        processing: {
          invoke: {
            id: "submitOrderService",
            src: "submitOrderActor",
            onDone: {
              target: "#checkout.review",
              actions: "assignOrderId",
            },
            onError: {
              target: "failed",
              actions: "assignError",
            },
          },
          on: { CANCEL: "#checkout.cart" },
        },
        success: {
          on: { NEXT: "#checkout.review" },
        },
        failed: {
          on: {
            RETRY: { target: "idle", actions: "clearError" },
            BACK: "#checkout.shipping",
          },
        },
      },
      on: { CANCEL: "cart" },
    },
    review: {
      on: {
        CONFIRM_ORDER: "confirmation",
        BACK: "payment",
        CANCEL: "cart",
      },
    },
    confirmation: {
      on: {
        CANCEL: "cart",
        BACK: "review",
      },
    },
  },
});
