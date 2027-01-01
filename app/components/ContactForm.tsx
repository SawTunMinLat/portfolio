"use client";

import { useState, type FormEvent } from "react";
import { profile } from "@/data/portfolio";

const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ?? "";

type FormStatus = "idle" | "submitting" | "success" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;

    if (!ACCESS_KEY || ACCESS_KEY === "your-web3forms-access-key-here") {
      setStatus("error");
      setFeedback(
        `Form key is not configured yet. You can reach out directly via ${profile.email}.`
      );
      return;
    }

    setStatus("submitting");
    setFeedback("");

    const formData = new FormData(form);
    formData.append("access_key", ACCESS_KEY);
    formData.append("from_name", `${profile.name} Portfolio`);
    formData.append("subject", `Portfolio Inquiry — ${profile.name}`);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      const data = (await response.json()) as {
        success?: boolean;
        message?: string;
      };

      if (response.ok && data.success) {
        setStatus("success");
        setFeedback("Message sent! Thank you for reaching out.");
        form.reset();
      } else {
        setStatus("error");
        setFeedback(
          data.message || "Could not send message right now. Please try again."
        );
      }
    } catch {
      setStatus("error");
      setFeedback("Network error while sending message. Please try again.");
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4"
    >
      <input
        type="checkbox"
        name="botcheck"
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
      />

      <div>
        <label
          htmlFor="portfolio-name"
          className="block text-sm font-medium text-slate-700 mb-1"
        >
          Name <span className="text-orange-600">*</span>
        </label>
        <input
          id="portfolio-name"
          type="text"
          name="name"
          required
          placeholder="Your name or company"
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0f2b66]"
        />
      </div>

      <div>
        <label
          htmlFor="portfolio-email"
          className="block text-sm font-medium text-slate-700 mb-1"
        >
          Email <span className="text-orange-600">*</span>
        </label>
        <input
          id="portfolio-email"
          type="email"
          name="email"
          required
          placeholder="name@company.com"
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0f2b66]"
        />
      </div>

      <div>
        <label
          htmlFor="portfolio-message"
          className="block text-sm font-medium text-slate-700 mb-1"
        >
          Message <span className="text-orange-600">*</span>
        </label>
        <textarea
          id="portfolio-message"
          name="message"
          rows={4}
          required
          placeholder="Project, collaboration, or opportunity details..."
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0f2b66]"
        />
      </div>

      {status === "success" && (
        <div
          role="status"
          className="rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-sm text-emerald-800"
        >
          {feedback}
        </div>
      )}

      {status === "error" && (
        <div
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700"
        >
          {feedback}
        </div>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full bg-[#0f2b66] hover:bg-[#0b1f4d] disabled:bg-slate-400 disabled:cursor-not-allowed text-white font-semibold py-2.5 rounded-lg text-sm transition"
      >
        {status === "submitting" ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
}
