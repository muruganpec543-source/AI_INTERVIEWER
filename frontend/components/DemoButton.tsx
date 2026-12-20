"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { LandingIcon } from "@/components/LandingIcon";
import { api } from "@/lib/api";
import { updateSession } from "@/lib/session";

interface DemoButtonProps {
  className?: string;
  compact?: boolean;
}

export function DemoButton({ className = "", compact = false }: DemoButtonProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function startDemo() {
    setLoading(true);
    setError("");
    try {
      const demo = await api.createDemoSession();
      updateSession({
        candidateId: demo.candidate_id,
        resumeId: demo.resume_id,
      });
      router.push("/interview");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Demo could not be started");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <button
        type="button"
        disabled={loading}
        onClick={startDemo}
        className={
          className ||
          "inline-flex items-center justify-center gap-2 rounded-lg border border-[#CBD5E1] bg-white px-6 py-3.5 font-semibold text-[#0F172A] transition hover:border-[#93C5FD] hover:bg-[#EFF6FF] disabled:opacity-60"
        }
      >
        <LandingIcon name="sparkles" className={compact ? "h-4 w-4" : "h-5 w-5"} />
        {loading ? "Preparing demo..." : "Try Demo"}
      </button>
      {error && <p role="alert" className="mt-2 text-sm text-[#B91C1C]">{error}</p>}
    </div>
  );
}
