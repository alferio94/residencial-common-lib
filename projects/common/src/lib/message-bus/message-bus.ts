export type MfeEventType =
  | 'auth:login'
  | 'auth:logout'
  | 'pase:created'
  | 'pase:scanned'
  | 'pago:registered'
  | 'gasto:created'
  | 'notification:show';

export interface MfeEventPayloadMap {
  'auth:login': { userId: string; rol: string; token: string };
  'auth:logout': undefined;
  'pase:created': { paseId: string; codigoQr: string };
  'pase:scanned': { paseId: string; status: string };
  'pago:registered': { casaId: string; mes: string };
  'gasto:created': { gastoId: string };
  'notification:show': { type: 'success' | 'error' | 'info'; message: string };
}

export interface MfeSubscription {
  eventType: MfeEventType;
  unsubscribe: () => void;
}

class MessageBusImpl {
  publish<E extends MfeEventType>(eventType: E, payload: MfeEventPayloadMap[E]): void {
    window.dispatchEvent(new CustomEvent(`mfe:${eventType}`, { detail: payload }));
  }

  subscribe<E extends MfeEventType>(
    eventType: E,
    callback: (payload: MfeEventPayloadMap[E]) => void,
  ): MfeSubscription {
    const handler = (event: Event) => callback((event as CustomEvent).detail);
    window.addEventListener(`mfe:${eventType}`, handler);
    return {
      eventType,
      unsubscribe: () => window.removeEventListener(`mfe:${eventType}`, handler),
    };
  }
}

const GLOBAL_KEY = '__RESIDENCIAL_MESSAGE_BUS__';
type WindowWithBus = Window & typeof globalThis & { [key: string]: unknown };

export function getMessageBus(): MessageBusImpl {
  const win = window as WindowWithBus;
  if (!win[GLOBAL_KEY]) {
    win[GLOBAL_KEY] = new MessageBusImpl();
  }
  return win[GLOBAL_KEY] as MessageBusImpl;
}
