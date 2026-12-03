"use client";

import { useEffect, useRef, useState } from "react";
import { Copy, Check } from "lucide-react";

export function CopyEmail({ email }: { email: string }) {
  const [status, setStatus] = useState("Copy email");
  const timeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (timeout.current) clearTimeout(timeout.current); }, []);
  async function copy() {
    try { await navigator.clipboard.writeText(email); setStatus("Copied"); }
    catch { setStatus("Please use Say hello"); }
    if (timeout.current) clearTimeout(timeout.current);
    timeout.current = setTimeout(() => setStatus("Copy email"), 2500);
  }
  return <button type="button" className="copy-email" onClick={copy} aria-live="polite">{status === "Copied" ? <Check size={17} /> : <Copy size={17} />}{status}</button>;
}
