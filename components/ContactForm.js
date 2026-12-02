"use client";

import { useState } from "react";
import { site } from "../data/site";

const emptyForm = {
  name: "",
  email: "",
  phone: "",
  message: "",
};

export default function ContactForm() {
  const [form, setForm] = useState(emptyForm);
  // "idle" | "sending" | "success" | "error"
  const [status, setStatus] = useState("idle");

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  // Fallback: opens the visitor's email app (used only if no access key is set)
  function openEmailApp() {
    const name = form.name.trim();
    const subject = `New Website Project Request - ${name}`;
    const body =
      `Hello ${site.ownerName},\n\n` +
      "I would like to request a website.\n\n" +
      "CLIENT DETAILS\n" +
      `Name: ${name}\n` +
      `Email: ${form.email.trim()}\n` +
      `Phone: ${form.phone.trim() || "Not provided"}\n\n` +
      "PROJECT DETAILS\n" +
      `Description: ${form.message.trim()}\n\n` +
      "Thank you.";

    window.location.href =
      `mailto:${site.email}` +
      `?subject=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(body)}`;
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
    if (!accessKey) {
      openEmailApp();
      return;
    }

    setStatus("sending");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `New Website Project Request - ${form.name.trim()}`,
          from_name: "Portfolio Website",
          name: form.name.trim(),
          email: form.email.trim(), // lets you hit Reply to answer the client
          phone: form.phone.trim() || "Not provided",
          message: form.message.trim(),
        }),
      });

      const result = await response.json();

      if (result.success) {
        setStatus("success");
        setForm(emptyForm);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-row">
        <div className="form-group">
          <label htmlFor="name">Your Name</label>
          <input
            type="text"
            id="name"
            name="name"
            placeholder="Enter your full name"
            value={form.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">Your Email</label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="example@gmail.com"
            value={form.email}
            onChange={handleChange}
            required
          />
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="phone">Phone Number (optional)</label>
        <input
          type="tel"
          id="phone"
          name="phone"
          placeholder="Enter your phone number"
          value={form.phone}
          onChange={handleChange}
        />
      </div>

      <div className="form-group">
        <label htmlFor="message">Describe Your Project</label>
        <textarea
          id="message"
          name="message"
          rows={5}
          placeholder="Describe the website you want..."
          value={form.message}
          onChange={handleChange}
          required
        />
      </div>

      <button
        type="submit"
        className="send-btn"
        disabled={status === "sending"}
      >
        {status === "sending" ? "Sending..." : "Send Message ↗"}
      </button>

      {status === "success" && (
        <p className="form-status success" role="status">
          ✓ Thank you! Your request was sent. I&apos;ll get back to you soon.
        </p>
      )}
      {status === "error" && (
        <p className="form-status error" role="alert">
          Something went wrong. Please try again or email me at {site.email}.
        </p>
      )}
    </form>
  );
}
