"use client";

import Link from "next/link";
import { useState } from "react";

import { DemoButton } from "@/components/DemoButton";
import { LandingIcon } from "@/components/LandingIcon";

const faqItems = [
  {
    question: "What is AI Interviewer?",
    answer:
      "AI Interviewer is an AI-powered interview practice platform that helps students prepare for job interviews using their resume and target job role.",
  },
  {
    question: "How does the interview process work?",
    answer:
      "Enter your details, upload your resume, choose an interview format, and complete a five-minute AI interview. You receive a personalized scorecard after the interview.",
  },
  {
    question: "Can I choose between text and video interviews?",
    answer:
      "Yes. You can select either a text-based interview or a video-based interview, depending on the available functionality in the application.",
  },
  {
    question: "How does AI evaluate my answers?",
    answer:
      "The AI evaluates responses based on relevance, technical understanding, completeness, and other job-related criteria.",
  },
  {
    question: "What will I receive after the interview?",
    answer:
      "You receive an overall score, detailed feedback for each answer, skills to improve, and a recommended project to help develop your abilities.",
  },
  {
    question: "Is the interview score a real hiring assessment?",
    answer:
      "No. The score is intended for interview practice and learning. It is AI-generated feedback and should not be treated as a formal hiring decision.",
  },
  {
    question: "Do I need to install anything?",
    answer:
      "The application runs through a web-based interface. Follow the instructions provided by the application to begin.",
  },
];

const howSteps = [
  {
    number: "01",
    title: "Tell Us About Yourself",
    description:
      "Enter your name and the job role you're preparing for. Your interview experience starts with your career goal.",
    icon: "user" as const,
  },
  {
    number: "02",
    title: "Upload Your Resume",
    description:
      "Upload your resume and let AI understand your experience, projects, technical skills, and professional background.",
    icon: "file" as const,
  },
  {
    number: "03",
    title: "Choose Your Interview Style",
    description:
      "Practice through a text-based interview or experience a more realistic video interview with an AI interviewer.",
    icon: "video" as const,
  },
  {
    number: "04",
    title: "Complete Your 5-Minute Interview",
    description:
      "Answer personalized questions based on your target role and resume in a focused, realistic interview session.",
    icon: "mic" as const,
  },
  {
    number: "05",
    title: "Get Your AI Scorecard",
    description:
      "Discover your strengths, understand where to improve, identify missing skills, and receive a project recommendation.",
    icon: "chart" as const,
  },
];

const features = [
  {
    title: "Resume Intelligence",
    description:
      "AI analyzes your resume to understand your skills, projects, experience, and technical background before the interview begins.",
    icon: "sparkles" as const,
  },
  {
    title: "Role-Based Questions",
    description:
      "Get interview questions tailored to your target job role and the experience highlighted in your resume.",
    icon: "target" as const,
  },
  {
    title: "Text & Video Interviews",
    description:
      "Choose a text-based interview for focused practice or a video interview for a more interactive experience.",
    icon: "video" as const,
  },
  {
    title: "Answer-by-Answer Feedback",
    description:
      "Understand what you did well and what could be improved with detailed feedback on every answer.",
    icon: "message" as const,
  },
  {
    title: "Missing Skills Analysis",
    description:
      "Identify important skills that are missing from your resume or need further development for your target role.",
    icon: "shield" as const,
  },
  {
    title: "Personalized Project Recommendation",
    description:
      "Receive one practical project recommendation designed to strengthen your portfolio and bridge skill gaps.",
    icon: "project" as const,
  },
];

const whyItems = [
  {
    title: "Personalized Preparation",
    description: "Your resume and target role guide the interview experience.",
    icon: "user" as const,
  },
  {
    title: "Actionable Feedback",
    description: "Get specific explanations rather than a score without context.",
    icon: "message" as const,
  },
  {
    title: "Practical Skill Development",
    description: "Find the skills to improve and receive a project to help build them.",
    icon: "code" as const,
  },
  {
    title: "Accessible Practice",
    description: "Practise whenever you are ready, without scheduling a human mock interview.",
    icon: "clock" as const,
  },
];

function SectionHeading({
  eyebrow,
  title,
  description,
  centered = false,
}: {
  eyebrow: string;
  title: string;
  description: string;
  centered?: boolean;
}) {
  return (
    <div className={centered ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#2563EB]">{eyebrow}</p>
      <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#0F172A] md:text-5xl">{title}</h2>
      <p className="mt-5 text-base leading-7 text-[#64748B] md:text-lg">{description}</p>
    </div>
  );
}

function ProgressBar({ label, score }: { label: string; score: number }) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between text-sm">
        <span className="font-medium text-[#334155]">{label}</span>
        <span className="font-bold text-[#0F172A]">{score}/100</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-[#E2E8F0]">
        <div className="h-full rounded-full bg-[#2563EB]" style={{ width: `${score}%` }} />
      </div>
    </div>
  );
}

export function LandingPage() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <main className="overflow-hidden bg-white text-[#0F172A]">
      <section className="relative border-b border-[#E2E8F0] bg-[linear-gradient(135deg,#FFFFFF_0%,#FFFFFF_58%,#EFF6FF_100%)]">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-16 md:px-8 md:py-24 lg:grid-cols-[0.92fr_1.08fr] lg:py-28">
          <div className="landing-fade-in">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#BFDBFE] bg-[#EFF6FF] px-3 py-1.5 text-xs font-bold tracking-[0.12em] text-[#1D4ED8]">
              <LandingIcon name="sparkles" className="h-4 w-4" />
              AI-POWERED INTERVIEW PREPARATION
            </div>
            <h1 className="mt-6 max-w-2xl text-5xl font-bold leading-[1.05] tracking-tight md:text-6xl lg:text-[4.25rem]">
              Your Next Interview.
              <span className="block bg-gradient-to-r from-[#2563EB] to-[#3B82F6] bg-clip-text text-transparent">
                Your Best Performance.
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-[#64748B]">
              Stop guessing if you&apos;re interview-ready. Practice with an AI interviewer that understands your resume,
              evaluates your answers, and gives you a clear roadmap to improve.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/login?next=/setup"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-6 py-3.5 font-semibold text-white shadow-lg shadow-[#2563EB]/20 transition hover:-translate-y-0.5 hover:bg-[#1D4ED8]"
              >
                Start Your Interview <LandingIcon name="arrow" className="h-4 w-4" />
              </Link>
              <DemoButton />
              <a
                href="#how-it-works"
                className="inline-flex items-center justify-center rounded-lg border border-[#CBD5E1] bg-white px-6 py-3.5 font-semibold text-[#0F172A] transition hover:border-[#93C5FD] hover:bg-[#EFF6FF]"
              >
                Explore How It Works
              </a>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-5 gap-y-3 text-sm text-[#475569]">
              {[
                ["clock", "5-Minute AI Interview"],
                ["file", "Resume-Based Questions"],
                ["chart", "Personalized Feedback"],
              ].map(([icon, label]) => (
                <span key={label} className="inline-flex items-center gap-2">
                  <LandingIcon name={icon as "clock" | "file" | "chart"} className="h-4 w-4 text-[#2563EB]" />
                  {label}
                </span>
              ))}
            </div>
          </div>

          <div className="landing-fade-in-delay relative">
            <div className="rounded-2xl border border-[#CBD5E1] bg-white p-3 shadow-[0_24px_70px_-30px_rgba(15,23,42,0.35)]">
              <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC]">
                <div className="flex items-center justify-between border-b border-[#E2E8F0] px-5 py-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#2563EB]">Live practice</p>
                    <h2 className="mt-1 font-semibold text-[#0F172A]">Your Interview Session</h2>
                  </div>
                  <div className="flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-[#475569] shadow-sm">
                    <span className="h-2 w-2 rounded-full bg-[#16A34A]" />
                    04:32 remaining
                  </div>
                </div>
                <div className="grid gap-5 p-5 md:grid-cols-[1fr_170px]">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="rounded-full bg-[#DBEAFE] px-3 py-1 text-xs font-semibold text-[#1D4ED8]">
                        Software Developer
                      </span>
                      <span className="text-xs font-semibold text-[#64748B]">Question 3 of 5</span>
                    </div>
                    <div className="mt-5 flex items-start gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#2563EB] text-white">
                        <LandingIcon name="mic" className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-[#2563EB]">AI Interviewer</p>
                        <p className="mt-2 text-sm font-semibold leading-6 text-[#0F172A]">
                          Can you explain a challenging project you worked on and how you solved the problem?
                        </p>
                      </div>
                    </div>
                    <div className="mt-5 rounded-xl border border-[#E2E8F0] bg-white p-4">
                      <p className="text-xs font-semibold text-[#64748B]">Your response</p>
                      <p className="mt-2 text-sm leading-6 text-[#334155]">
                        I built an AI workflow that coordinated multiple specialized agents. I used a state machine to manage
                        handoffs and added validation between each step...
                      </p>
                      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[#E2E8F0]">
                        <div className="h-full w-3/5 rounded-full bg-[#2563EB]" />
                      </div>
                    </div>
                  </div>
                  <div className="rounded-xl bg-[#0F172A] p-4 text-white">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#2563EB]">
                      <LandingIcon name="briefcase" className="h-7 w-7" />
                    </div>
                    <p className="mt-4 text-xs font-semibold uppercase tracking-[0.15em] text-[#93C5FD]">AI indicator</p>
                    <p className="mt-2 text-sm leading-6 text-white/75">
                      Listening for context, evidence, and a clear problem-solving structure.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-8 -right-3 w-56 rounded-xl border border-[#CBD5E1] bg-white p-4 shadow-xl md:-right-8">
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#64748B]">Interview Performance</p>
              <div className="mt-3 flex items-end gap-2">
                <span className="text-3xl font-bold text-[#0F172A]">82</span>
                <span className="pb-1 text-sm text-[#64748B]">/100</span>
              </div>
              <div className="mt-3 space-y-2 text-xs text-[#475569]">
                <div className="flex justify-between"><span>Technical Skills</span><strong>85</strong></div>
                <div className="flex justify-between"><span>Communication</span><strong>78</strong></div>
                <div className="flex justify-between"><span>Problem Solving</span><strong>83</strong></div>
              </div>
              <p className="mt-3 text-[10px] leading-4 text-[#94A3B8]">Illustrative design preview</p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-[#E2E8F0] bg-white">
        <div className="mx-auto max-w-7xl px-5 py-8 md:px-8">
          <p className="text-center text-sm font-semibold text-[#334155]">
            Everything You Need to Walk Into Your Next Interview Confidently
          </p>
          <div className="mt-6 grid grid-cols-2 gap-5 md:grid-cols-4">
            {[
              ["sparkles", "Resume-Aware AI"],
              ["message", "Realistic Interview Practice"],
              ["chart", "Instant Performance Insights"],
              ["target", "Personalized Career Roadmap"],
            ].map(([icon, label]) => (
              <div key={label} className="flex items-center justify-center gap-2 text-sm font-medium text-[#475569]">
                <LandingIcon name={icon as "sparkles" | "message" | "chart" | "target"} className="h-5 w-5 text-[#2563EB]" />
                {label}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="how-it-works" className="scroll-mt-24 bg-[#F8FAFC] px-5 py-20 md:px-8 md:py-28">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="YOUR JOURNEY TO INTERVIEW CONFIDENCE"
            title="From Resume to Interview-Ready in 5 Simple Steps"
            description="A smarter interview preparation experience, designed around your skills, your goals, and your career."
            centered
          />
          <div className="mt-14 grid gap-5 md:grid-cols-5">
            {howSteps.map((step, index) => (
              <article key={step.number} className="relative rounded-xl border border-[#E2E8F0] bg-white p-5 transition hover:-translate-y-1 hover:border-[#93C5FD] hover:shadow-lg">
                {index < howSteps.length - 1 && (
                  <span className="absolute right-[-12px] top-9 hidden h-px w-6 bg-[#93C5FD] md:block" />
                )}
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#EFF6FF] text-[#2563EB]">
                    <LandingIcon name={step.icon} className="h-5 w-5" />
                  </span>
                  <span className="text-sm font-bold text-[#CBD5E1]">{step.number}</span>
                </div>
                <h3 className="mt-5 font-semibold text-[#0F172A]">{step.title}</h3>
                <p className="mt-3 text-sm leading-6 text-[#64748B]">{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="features" className="scroll-mt-24 px-5 py-20 md:px-8 md:py-28">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="POWERED BY INTELLIGENCE"
            title="More Than Just Interview Questions"
            description="An intelligent interview preparation experience that helps you understand where you stand and what to improve."
            centered
          />
          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => (
              <article
                key={feature.title}
                className={`rounded-xl border border-[#E2E8F0] p-6 transition hover:-translate-y-1 hover:border-[#93C5FD] hover:shadow-lg ${
                  index === 0 || index === 5 ? "bg-[#EFF6FF]" : "bg-white"
                }`}
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#2563EB] text-white">
                  <LandingIcon name={feature.icon} className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-lg font-semibold text-[#0F172A]">{feature.title}</h3>
                <p className="mt-3 text-sm leading-6 text-[#64748B]">{feature.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="interview-modes" className="scroll-mt-24 bg-[#F8FAFC] px-5 py-20 md:px-8 md:py-28">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="YOUR PRACTICE. YOUR STYLE."
            title="Two Ways to Practice. One Goal: Confidence."
            description="Choose the interview experience that matches how you want to prepare."
            centered
          />
          <div className="mt-14 grid gap-6 lg:grid-cols-2">
            <article className="overflow-hidden rounded-2xl border border-[#CBD5E1] bg-white">
              <div className="p-7 md:p-9">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-[#EFF6FF] text-[#2563EB]">
                  <LandingIcon name="message" className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-2xl font-bold">Text Interview</h3>
                <p className="mt-3 leading-7 text-[#64748B]">
                  Take your time, organize your thoughts, and practise answering interview questions through a focused chat experience.
                </p>
                <ul className="mt-6 space-y-3 text-sm text-[#475569]">
                  {["AI-generated interview questions", "One question at a time", "Type and submit answers", "Resume-based follow-up questions", "Detailed answer evaluation"].map((item) => (
                    <li key={item} className="flex items-center gap-3">
                      <LandingIcon name="check" className="h-4 w-4 text-[#16A34A]" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link href="/login?next=/setup" className="mt-7 inline-flex items-center gap-2 font-semibold text-[#2563EB]">
                  Try Text Interview <LandingIcon name="arrow" className="h-4 w-4" />
                </Link>
              </div>
              <div className="border-t border-[#E2E8F0] bg-[#F8FAFC] p-6">
                <div className="rounded-xl border border-[#E2E8F0] bg-white p-4">
                  <div className="flex gap-3">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#2563EB] text-white"><LandingIcon name="mic" className="h-4 w-4" /></span>
                    <p className="max-w-sm rounded-lg rounded-tl-none bg-[#EFF6FF] p-3 text-sm text-[#334155]">
                      Tell me about a project you built and the challenge you solved.
                    </p>
                  </div>
                  <div className="mt-4 ml-11 rounded-lg border border-[#E2E8F0] p-3 text-sm text-[#64748B]">Type your answer...</div>
                </div>
              </div>
            </article>

            <article className="overflow-hidden rounded-2xl border border-[#0F172A] bg-[#0F172A] text-white">
              <div className="p-7 md:p-9">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-[#2563EB] text-white">
                  <LandingIcon name="video" className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-2xl font-bold">Video Interview</h3>
                <p className="mt-3 leading-7 text-white/70">
                  Experience a more realistic interview with an AI-powered video interviewer and practise responding naturally.
                </p>
                <ul className="mt-6 space-y-3 text-sm text-white/75">
                  {["AI interviewer avatar", "Interactive interview experience", "Five-minute practice session", "Real-time conversational experience where supported", "Transcript-based evaluation"].map((item) => (
                    <li key={item} className="flex items-center gap-3">
                      <LandingIcon name="check" className="h-4 w-4 text-[#93C5FD]" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link href="/login?next=/setup" className="mt-7 inline-flex items-center gap-2 font-semibold text-[#93C5FD]">
                  Try Video Interview <LandingIcon name="arrow" className="h-4 w-4" />
                </Link>
              </div>
              <div className="border-t border-white/10 bg-[#111C33] p-6">
                <div className="relative aspect-video overflow-hidden rounded-xl bg-[#0B1220]">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#2563EB]">
                      <LandingIcon name="briefcase" className="h-9 w-9" />
                    </div>
                  </div>
                  <span className="absolute bottom-4 left-4 rounded-full bg-black/40 px-3 py-1 text-xs text-white">AI interviewer</span>
                  <span className="absolute right-4 top-4 h-2.5 w-2.5 rounded-full bg-[#16A34A]" />
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section id="scorecard" className="scroll-mt-24 bg-[#EFF6FF] px-5 py-20 md:px-8 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <SectionHeading
              eyebrow="KNOW WHERE YOU STAND"
              title="Every Answer Has a Lesson. Every Score Has a Next Step."
              description="Your interview doesn't end when the last question is answered. It ends with a clear understanding of what you did well and how to get better."
            />
            <div className="mt-8 space-y-6">
              {[
                ["Understand every answer.", "See the evidence behind feedback and learn what to make clearer."],
                ["Identify missing skills.", "Know which skills need more practice for your target role."],
                ["Know what project to build next.", "Turn skill gaps into a practical portfolio project."],
              ].map(([title, description]) => (
                <div key={title} className="flex gap-4">
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#2563EB] text-white">
                    <LandingIcon name="check" className="h-4 w-4" />
                  </span>
                  <div>
                    <h3 className="font-semibold text-[#0F172A]">{title}</h3>
                    <p className="mt-1 text-sm leading-6 text-[#64748B]">{description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-[#BFDBFE] bg-white p-6 shadow-[0_24px_70px_-30px_rgba(37,99,235,0.35)] md:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E2E8F0] pb-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#2563EB]">Illustrative example</p>
                <h3 className="mt-2 text-xl font-bold">Your Interview Report</h3>
                <p className="mt-1 text-sm text-[#64748B]">Software Developer</p>
              </div>
              <div className="text-right">
                <span className="text-4xl font-bold text-[#2563EB]">82</span>
                <span className="text-sm text-[#64748B]">/100</span>
              </div>
            </div>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              <div className="space-y-5">
                <ProgressBar label="Technical Knowledge" score={85} />
                <ProgressBar label="Communication" score={78} />
                <ProgressBar label="Problem Solving" score={83} />
                <ProgressBar label="Answer Relevance" score={82} />
              </div>
              <div className="space-y-4">
                <div className="rounded-xl bg-[#F0FDF4] p-4">
                  <p className="text-sm font-bold text-[#166534]">Your Strengths</p>
                  <ul className="mt-3 space-y-2 text-xs leading-5 text-[#475569]">
                    <li>Clear understanding of core concepts.</li>
                    <li>Good explanation of project experience.</li>
                  </ul>
                </div>
                <div className="rounded-xl bg-[#FFF7ED] p-4">
                  <p className="text-sm font-bold text-[#9A3412]">Skills to Improve</p>
                  <ul className="mt-3 space-y-2 text-xs leading-5 text-[#475569]">
                    <li>System design fundamentals.</li>
                    <li>Advanced database optimization.</li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="mt-5 rounded-xl border border-[#BFDBFE] bg-[#EFF6FF] p-5">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#2563EB]">Your Next Project</p>
              <h4 className="mt-2 font-semibold">Build a Real-Time Collaborative Task Management Platform.</h4>
              <p className="mt-2 text-sm leading-6 text-[#64748B]">
                Practise authentication, database design, API development, and real-time communication.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="why-ai-interviewer" className="scroll-mt-24 px-5 py-20 md:px-8 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <SectionHeading
              eyebrow="WHY CHOOSE AI INTERVIEWER"
              title="Prepare With Clarity, Not Guesswork."
              description="A focused practice experience built around your goals, your resume, and the feedback you need to improve."
            />
            <div className="grid gap-5 sm:grid-cols-2">
              {whyItems.map((item) => (
                <article key={item.title} className="border-l-2 border-[#BFDBFE] pl-5">
                  <LandingIcon name={item.icon} className="h-6 w-6 text-[#2563EB]" />
                  <h3 className="mt-4 font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#64748B]">{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className="scroll-mt-24 bg-[#F8FAFC] px-5 py-20 md:px-8 md:py-28">
        <div className="mx-auto max-w-4xl">
          <SectionHeading
            eyebrow="FREQUENTLY ASKED QUESTIONS"
            title="Questions About Your Interview Practice"
            description="Everything you need to know before starting your first AI interview."
            centered
          />
          <div className="mt-12 divide-y divide-[#E2E8F0] border-y border-[#E2E8F0]">
            {faqItems.map((item, index) => {
              const open = openFaq === index;
              return (
                <div key={item.question}>
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={`faq-answer-${index}`}
                    onClick={() => setOpenFaq(open ? -1 : index)}
                    className="flex w-full items-center justify-between gap-5 py-5 text-left font-semibold text-[#0F172A]"
                  >
                    {item.question}
                    <span className={`text-2xl font-light text-[#2563EB] transition-transform ${open ? "rotate-45" : ""}`}>+</span>
                  </button>
                  <div
                    id={`faq-answer-${index}`}
                    className={`grid transition-[grid-template-rows] duration-300 ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                  >
                    <div className="overflow-hidden">
                      <p className="pb-5 pr-10 text-sm leading-7 text-[#64748B]">{item.answer}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#0F172A] px-5 py-20 md:px-8 md:py-24">
        <div className="mx-auto max-w-5xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#93C5FD]">START YOUR PRACTICE</p>
          <h2 className="mt-5 text-3xl font-bold tracking-tight text-white md:text-5xl">
            Your Next Opportunity Starts With Preparation.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-white/70">
            Take five minutes to discover your strengths, improve your answers, and build the skills that move your career forward.
          </p>
          <Link
            href="/login?next=/setup"
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-7 py-4 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#3B82F6]"
          >
            Start Your Free Interview <LandingIcon name="arrow" className="h-4 w-4" />
          </Link>
          <p className="mt-4 text-sm text-white/55">Choose text or video. Get personalized feedback. Build your confidence.</p>
        </div>
      </section>

      <footer className="border-t border-[#E2E8F0] bg-white px-5 py-12 md:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-10 md:flex-row">
            <div className="max-w-md">
              <Link href="/" className="inline-flex items-center gap-3 font-bold text-[#0F172A]">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#2563EB] text-white">
                  <LandingIcon name="briefcase" className="h-5 w-5" />
                </span>
                AI Interviewer
              </Link>
              <p className="mt-4 text-sm leading-6 text-[#64748B]">
                An intelligent interview preparation platform designed to help students become more confident and career-ready.
              </p>
            </div>
            <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-[#475569]">
              <Link href="/" className="hover:text-[#2563EB]">Home</Link>
              <a href="#how-it-works" className="hover:text-[#2563EB]">How It Works</a>
              <a href="#features" className="hover:text-[#2563EB]">Features</a>
              <a href="#faq" className="hover:text-[#2563EB]">FAQ</a>
              <Link href="/login?next=/setup" className="font-semibold text-[#2563EB]">Go to Dashboard</Link>
            </nav>
          </div>
          <div className="mt-10 flex flex-col gap-3 border-t border-[#E2E8F0] pt-6 text-xs text-[#64748B] md:flex-row md:items-center md:justify-between">
            <p>© 2026 AI Interviewer. Built to help students prepare for their next opportunity.</p>
            <p>AI-generated scores and feedback are intended for educational and interview preparation purposes only.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
