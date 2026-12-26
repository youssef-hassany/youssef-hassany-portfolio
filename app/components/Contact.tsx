"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import emailjs from "@emailjs/browser";
import { email } from "../lib/links";
import { CornerWeb } from "./Doodles";
import Skyline from "./Skyline";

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
          // EmailJS sends from my own Gmail, which lists these as "me", so the
          // visitor's name and address go in the subject and message too.
          subject: `${formData.name} (${formData.email}): ${formData.subject}`,
          message: `From: ${formData.name} <${formData.email}>\n\n${formData.message}`,
          from_name: formData.name,
          from_email: formData.email,
          to_email: email,
          // Names used by EmailJS's stock templates
          name: formData.name,
          email: formData.email,
          title: formData.subject,
          reply_to: formData.email,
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
    <section
      id="contact"
      className="relative isolate overflow-hidden bg-blue pb-44 pt-20 text-white sm:pt-28"
    >
      <div
        className="halftone absolute inset-0 -z-10 text-night opacity-25 [mask-image:linear-gradient(to_top_right,black,transparent_65%)]"
        aria-hidden
      />
      <CornerWeb className="pointer-events-none absolute right-0 top-0 -z-10 w-44 opacity-35 sm:w-72 lg:w-[30rem]" />
      <Skyline className="night-city absolute inset-x-0 bottom-0 -z-10 h-52 w-full sm:h-64 lg:h-80" />

      <div className="wrap grid gap-x-16 gap-y-12 lg:grid-cols-2">
        <div>
          <h2 className="title">Contact</h2>
          <p className="mt-8 max-w-md text-xl">
            I&apos;m open to software developer roles. Email is the fastest way
            to reach me:
          </p>
          <a
            href={`mailto:${email}`}
            className="mt-4 inline-block break-all text-xl font-bold underline decoration-sun decoration-[3px] underline-offset-8 hover:decoration-[5px] sm:text-2xl"
          >
            {email}
          </a>
        </div>

        <form
          onSubmit={handleSubmit}
          className="panel space-y-5 bg-paper p-6 text-ink sm:p-8"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block font-semibold">
              Name
              <input
                className="field"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                autoComplete="name"
              />
            </label>
            <label className="block font-semibold">
              Email
              <input
                className="field"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                autoComplete="email"
              />
            </label>
          </div>
          <label className="block font-semibold">
            Subject
            <input
              className="field"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              required
            />
          </label>
          <label className="block font-semibold">
            Message
            <textarea
              className="field resize-y"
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
            className="btn disabled:opacity-60"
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
                The message didn&apos;t send. Try again, or email me directly at{" "}
                {email}.
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
