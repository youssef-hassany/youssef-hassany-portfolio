"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import emailjs from "@emailjs/browser";

const inputClass =
  "mt-1.5 w-full rounded-md border border-line bg-paper px-3 py-2.5 text-base placeholder:text-muted/70 focus:border-accent focus:outline-none";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "serviceID",
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "templateID",
        {
          from_name: formData.name,
          from_email: formData.email,
          subject: formData.subject,
          message: formData.message,
          to_email: "youssefhassany22@gmail.com",
        },
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY,
      );
      setStatus("success");
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (error) {
      console.error("Email sending failed:", error);
      setStatus("error");
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setStatus("idle"), 6000);
    }
  };

  return (
    <section id="contact" className="mx-auto max-w-3xl px-6 py-16">
      <h2 className="text-2xl font-semibold tracking-tight">Contact</h2>
      <p className="mt-4 max-w-xl text-lg">
        I&apos;m open to frontend and full-stack roles. Email is the fastest way
        to reach me:{" "}
        <a href="mailto:youssefhassany22@gmail.com" className="link">
          youssefhassany22@gmail.com
        </a>
      </p>

      <form onSubmit={handleSubmit} className="mt-10 max-w-xl space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="block text-sm font-medium">
            Name
            <input
              className={inputClass}
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              autoComplete="name"
            />
          </label>
          <label className="block text-sm font-medium">
            Email
            <input
              className={inputClass}
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              autoComplete="email"
            />
          </label>
        </div>
        <label className="block text-sm font-medium">
          Subject
          <input
            className={inputClass}
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            required
          />
        </label>
        <label className="block text-sm font-medium">
          Message
          <textarea
            className={`${inputClass} resize-none`}
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
            rows={5}
          />
        </label>

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center gap-2 rounded-md bg-ink px-5 py-2.5 font-medium text-paper transition-opacity hover:opacity-85 disabled:opacity-60"
        >
          <Send size={16} />
          {isSubmitting ? "Sending..." : "Send message"}
        </button>

        <div role="status" aria-live="polite" className="text-sm">
          {status === "success" && (
            <p>Message sent. I&apos;ll get back to you soon.</p>
          )}
          {status === "error" && (
            <p className="text-accent">
              The message didn&apos;t send. Try again, or email me directly at
              youssefhassany22@gmail.com.
            </p>
          )}
        </div>
      </form>
    </section>
  );
}
