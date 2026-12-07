"use client";

import type { FormEvent } from "react";

export default function ContactForm() {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "");
    const email = String(formData.get("email") ?? "");
    const subject = String(formData.get("subject") ?? "").trim();
    const message = String(formData.get("message") ?? "");
    const emailSubject = subject || `Website message from ${name}`;
    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;

    window.location.assign(
      `mailto:renascentrehabcenter@gmail.com?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(body)}`,
    );
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <label>
        Your name
        <input autoComplete="name" name="name" required />
      </label>
      <label>
        Your email
        <input autoComplete="email" name="email" type="email" required />
      </label>
      <label className="contact-form-wide">
        Subject
        <input name="subject" />
      </label>
      <label className="contact-form-wide">
        Your message
        <textarea name="message" rows={5} required />
      </label>
      <p className="contact-form-note">
        Your email app will open with your message ready to send.
      </p>
      <button className="button button-gold contact-form-submit" type="submit">
        Continue to email
      </button>
    </form>
  );
}
