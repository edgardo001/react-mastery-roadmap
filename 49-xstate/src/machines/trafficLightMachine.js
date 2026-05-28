import { setup } from "xstate";

export const trafficLightMachine = setup({
  actions: {
    logGreen: () => console.log("Luz verde - Avance"),
    logYellow: () => console.log("Luz amarilla - Precaución"),
    logRed: () => console.log("Luz roja - Deténgase"),
  },
}).createMachine({
  id: "trafficLight",
  initial: "green",
  states: {
    green: {
      entry: { type: "logGreen" },
      on: { TIMER: "yellow" },
    },
    yellow: {
      entry: { type: "logYellow" },
      on: { TIMER: "red" },
    },
    red: {
      entry: { type: "logRed" },
      on: { TIMER: "green" },
    },
  },
});
