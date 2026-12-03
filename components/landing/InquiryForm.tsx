"use client";

import { useRef, useState, type FormEvent } from "react";
import type { SiteConfig } from "@/types/site";

const controlClasses =
  "mt-2 min-h-12 w-full rounded-xl border border-primary/20 bg-surface px-4 py-3 text-body text-foreground";

type InquiryFormProps = {
  services: string[];
  config: SiteConfig["inquiryForm"];
};

export default function InquiryForm({ services, config }: InquiryFormProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const [formMessage, setFormMessage] = useState("");

  function handleValidateInquiry() {
    if (!formRef.current?.reportValidity()) {
      return;
    }

    setFormMessage(
      config.validationMessage,
    );
  }

  return (
    <div className="rounded-3xl border border-primary/10 bg-background p-5 text-foreground sm:p-8">
      <div className="mb-6">
        <h3 className="text-title font-semibold">{config.heading}</h3>
        <p className="mt-2 text-sm text-foreground/70">
          {config.requiredFieldsIntroduction}
        </p>
      </div>

      <form
        className="space-y-5"
        onChange={() => setFormMessage("")}
        onSubmit={(event: FormEvent<HTMLFormElement>) => event.preventDefault()}
        ref={formRef}
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              className="text-sm font-medium text-foreground"
              htmlFor="inquiry-full-name"
            >
              {config.fields.fullName.label}
              {config.fields.fullName.required && (
                <>
                  {" "}<span aria-hidden="true">*</span>
                  <span className="sr-only"> required</span>
                </>
              )}
            </label>
            <input
              autoComplete="name"
              className={controlClasses}
              id="inquiry-full-name"
              name="fullName"
              required={config.fields.fullName.required}
              type="text"
            />
          </div>

          <div>
            <label
              className="text-sm font-medium text-foreground"
              htmlFor="inquiry-contact-number"
            >
              {config.fields.contactNumber.label}
              {config.fields.contactNumber.required && (
                <>
                  {" "}<span aria-hidden="true">*</span>
                  <span className="sr-only"> required</span>
                </>
              )}
            </label>
            <input
              autoComplete="tel"
              className={controlClasses}
              id="inquiry-contact-number"
              name="contactNumber"
              required={config.fields.contactNumber.required}
              type="tel"
            />
          </div>

          <div>
            <label
              className="text-sm font-medium text-foreground"
              htmlFor="inquiry-location"
            >
              {config.fields.location.label}
              {config.fields.location.required && (
                <>
                  {" "}<span aria-hidden="true">*</span>
                  <span className="sr-only"> required</span>
                </>
              )}
            </label>
            <input
              autoComplete="address-level2"
              className={controlClasses}
              id="inquiry-location"
              name="location"
              required={config.fields.location.required}
              type="text"
            />
          </div>

          <div>
            <label
              className="text-sm font-medium text-foreground"
              htmlFor="inquiry-property-type"
            >
              {config.fields.propertyType.label}{" "}
              <span className="font-normal text-foreground/60">
                {config.fields.propertyType.optionalLabel}
              </span>
            </label>
            <select
              className={controlClasses}
              defaultValue=""
              id="inquiry-property-type"
              name="propertyType"
            >
              <option value="">{config.propertyTypes.placeholder}</option>
              {config.propertyTypes.options.map((propertyType) => (
                <option key={propertyType} value={propertyType}>
                  {propertyType}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label
            className="text-sm font-medium text-foreground"
            htmlFor="inquiry-service"
          >
            {config.fields.service.label}{" "}
            <span className="font-normal text-foreground/60">
              {config.fields.service.optionalLabel}
            </span>
          </label>
          <select
            className={controlClasses}
            defaultValue=""
            id="inquiry-service"
            name="service"
          >
            <option value="">{config.servicePlaceholder}</option>
            {services.map((service) => (
              <option key={service} value={service}>
                {service}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            className="text-sm font-medium text-foreground"
            htmlFor="inquiry-message"
          >
            {config.fields.message.label}{" "}
            <span className="font-normal text-foreground/60">
              {config.fields.message.optionalLabel}
            </span>
          </label>
          <textarea
            className={`${controlClasses} min-h-32 resize-y`}
            id="inquiry-message"
            name="message"
            rows={4}
          />
        </div>

        <p className="text-sm text-foreground/70">{config.previewDisclosure}</p>

        {formMessage && (
          <p className="text-sm font-medium text-foreground" role="status">
            {formMessage}
          </p>
        )}

        <button
          className="button button-primary w-full sm:w-auto"
          onClick={handleValidateInquiry}
          type="button"
        >
          {config.submitLabel}
        </button>
      </form>
    </div>
  );
}
