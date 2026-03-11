"use client";
import { useEffect, useState } from "react";
import AIAssistantView from "@/components/features/AIAssistantView";

export default function DashboardAIAssistantPage() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);

  useEffect(() => {
    try {
      const session = localStorage.getItem("mockSession");
      setIsAuthenticated(!!session);
    } catch {
      setIsAuthenticated(false);
    }
  }, []);

  // While checking auth, render nothing to avoid flash
  if (isAuthenticated === null) {
    return <div className="flex h-64 items-center justify-center text-slate-400">Loading…</div>;
  }

  return <AIAssistantView isPublic={!isAuthenticated} />;
}
