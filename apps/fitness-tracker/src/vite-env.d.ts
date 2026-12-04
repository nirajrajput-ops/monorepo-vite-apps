/// <reference types="vite/client" />

// Pendo agent global, loaded by the Pendo install snippet when present.
interface Window {
  pendo?: {
    track: (event: string, properties?: Record<string, string | number | boolean>) => void;
  };
}
