"use client";

import { useEffect, useRef, useState } from "react";
import type { Dictionary } from "@/i18n/dictionaries";
import { divisions } from "@/content/divisions";
import { products } from "@/content/products";
import {
  contactTopics,
  LIMITS,
  validateContact,
  type ContactErrors,
  type ContactPayload,
  type ContactTopic,
} from "@/lib/contact";
import { ArrowRight, CheckIcon } from "./Icons";

type Status = "idle" | "sending" | "success" | "error";

const EMPTY: ContactPayload = {
  topic: "general",
  division: "group",
  firstName: "",
  lastName: "",
  email: "",
  company: "",
  phone: "",
  message: "",
  consent: false,
  product: "",
  website: "",
};

export function ContactForm({ dict }: { dict: Dictionary }) {
  const f = dict.contact.form;
  const [data, setData] = useState<ContactPayload>(EMPTY);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  // Pre-fill from links such as /contact?topic=partnership or ?topic=product&product=<slug>
  useEffect(() => {
    const apply = () => {
      const params = new URLSearchParams(window.location.search);
      const topic = params.get("topic");
      const product = params.get("product");
      const business = params.get("business");
      const job = params.get("poste")?.slice(0, 120);
      setData((d) => {
        const next = { ...d };
        if (topic && (contactTopics as readonly string[]).includes(topic)) next.topic = topic as ContactTopic;
        const p = products.find((x) => x.slug === product);
        if (p) {
          next.topic = "product";
          next.product = p.slug;
        }
        if (business && divisions.some((x) => x.slug === business)) next.division = business;
        if (job && !d.message) next.message = `Candidature pour le poste : ${job}\n\n`;
        return next;
      });
    };
    apply();
    // Topic links on the same page only change the query string.
    window.addEventListener("contact:topic", apply);
    return () => window.removeEventListener("contact:topic", apply);
  }, []);

  useEffect(() => {
    if (status === "success") successRef.current?.focus();
  }, [status]);

  const update = <K extends keyof ContactPayload>(key: K, value: ContactPayload[K]) => {
    setData((d) => ({ ...d, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const found = validateContact(data);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      const first = Object.keys(found)[0];
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const body = (await res.json().catch(() => null)) as { errors?: ContactErrors } | null;
        if (body?.errors) setErrors(body.errors);
        setStatus("error");
        return;
      }
      setStatus("success");
      setData(EMPTY);
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="form-success" ref={successRef} tabIndex={-1} role="status">
        <span className="form-success__icon">
          <CheckIcon />
        </span>
        <h2 className="h2" style={{ fontSize: "1.75rem" }}>
          {f.successTitle}
        </h2>
        <p className="lead">{f.successText}</p>
        <button type="button" className="btn btn--secondary" onClick={() => setStatus("idle")}>
          {f.sendAnother}
        </button>
      </div>
    );
  }

  const err = (key: keyof ContactPayload) =>
    errors[key] ? (
      <span className="field__error" id={`${key}-error`}>
        {f.errors[errors[key]!]}
      </span>
    ) : null;

  const describedBy = (key: keyof ContactPayload) => (errors[key] ? `${key}-error` : undefined);
  const hasErrors = Object.values(errors).some(Boolean);

  return (
    <form ref={formRef} className="form" onSubmit={onSubmit} noValidate>
      <div className="form__head">
        <h2 className="h2" style={{ fontSize: "1.75rem" }}>
          {f.title}
        </h2>
        <p>{f.required} (*).</p>
      </div>

      {status === "error" && (
        <p className="form-alert form-alert--error" role="alert">
          {hasErrors ? f.errorSummary : f.errorGeneric}
        </p>
      )}

      <div className="form__row">
        <div className="field" data-invalid={!!errors.topic}>
          <label htmlFor="topic">{f.topic} *</label>
          <select id="topic" name="topic" value={data.topic} onChange={(e) => update("topic", e.target.value)}>
            {contactTopics.map((t) => (
              <option key={t} value={t}>
                {f.topics[t]}
              </option>
            ))}
          </select>
        </div>
        <div className="field" data-invalid={!!errors.division}>
          <label htmlFor="division">{f.division} *</label>
          <select id="division" name="division" value={data.division} onChange={(e) => update("division", e.target.value)}>
            <option value="group">{f.divisionAny}</option>
            {divisions.map((d) => (
              <option key={d.slug} value={d.slug}>
                {d.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {data.topic === "product" && (
        <div className="field">
          <label htmlFor="product">
            {dict.nav.products} <span className="field__optional">({f.optional})</span>
          </label>
          <select id="product" name="product" value={data.product} onChange={(e) => update("product", e.target.value)}>
            <option value="">{f.productNone}</option>
            {products.map((p) => (
              <option key={p.slug} value={p.slug}>
                {p.name}
              </option>
            ))}
          </select>
        </div>
      )}

      <div className="form__row">
        <div className="field" data-invalid={!!errors.firstName}>
          <label htmlFor="firstName">{f.firstName} *</label>
          <input
            id="firstName"
            name="firstName"
            autoComplete="given-name"
            maxLength={LIMITS.short}
            value={data.firstName}
            onChange={(e) => update("firstName", e.target.value)}
            aria-invalid={!!errors.firstName}
            aria-describedby={describedBy("firstName")}
            required
          />
          {err("firstName")}
        </div>
        <div className="field" data-invalid={!!errors.lastName}>
          <label htmlFor="lastName">{f.lastName} *</label>
          <input
            id="lastName"
            name="lastName"
            autoComplete="family-name"
            maxLength={LIMITS.short}
            value={data.lastName}
            onChange={(e) => update("lastName", e.target.value)}
            aria-invalid={!!errors.lastName}
            aria-describedby={describedBy("lastName")}
            required
          />
          {err("lastName")}
        </div>
      </div>

      <div className="form__row">
        <div className="field" data-invalid={!!errors.email}>
          <label htmlFor="email">{f.email} *</label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            maxLength={LIMITS.email}
            value={data.email}
            onChange={(e) => update("email", e.target.value)}
            aria-invalid={!!errors.email}
            aria-describedby={describedBy("email")}
            required
          />
          {err("email")}
        </div>
        <div className="field">
          <label htmlFor="phone">
            {f.phone} <span className="field__optional">({f.optional})</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            maxLength={LIMITS.phone}
            value={data.phone}
            onChange={(e) => update("phone", e.target.value)}
          />
        </div>
      </div>

      <div className="field">
        <label htmlFor="company">
          {f.company} <span className="field__optional">({f.optional})</span>
        </label>
        <input
          id="company"
          name="company"
          autoComplete="organization"
          maxLength={LIMITS.short}
          value={data.company}
          onChange={(e) => update("company", e.target.value)}
        />
      </div>

      <div className="field" data-invalid={!!errors.message}>
        <label htmlFor="message">{f.message} *</label>
        <textarea
          id="message"
          name="message"
          maxLength={LIMITS.message}
          value={data.message}
          onChange={(e) => update("message", e.target.value)}
          aria-invalid={!!errors.message}
          aria-describedby={describedBy("message")}
          required
        />
        {err("message")}
      </div>

      {/* Honeypot field, hidden from people and assistive technologies. */}
      <div className="honeypot" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" value={data.website} onChange={(e) => update("website", e.target.value)} />
      </div>

      <div className="field" data-invalid={!!errors.consent}>
        <label className="checkbox">
          <input
            type="checkbox"
            name="consent"
            checked={data.consent}
            onChange={(e) => update("consent", e.target.checked)}
            aria-invalid={!!errors.consent}
            aria-describedby={describedBy("consent")}
          />
          <span>{f.consent} *</span>
        </label>
        {err("consent")}
      </div>

      <div>
        <button type="submit" className="btn btn--primary" disabled={status === "sending"}>
          {status === "sending" ? f.sending : f.submit}
          {status !== "sending" && <ArrowRight />}
        </button>
      </div>
    </form>
  );
}
