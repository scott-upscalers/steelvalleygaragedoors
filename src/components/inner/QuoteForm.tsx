"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { BUSINESS } from "@/content/business";
import { sendToInbox } from "@/lib/formsubmit";
import Rollie from "../Rollie";
import { ArrowUpRight } from "../icons";

const NOT_SURE = "Not sure yet";
const EMPTY = { name: "", phone: "", email: "", location: "", service: NOT_SURE, contact: "Phone", message: "" };
type Field = keyof typeof EMPTY;
type Status = "idle" | "sending" | "sent" | "failed";

/** Estimate request form with a live "work order" preview of what has been typed. */
export default function QuoteForm({ serviceNames, children }: { serviceNames: string[]; children: React.ReactNode }) {
  const [values, setValues] = useState(EMPTY);
  const [status, setStatus] = useState<Status>("idle");

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const honeypot = String(new FormData(event.currentTarget).get("_honey") ?? "");
    setStatus("sending");
    try {
      await sendToInbox(
        `Website request: ${values.service}`,
        {
          Name: values.name,
          Phone: values.phone,
          Email: values.email || "Not given",
          "City or ZIP": values.location,
          Service: values.service,
          "Contact by": values.contact,
          Message: values.message || "None",
        },
        honeypot,
      );
      setStatus("sent");
    } catch (error) {
      console.error(error);
      setStatus("failed");
    }
  };

  const bind = (field: Field) => ({
    id: field,
    name: field,
    value: values[field],
    onChange: (event: { target: { value: string } }) => setValues({ ...values, [field]: event.target.value }),
  });

  const reset = () => {
    setValues(EMPTY);
    setStatus("idle");
  };

  return (
    <div className="contact-page__grid">
      <div className="contact-page__form-container">
        {status === "sent" ? (
          <div className="contact-page__success" role="status">
            <Rollie view="head" sizes="160px" className="contact-page__success-rollie" />
            <h2>Got it. Thank you!</h2>
            <p>Your request is on its way to us. If it can&apos;t wait, call {BUSINESS.phone.display}.</p>
            <button type="button" className="contact-page__reset-btn" onClick={reset}>
              Send another request
            </button>
          </div>
        ) : (
          <form className="contact-form" onSubmit={onSubmit}>
            <div className="contact-form__row">
              <div className="contact-form__field">
                <label htmlFor="name">Full name *</label>
                <input {...bind("name")} type="text" required autoComplete="name" />
              </div>
              <div className="contact-form__field">
                <label htmlFor="phone">Phone *</label>
                <input {...bind("phone")} type="tel" required autoComplete="tel" />
              </div>
            </div>
            <div className="contact-form__row">
              <div className="contact-form__field">
                <label htmlFor="email">Email</label>
                <input {...bind("email")} type="email" autoComplete="email" />
              </div>
              <div className="contact-form__field">
                <label htmlFor="location">City or ZIP *</label>
                <input {...bind("location")} type="text" required autoComplete="postal-code" />
              </div>
            </div>
            <div className="contact-form__row">
              <div className="contact-form__field">
                <label htmlFor="service">Service needed</label>
                <select {...bind("service")}>
                  {[NOT_SURE, ...serviceNames].map((name) => (
                    <option key={name}>{name}</option>
                  ))}
                </select>
              </div>
              <div className="contact-form__field">
                <label htmlFor="contact">Best way to reach you</label>
                <select {...bind("contact")}>
                  {["Phone", "Text", "Email"].map((way) => (
                    <option key={way}>{way}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="contact-form__field">
              <label htmlFor="message">What is the door doing?</label>
              <textarea {...bind("message")} rows={5} placeholder="Loud bang, won't open, hangs on one side..." />
            </div>
            <input type="text" name="_honey" className="contact-form__honeypot" tabIndex={-1} autoComplete="off" aria-hidden="true" />

            <p className="contact-form__consent">
              By sending this form you agree to be contacted by phone, text or email about your request. See our{" "}
              <Link href="/privacy">Privacy Policy</Link>.
            </p>
            {status === "failed" && (
              <p className="contact-form__error" role="alert">
                Sorry, that didn&apos;t send. Please call <a href={BUSINESS.phone.href}>{BUSINESS.phone.display}</a> instead.
              </p>
            )}
            <button type="submit" className="contact-form__submit" disabled={status === "sending"}>
              {status === "sending" ? "Sending..." : "Get a Free Estimate"}
              <ArrowUpRight />
            </button>
          </form>
        )}
      </div>

      <div className="contact-page__info-container">
        <div className="contact-preview" aria-hidden="true">
          <div className="contact-preview__header">
            <span className="contact-preview__dot" />
            <span className="contact-preview__dot" />
            <span className="contact-preview__dot" />
            <span className="contact-preview__title">YOUR WORK ORDER</span>
          </div>
          <div className="contact-preview__meta">
            <span className="contact-preview__tag">Free estimate</span>
            <span className="contact-preview__date">{status === "sent" ? "Sent" : "Draft"}</span>
          </div>
          <div className="contact-preview__content">
            <PreviewLine label="Name" value={values.name || "Your name"} />
            <PreviewLine label="Phone" value={values.phone || "Your number"} />
            <PreviewLine label="Where" value={values.location || "City or ZIP"} />
            <PreviewLine label="Job" value={values.service} accent />
          </div>
        </div>
        {children}
      </div>
    </div>
  );
}

function PreviewLine({ label, value, accent = false }: { label: string; value: string; accent?: boolean }) {
  return (
    <p className="contact-preview__line">
      <span className="lbl">{label}:</span>
      <span className={`val ${accent ? "text-accent" : ""}`.trim()}>{value}</span>
    </p>
  );
}
