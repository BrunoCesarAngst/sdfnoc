import type { AtualizacaoMotor } from "./types";

type Listener = (evento: AtualizacaoMotor) => void;

class MotorEventBus {
  private listeners = new Set<Listener>();

  subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  publicar(evento: AtualizacaoMotor) {
    for (const listener of this.listeners) {
      listener(evento);
    }
  }
}

export const motorEventBus = new MotorEventBus();
