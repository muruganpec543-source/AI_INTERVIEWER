"use client";

import { useState } from "react";

interface FileUploadProps {
  onFile: (file: File) => void;
  disabled?: boolean;
}

export function FileUpload({ onFile, disabled }: FileUploadProps) {
  const [dragging, setDragging] = useState(false);
  return (
    <label
      className={`block cursor-pointer rounded-2xl border-2 border-dashed p-8 text-center transition ${
        dragging ? "border-coral bg-coral/10" : "border-ink/20 bg-white"
      } ${disabled ? "cursor-not-allowed opacity-60" : ""}`}
      onDragOver={(event) => {
        event.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={(event) => {
        event.preventDefault();
        setDragging(false);
        const file = event.dataTransfer.files[0];
        if (file && !disabled) onFile(file);
      }}
    >
      <span className="block text-lg font-bold">Drop your PDF resume here</span>
      <span className="mt-2 block text-sm text-ink/60">or click to choose a file (maximum 5 MB)</span>
      <input
        type="file"
        accept=".pdf,application/pdf"
        disabled={disabled}
        className="sr-only"
        onChange={(event) => {
          const file = event.target.files?.[0];
          if (file) onFile(file);
        }}
      />
    </label>
  );
}
