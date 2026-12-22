"use client";

import { useRef, useState, type FormEvent } from "react";
import type { EnquiryFormContent } from "@/content/types";
import { buildWhatsAppUrl } from "@/lib/company";
import { WhatsAppIcon } from "./Icons";

export type AudienceKey = "employer" | "jobSeeker" | "other";

interface EnquiryFormProps {
  content: EnquiryFormContent;
  defaultAudience?: AudienceKey;
  idPrefix?: string;
}

export function EnquiryForm({
  content,
  defaultAudience = "employer",
  idPrefix = "enquiry",
}: EnquiryFormProps) {
  const [audience, setAudience] = useState<AudienceKey>(defaultAudience);
  const [name, setName] = useState("");
  const [country, setCountry] = useState("");
  const [work, setWork] = useState("");
  const [message, setMessage] = useState("");
  const [nameError, setNameError] = useState("");
  const [lastWhatsAppUrl, setLastWhatsAppUrl] = useState("");
  const nameInputRef = useRef<HTMLInputElement>(null);

  const audienceLabelMap: Record<AudienceKey, string> = {
    employer: content.fields.audienceOptions.employer,
    jobSeeker: content.fields.audienceOptions.jobSeeker,
    other: content.fields.audienceOptions.other,
  };

  const countryHint =
    audience === "employer"
      ? content.fields.countryHintEmployer
      : audience === "jobSeeker"
        ? content.fields.countryHintJobSeeker
        : "";

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedName = name.trim();
    if (!trimmedName) {
      setNameError(content.fields.nameRequiredError);
      nameInputRef.current?.focus();
      return;
    }

    setNameError("");

    const lines: string[] = [
      content.template.greeting,
      `${content.template.audiencePrefix}: ${audienceLabelMap[audience]}`,
      `${content.template.namePrefix}: ${trimmedName}`,
    ];

    const trimmedCountry = country.trim();
    if (trimmedCountry) {
      lines.push(`${content.template.countryPrefix}: ${trimmedCountry}`);
    }

    const trimmedWork = work.trim();
    if (trimmedWork) {
      lines.push(`${content.template.workPrefix}: ${trimmedWork}`);
    }

    const trimmedMessage = message.trim();
    if (trimmedMessage) {
      lines.push(`${content.template.messagePrefix}: ${trimmedMessage}`);
    }

    const url = buildWhatsAppUrl(lines.join("\n"));
    setLastWhatsAppUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  const audienceId = `${idPrefix}-audience`;
  const nameId = `${idPrefix}-name`;
  const nameErrorId = `${idPrefix}-name-error`;
  const countryId = `${idPrefix}-country`;
  const countryHintId = `${idPrefix}-country-hint`;
  const workId = `${idPrefix}-work`;
  const messageId = `${idPrefix}-message`;

  return (
    <div className="enquiry-card">
      <h2>{content.heading}</h2>
      <form onSubmit={handleSubmit} noValidate className="form-grid">
        <div className="form-row-2">
          <div className="field">
            <label htmlFor={audienceId}>
              {content.fields.audienceLabel}
              <span className="required-mark" aria-hidden="true">
                *
              </span>
            </label>
            <select
              id={audienceId}
              name="audience"
              required
              value={audience}
              onChange={(event) =>
                setAudience(event.target.value as AudienceKey)
              }
            >
              <option value="employer">
                {content.fields.audienceOptions.employer}
              </option>
              <option value="jobSeeker">
                {content.fields.audienceOptions.jobSeeker}
              </option>
              <option value="other">
                {content.fields.audienceOptions.other}
              </option>
            </select>
          </div>

          <div className="field">
            <label htmlFor={nameId}>
              {content.fields.nameLabel}
              <span className="required-mark" aria-hidden="true">
                *
              </span>
            </label>
            <input
              ref={nameInputRef}
              id={nameId}
              name="name"
              type="text"
              autoComplete="name"
              required
              value={name}
              onChange={(event) => {
                setName(event.target.value);
                if (nameError && event.target.value.trim()) {
                  setNameError("");
                }
              }}
              aria-invalid={nameError ? "true" : "false"}
              aria-describedby={nameError ? nameErrorId : undefined}
            />
            {nameError ? (
              <p id={nameErrorId} role="alert" className="field-error">
                {nameError}
              </p>
            ) : null}
          </div>
        </div>

        <div className="form-row-2">
          <div className="field">
            <label htmlFor={countryId}>{content.fields.countryLabel}</label>
            <input
              id={countryId}
              name="country"
              type="text"
              value={country}
              onChange={(event) => setCountry(event.target.value)}
              aria-describedby={countryHint ? countryHintId : undefined}
            />
            {countryHint ? (
              <span id={countryHintId} className="field-hint">
                {countryHint}
              </span>
            ) : null}
          </div>

          <div className="field">
            <label htmlFor={workId}>{content.fields.workLabel}</label>
            <input
              id={workId}
              name="work"
              type="text"
              value={work}
              onChange={(event) => setWork(event.target.value)}
            />
          </div>
        </div>

        <div className="field">
          <label htmlFor={messageId}>{content.fields.messageLabel}</label>
          <textarea
            id={messageId}
            name="message"
            rows={4}
            value={message}
            onChange={(event) => setMessage(event.target.value)}
          />
        </div>

        <div>
          <button type="submit" className="btn btn-whatsapp">
            <WhatsAppIcon />
            <span>{content.submitLabel}</span>
          </button>
          <p className="form-help">{content.helpText}</p>
          {lastWhatsAppUrl ? (
            <p className="form-help">
              <a
                href={lastWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {content.submitLabel} →
              </a>
            </p>
          ) : null}
        </div>
      </form>
    </div>
  );
}
