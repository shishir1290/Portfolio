"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { Github, Linkedin, Mail, MapPin, Phone, Send, Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";

interface ContactFormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export function ContactSection() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [serverMsg, setServerMsg] = useState("");
  const [mailtoFallback, setMailtoFallback] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>();

  const onSubmit = async (data: ContactFormValues) => {
    setStatus("loading");
    setServerMsg("");
    setMailtoFallback(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();

      if (res.ok && json.delivered) {
        setStatus("success");
        setServerMsg(json.message || "Your message has been sent successfully!");
        reset();
      } else {
        setStatus("error");
        setServerMsg(json.message || "Email relay is not configured on this server.");
        const mailto = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
          `[Portfolio] ${data.subject}`
        )}&body=${encodeURIComponent(`From: ${data.name} (${data.email})\n\n${data.message}`)}`;
        setMailtoFallback(mailto);
      }
    } catch {
      setStatus("error");
      setServerMsg("Network error while sending your message. Please try again or email directly.");
    }
  };

  return (
    <section id="contact" className="relative py-12 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 max-w-2xl space-y-3 sm:mb-12">
          <p className="font-display text-xs font-semibold uppercase tracking-[0.3em] text-[#06B6D4]">
            05 / CONTACT
          </p>
          <h2 className="font-display text-3xl font-bold uppercase sm:text-4xl lg:text-5xl">
            LET&apos;S BUILD SOMETHING <span className="text-gradient">AMAZING TOGETHER.</span>
          </h2>
          <p className="text-base text-[var(--text-secondary)]">
            Have a project, an idea, or an opportunity? I&apos;d love to connect and discuss how we
            can create something meaningful.
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-12">
          {/* Contact Info */}
          <div className="space-y-4 lg:col-span-5">
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="glass-panel flex items-center gap-4 rounded-2xl p-4 transition hover:border-[#06B6D4]/50 sm:p-5"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#06B6D4]/15 text-[#06B6D4] sm:h-12 sm:w-12">
                <Mail size={20} />
              </div>
              <div className="min-w-0">
                <p className="text-xs uppercase tracking-wider text-[var(--text-secondary)]">Email</p>
                <p className="break-all font-display text-xs font-semibold text-[var(--text-main)] sm:text-sm">
                  {PERSONAL_INFO.email}
                </p>
              </div>
            </a>

            <a
              href={`tel:${PERSONAL_INFO.phone}`}
              className="glass-panel flex items-center gap-4 rounded-2xl p-5 transition hover:border-[#6366F1]/50"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#6366F1]/15 text-[#6366F1]">
                <Phone size={20} />
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-[var(--text-secondary)]">Phone</p>
                <p className="font-display text-sm font-semibold text-[var(--text-main)]">
                  {PERSONAL_INFO.phoneDisplay}
                </p>
              </div>
            </a>

            <div className="glass-panel flex items-center gap-4 rounded-2xl p-5">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#A855F7]/15 text-[#A855F7]">
                <MapPin size={20} />
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-[var(--text-secondary)]">Location</p>
                <p className="font-display text-sm font-semibold text-[var(--text-main)]">
                  {PERSONAL_INFO.location}
                </p>
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-panel flex flex-1 items-center justify-center gap-2 rounded-2xl py-3.5 text-sm font-semibold text-[var(--text-main)] transition hover:border-[#6366F1]"
              >
                <Github size={18} />
                GitHub
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-panel flex flex-1 items-center justify-center gap-2 rounded-2xl py-3.5 text-sm font-semibold text-[var(--text-main)] transition hover:border-[#06B6D4]"
              >
                <Linkedin size={18} />
                LinkedIn
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <form
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="glass-panel space-y-5 rounded-3xl p-5 sm:p-8 lg:col-span-7"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  placeholder="Your full name"
                  {...register("name", { required: "Name is required", minLength: { value: 2, message: "Enter at least 2 characters" } })}
                  className="w-full rounded-xl border border-white/10 bg-[#050816]/60 px-4 py-3 text-sm text-[var(--text-main)] placeholder:text-[#64748B] focus:border-[#06B6D4] focus:outline-none"
                />
                {errors.name && <p className="mt-1 text-xs text-rose-400">{errors.name.message}</p>}
              </div>

              <div>
                <label htmlFor="email" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  {...register("email", {
                    required: "Email is required",
                    pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Enter a valid email address" },
                  })}
                  className="w-full rounded-xl border border-white/10 bg-[#050816]/60 px-4 py-3 text-sm text-[var(--text-main)] placeholder:text-[#64748B] focus:border-[#06B6D4] focus:outline-none"
                />
                {errors.email && <p className="mt-1 text-xs text-rose-400">{errors.email.message}</p>}
              </div>
            </div>

            <div>
              <label htmlFor="subject" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                Subject
              </label>
              <input
                id="subject"
                type="text"
                placeholder="Project collaboration, role, or inquiry"
                {...register("subject", { required: "Subject is required", minLength: { value: 3, message: "Enter at least 3 characters" } })}
                className="w-full rounded-xl border border-white/10 bg-[#050816]/60 px-4 py-3 text-sm text-[var(--text-main)] placeholder:text-[#64748B] focus:border-[#06B6D4] focus:outline-none"
              />
              {errors.subject && <p className="mt-1 text-xs text-rose-400">{errors.subject.message}</p>}
            </div>

            <div>
              <label htmlFor="message" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                Message
              </label>
              <textarea
                id="message"
                rows={4}
                placeholder="Tell me about your project or opportunity..."
                {...register("message", { required: "Message is required", minLength: { value: 10, message: "Enter at least 10 characters" } })}
                className="w-full resize-none rounded-xl border border-white/10 bg-[#050816]/60 px-4 py-3 text-sm text-[var(--text-main)] placeholder:text-[#64748B] focus:border-[#06B6D4] focus:outline-none"
              />
              {errors.message && <p className="mt-1 text-xs text-rose-400">{errors.message.message}</p>}
            </div>

            {status === "success" && (
              <div className="flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300">
                <CheckCircle2 size={18} />
                <span>{serverMsg}</span>
              </div>
            )}

            {status === "error" && (
              <div className="space-y-2 rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-3 text-sm text-amber-200">
                <div className="flex items-center gap-2">
                  <AlertCircle size={18} className="shrink-0" />
                  <span>{serverMsg}</span>
                </div>
                {mailtoFallback && (
                  <a
                    href={mailtoFallback}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#06B6D4] underline"
                  >
                    Open in your default email app instead →
                  </a>
                )}
              </div>
            )}

            <button
              type="submit"
              disabled={status === "loading"}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#6366F1] via-[#4F46E5] to-[#06B6D4] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_25px_rgba(99,102,241,0.35)] transition hover:opacity-95 disabled:opacity-60"
            >
              {status === "loading" ? (
                <>
                  <Loader2 size={17} className="animate-spin" />
                  Sending Message...
                </>
              ) : (
                <>
                  <Send size={17} />
                  Send Message
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

