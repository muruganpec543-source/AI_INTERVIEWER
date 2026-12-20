"use client";

import { Room, RoomEvent, Track } from "livekit-client";
import { useEffect, useRef, useState } from "react";

import { api } from "@/lib/api";
import type { VideoSessionResponse } from "@/types/api";

interface VideoPanelProps {
  interviewId: string;
  onEnd: () => void;
  onTranscript: (text: string) => void;
}

export function VideoPanel({ interviewId, onEnd, onTranscript }: VideoPanelProps) {
  const roomRef = useRef<Room | null>(null);
  const recognitionRef = useRef<SpeechRecognition | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [session, setSession] = useState<VideoSessionResponse | null>(null);
  const [status, setStatus] = useState("Checking camera and microphone...");
  const [error, setError] = useState("");
  const [muted, setMuted] = useState(false);
  const [cameraOn, setCameraOn] = useState(true);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let disposed = false;
    async function connect() {
      setError("");
      setStatus("Checking camera and microphone...");
      try {
        const permissionStream = await navigator.mediaDevices.getUserMedia({ audio: true, video: true });
        permissionStream.getTracks().forEach((track) => track.stop());
        const providerSession = await api.createVideoSession(interviewId);
        if (disposed) return;
        setSession(providerSession);
        if (providerSession.embed_url) {
          setStatus("Managed agent ready");
          return;
        }
        if (!providerSession.livekit_url || !providerSession.livekit_token) {
          throw new Error("The provider did not return LiveKit connection details");
        }
        const room = new Room();
        roomRef.current = room;
        room.on(RoomEvent.TrackSubscribed, (track) => {
          if (track.kind === Track.Kind.Video && videoRef.current) {
            track.attach(videoRef.current);
          }
        });
        await room.connect(providerSession.livekit_url, providerSession.livekit_token);
        await room.localParticipant.setMicrophoneEnabled(true);
        await room.localParticipant.setCameraEnabled(true);
        const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (Recognition) {
          const recognition = new Recognition();
          recognition.continuous = true;
          recognition.interimResults = true;
          recognition.lang = "en-US";
          recognition.onresult = (event) => {
            let transcript = "";
            for (let index = 0; index < event.results.length; index += 1) {
              transcript += event.results[index][0].transcript;
            }
            onTranscript(transcript.trim());
          };
          recognition.onerror = () => setStatus("Connected — transcription unavailable");
          recognitionRef.current = recognition;
          recognition.start();
        }
        setStatus("Connected");
      } catch (caught) {
        if (!disposed) {
          setError(caught instanceof Error ? caught.message : "Video setup failed");
          setStatus("Video unavailable");
        }
      }
    }
    connect();
    return () => {
      disposed = true;
      recognitionRef.current?.stop();
      roomRef.current?.disconnect();
      roomRef.current = null;
    };
  }, [attempt, interviewId, onTranscript]);

  async function toggleMicrophone() {
    const next = !muted;
    await roomRef.current?.localParticipant.setMicrophoneEnabled(!next);
    setMuted(next);
  }

  async function toggleCamera() {
    const next = !cameraOn;
    await roomRef.current?.localParticipant.setCameraEnabled(!next);
    setCameraOn(next);
  }

  return (
    <section className="rounded-2xl border border-ink/10 bg-ink p-5 text-white">
      <div className="mb-4 flex items-center justify-between">
        <span className="text-sm font-semibold">{status}</span>
        {session && (
          <span className="text-xs text-white/60">
            {session.id ? `Conversation ${session.id.slice(0, 8)}` : "Managed agent"}
          </span>
        )}
      </div>
      <div className="aspect-video overflow-hidden rounded-xl bg-black">
        {session?.embed_url ? (
          <iframe
            src={session.embed_url}
            title="Beyond Presence managed agent"
            allow="camera; microphone; fullscreen"
            className="h-full w-full border-0"
          />
        ) : (
          <video ref={videoRef} autoPlay playsInline className="h-full w-full object-cover" />
        )}
        {!session && !error && <p className="p-8 text-center text-white/70">Preparing avatar...</p>}
        {error && (
          <div className="p-8 text-center">
            <p>{error}</p>
            <p className="mt-2 text-sm text-white/60">Use text mode if the device or connection cannot be used.</p>
            <button
              type="button"
              onClick={() => setAttempt((current) => current + 1)}
              className="mt-4 rounded-lg bg-white px-4 py-2 font-bold text-ink"
            >
              Retry connection
            </button>
          </div>
        )}
      </div>
      <div className="mt-4 flex flex-wrap gap-3">
        <button type="button" onClick={toggleMicrophone} className="rounded-lg bg-white/10 px-4 py-2">
          {muted ? "Unmute" : "Mute"}
        </button>
        <button type="button" onClick={toggleCamera} className="rounded-lg bg-white/10 px-4 py-2">
          {cameraOn ? "Camera off" : "Camera on"}
        </button>
        <button type="button" onClick={onEnd} className="rounded-lg bg-coral px-4 py-2 font-bold">
          End interview
        </button>
      </div>
    </section>
  );
}
