"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import { ErrorState } from "@/components/ErrorState";
import { FileUpload } from "@/components/FileUpload";
import { LoadingState } from "@/components/LoadingState";
import { StepProgress } from "@/components/StepProgress";
import { api } from "@/lib/api";
import { getSession, updateSession } from "@/lib/session";

export default function ResumeUploadPage() {
  const router = useRouter();
  const [candidateId, setCandidateId] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const id = getSession().candidateId;
    if (!id) router.replace("/setup");
    else setCandidateId(id);
  }, [router]);

  async function upload(file: File) {
    setError("");
    if (!file.name.toLowerCase().endsWith(".pdf")) {
      setError("Only PDF resumes are accepted.");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setError("The PDF exceeds the 5 MB limit.");
      return;
    }
    setLoading(true);
    try {
      const uploadResult = await api.uploadResume(candidateId, file);
      updateSession({ resumeId: uploadResult.resume_id });
      await api.analyzeResume(uploadResult.resume_id);
      router.push("/resume/review");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Resume processing failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="mx-auto max-w-3xl px-5 py-12">
      <StepProgress current={2} labels={["Details", "Resume", "Review", "Interview"]} />
      <section className="rounded-2xl border border-ink/10 bg-white p-6 shadow-sm md:p-10">
        <h1 className="text-3xl font-black">Upload your PDF resume</h1>
        <p className="mt-3 text-ink/65">Your file stays private and is used only to prepare interview questions.</p>
        <div className="mt-8">
          {loading ? <LoadingState label="Uploading and analysing resume..." /> : <FileUpload onFile={upload} />}
        </div>
        {error && <div className="mt-5"><ErrorState message={error} onRetry={() => setError("")} /></div>}
      </section>
    </main>
  );
}
