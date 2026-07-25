"use client";

// Cart is managed via Zustand with localStorage persistence
// This provider is a no-op wrapper for future React context integration
export function CartProvider({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
