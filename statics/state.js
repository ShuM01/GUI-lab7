import { EventEmitter } from "./event-emitter.js";

export const state = {
  eventDate: "",
  tickets: 0,
  termsAccepted: false,
  emitter: new EventEmitter()
};
