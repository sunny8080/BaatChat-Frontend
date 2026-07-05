declare global {
  interface Window {
    dataLayer: any[];
    gtag?: (
      command: 'js' | 'config' | 'event' | 'consent' | string,
      targetIdOrEventName: string | Date,
      params?: Record<string, unknown>,
    ) => void;
  }
}

export {};
