// app/components/ClientOnly.tsx
"use client";

import { ReactNode, useState, useEffect } from "react";

export default function ClientOnly({ children }: { children: ReactNode }) {
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true);
  }, []);

  if (!hydrated) return null;
  return <>{children}</>;
}
