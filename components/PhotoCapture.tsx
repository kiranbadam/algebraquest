"use client";

import { useState, useRef } from "react";

interface PhotoCaptureProps {
  onProblemExtracted: (problem: string) => void;
}

export default function PhotoCapture({ onProblemExtracted }: PhotoCaptureProps) {
  const [preview, setPreview] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setError(null);
    const reader = new FileReader();

    reader.onload = async (event) => {
      const dataUrl = event.target?.result as string;
      setPreview(dataUrl);

      // Strip the "data:image/...;base64," prefix to get raw base64
      const base64 = dataUrl.split(",")[1];
      await submitPhoto(base64);
    };

    reader.readAsDataURL(file);
  }

  async function submitPhoto(imageBase64: string) {
    setIsLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/homework/photo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ imageBase64 }),
      });

      const data = await res.json();

      if (!res.ok || data.error) {
        setError(data.error ?? "Couldn't read the problem, try typing it instead");
        return;
      }

      onProblemExtracted(data.problem);
    } catch {
      setError("Couldn't read the problem, try typing it instead");
    } finally {
      setIsLoading(false);
    }
  }

  function handleButtonClick() {
    fileInputRef.current?.click();
  }

  return (
    <div className="flex flex-col items-center gap-5 w-full">
      {/* Hidden file input — accepts images, prefers camera on mobile */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        capture="environment"
        className="sr-only"
        onChange={handleFileChange}
        aria-label="Upload or capture photo of homework problem"
      />

      {/* Upload / capture button */}
      {!preview && !isLoading && (
        <button
          onClick={handleButtonClick}
          className="flex flex-col items-center justify-center gap-3 w-full max-w-sm rounded-2xl border-2 border-dashed py-12 px-6 transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(0,210,255,0.15)]"
          style={{
            borderColor: "rgba(0,210,255,0.35)",
            background: "rgba(0,210,255,0.04)",
          }}
        >
          <span className="text-5xl select-none" aria-hidden>
            📷
          </span>
          <span
            className="text-sm font-semibold tracking-wide"
            style={{
              fontFamily: "var(--font-heading)",
              color: "var(--color-cyan)",
              letterSpacing: "0.06em",
            }}
          >
            TAP TO SNAP OR UPLOAD
          </span>
          <span className="text-xs text-gray-400 text-center leading-relaxed">
            Point your camera at your homework problem or choose a photo from your gallery
          </span>
        </button>
      )}

      {/* Loading state */}
      {isLoading && (
        <div className="flex flex-col items-center gap-4 py-8">
          <div
            className="w-12 h-12 rounded-full border-2 border-t-transparent animate-spin"
            style={{ borderColor: "var(--color-cyan)", borderTopColor: "transparent" }}
          />
          <p
            className="text-sm font-semibold tracking-widest"
            style={{
              fontFamily: "var(--font-heading)",
              color: "var(--color-cyan)",
              letterSpacing: "0.1em",
            }}
          >
            SCANNING MISSION INTEL...
          </p>
        </div>
      )}

      {/* Image preview */}
      {preview && !isLoading && (
        <div className="w-full max-w-sm flex flex-col items-center gap-4">
          <div
            className="w-full rounded-2xl overflow-hidden border"
            style={{ borderColor: "rgba(0,210,255,0.25)" }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={preview}
              alt="Captured homework problem"
              className="w-full object-contain max-h-64"
            />
          </div>

          {/* Retry button */}
          <button
            onClick={handleButtonClick}
            className="text-sm font-semibold transition-colors duration-150 hover:underline"
            style={{
              fontFamily: "var(--font-heading)",
              color: "var(--color-cyan)",
              letterSpacing: "0.06em",
            }}
          >
            Use a different photo
          </button>
        </div>
      )}

      {/* Error message */}
      {error && (
        <div
          className="w-full max-w-sm rounded-xl px-4 py-3 text-sm text-center"
          style={{
            background: "rgba(255,80,80,0.1)",
            border: "1px solid rgba(255,80,80,0.25)",
            color: "#ff8080",
            fontFamily: "var(--font-body)",
          }}
        >
          {error}
        </div>
      )}
    </div>
  );
}
