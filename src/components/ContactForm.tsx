"use client";

import { ArrowUpRight } from "lucide-react";
import type { FormEvent } from "react";
import { email } from "@/data/data";
import shared from "./shared.module.css";
import styles from "./ContactForm.module.css";

function openDraft(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const name = String(data.get("name")).trim();
  const replyTo = String(data.get("email")).trim();
  const message = String(data.get("message")).trim().replace(/\r?\n/g, "\r\n");
  const subject = `${data.get("topic")} — ${name}`;
  const body = `${message}\r\n\r\n${name}\r\n${replyTo}`;

  window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export default function ContactForm() {
  return (
    <form className={styles.form} action={`mailto:${email}`} onSubmit={openDraft}>
      <label>
        Your name
        <input type="text" name="name" autoComplete="name" maxLength={80} required pattern=".*\S.*" />
      </label>
      <label>
        Email address
        <input type="email" name="email" autoComplete="email" required maxLength={160} />
      </label>
      <label className={styles.row}>
        Topic
        <select name="topic" defaultValue="" required>
          <option value="" disabled>Select a topic</option>
          <option>Executive opportunity</option>
          <option>Advisory project</option>
          <option>Business partnership</option>
          <option>General inquiry</option>
        </select>
      </label>
      <label className={styles.row}>
        Message
        <textarea name="message" rows={4} required maxLength={1000} />
      </label>
      <div className={`${styles.row} ${styles.submit}`}>
        <button type="submit" className={shared.button}>
          Create Email <ArrowUpRight size={18} aria-hidden="true" />
        </button>
        <p>Review and send the draft in your email app.</p>
      </div>
    </form>
  );
}
