"use client";

import { useState, type ReactNode } from "react";
import SectionHead from "./SectionHead";
import Icon from "./Icon";

const PROPERTY_TYPES = [
  "Residential",
  "Commercial",
  "Letting Agent or Landlord",
  "Listed Building",
  "Other",
];
const SERVICE_OPTIONS = [
  "Driveways",
  "Patios",
  "Decking",
  "Artificial Grass",
  "Roof Soft-Wash",
  "Gutters",
  "Render / UPVC / Facade",
  "Other",
];

type FormState = {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  postcode: string;
  propertyType: string;
  services: string[];
  size: string;
  comments: string;
};

const EMPTY: FormState = {
  firstName: "",
  lastName: "",
  phone: "",
  email: "",
  postcode: "",
  propertyType: "",
  services: [],
  size: "",
  comments: "",
};

type Errors = Partial<Record<keyof FormState, boolean>>;

function Field({
  label,
  children,
  error,
}: {
  label: string;
  children: ReactNode;
  error?: boolean;
}) {
  return (
    <label className={"qf-field" + (error ? " qf-field-err" : "")}>
      <span className="qf-label">
        {label}
        {error && <span className="qf-err"> · required</span>}
      </span>
      {children}
    </label>
  );
}

export default function QuoteForm() {
  const [state, setState] = useState<FormState>(EMPTY);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Errors>({});

  const set = <K extends keyof FormState>(k: K, v: FormState[K]) =>
    setState((s) => ({ ...s, [k]: v }));

  const toggleService = (s: string) =>
    setState((st) => ({
      ...st,
      services: st.services.includes(s)
        ? st.services.filter((x) => x !== s)
        : [...st.services, s],
    }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Errors = {};
    if (!state.firstName.trim()) errs.firstName = true;
    if (!state.lastName.trim()) errs.lastName = true;
    if (!state.phone.trim()) errs.phone = true;
    if (!state.email.trim() || !/@/.test(state.email)) errs.email = true;
    if (!state.postcode.trim()) errs.postcode = true;
    if (!state.propertyType) errs.propertyType = true;
    if (state.services.length === 0) errs.services = true;
    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      // TODO: wire to real endpoint (Formspree, /api/quote, email-to-owner).
      // Include honeypot + rate-limit + recipient routing.
      setSubmitted(true);
    }
  };

  if (submitted) {
    return (
      <section className="sec sec-quote" id="quote" data-theme="dark">
        <div className="sec-inner">
          <div className="quote-success">
            <div className="qs-check">
              <Icon name="check" size={42} />
            </div>
            <h2 className="qs-title">
              Thanks — we&apos;ll message you back within one working day.
            </h2>
            <p className="qs-sub">Usually faster.</p>
            <button
              className="btn btn-ghost"
              onClick={() => {
                setSubmitted(false);
                setState(EMPTY);
                setErrors({});
              }}
            >
              Send another
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="sec sec-quote" id="quote" data-theme="dark">
      <div className="sec-inner">
        <SectionHead
          kicker="GET A QUOTE"
          title="Tell us what needs doing."
          sub="A few quick details — we'll come back with a fixed price, usually the same day."
        />
        <form className="quote-form" onSubmit={submit} noValidate>
          <div className="qf-row">
            <Field label="First name" error={errors.firstName}>
              <input
                type="text"
                value={state.firstName}
                onChange={(e) => set("firstName", e.target.value)}
                autoComplete="given-name"
              />
            </Field>
            <Field label="Last name" error={errors.lastName}>
              <input
                type="text"
                value={state.lastName}
                onChange={(e) => set("lastName", e.target.value)}
                autoComplete="family-name"
              />
            </Field>
          </div>
          <div className="qf-row">
            <Field label="Phone" error={errors.phone}>
              <input
                type="tel"
                value={state.phone}
                onChange={(e) => set("phone", e.target.value)}
                placeholder="07…"
                autoComplete="tel"
              />
            </Field>
            <Field label="Email" error={errors.email}>
              <input
                type="email"
                value={state.email}
                onChange={(e) => set("email", e.target.value)}
                autoComplete="email"
              />
            </Field>
          </div>
          <div className="qf-row">
            <Field label="Postcode" error={errors.postcode}>
              <input
                type="text"
                value={state.postcode}
                onChange={(e) => set("postcode", e.target.value.toUpperCase())}
                placeholder="SG1…"
                autoComplete="postal-code"
              />
            </Field>
            <Field label="Property type" error={errors.propertyType}>
              <select
                value={state.propertyType}
                onChange={(e) => set("propertyType", e.target.value)}
              >
                <option value="">Select…</option>
                {PROPERTY_TYPES.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </Field>
          </div>
          <Field label="Services" error={errors.services}>
            <div className="qf-chips">
              {SERVICE_OPTIONS.map((s) => (
                <button
                  type="button"
                  key={s}
                  className={
                    "qf-chip" +
                    (state.services.includes(s) ? " qf-chip-on" : "")
                  }
                  onClick={() => toggleService(s)}
                >
                  <span className="qf-chip-check">
                    {state.services.includes(s) ? "✓" : "+"}
                  </span>
                  {s}
                </button>
              ))}
            </div>
          </Field>
          <Field label="Approximate size">
            <input
              type="text"
              value={state.size}
              onChange={(e) => set("size", e.target.value)}
              placeholder="e.g. 80 m², full driveway, 2-storey semi…"
            />
          </Field>
          <Field label="Anything else we should know?">
            <textarea
              rows={4}
              value={state.comments}
              onChange={(e) => set("comments", e.target.value)}
              placeholder="Access, pets, timing, whatever's helpful."
            />
          </Field>
          <div className="qf-submit-row">
            <p className="qf-reassure">
              We&apos;ll reply within one working day — usually faster.
            </p>
            <button type="submit" className="btn btn-red btn-lg btn-glitch">
              <span className="btn-glitch-label" data-label="Send it over">
                Send it over
              </span>
              <Icon name="arrow" size={14} />
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
