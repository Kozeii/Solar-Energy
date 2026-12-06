"use client";

import { useRef, useState, type FormEvent } from "react";
import type { SiteConfig } from "@/types/site";

const controlClasses =
  "mt-2 min-h-12 w-full rounded-xl border border-primary/20 bg-surface px-4 py-3 text-body text-foreground";

type InquiryFormProps = {
  services: string[];
  config: SiteConfig["inquiryForm"];
};

type MultiStepInquiry = {
  fullName: string;
  contactNumber: string;
  location: string;
  propertyType: string;
  service: string;
  message: string;
  preferredDate: string;
  preferredTime: string;
};

export default function InquiryForm({ services, config }: InquiryFormProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const [formMessage, setFormMessage] = useState("");
  const [currentStep, setCurrentStep] = useState(0);
  const [inquiry, setInquiry] = useState<MultiStepInquiry>({
    fullName: "",
    contactNumber: "",
    location: "",
    propertyType: "",
    service: "",
    message: "",
    preferredDate: "",
    preferredTime: "",
  });

  const isMultiStep = config.layout === "multi-step";
  const steps = [
    "Your Information",
    "Project Details",
    "Consultation Schedule",
    "Review Your Inquiry",
  ];

  function updateInquiry(field: keyof MultiStepInquiry, value: string) {
    setInquiry((current) => ({ ...current, [field]: value }));
  }

  function handleNextStep() {
    if (!formRef.current?.reportValidity()) {
      return;
    }

    setFormMessage("");
    setCurrentStep((step) => Math.min(step + 1, steps.length - 1));
  }

  function handlePreviousStep() {
    setFormMessage("");
    setCurrentStep((step) => Math.max(step - 1, 0));
  }

  function handleValidateInquiry() {
    if (!formRef.current?.reportValidity()) {
      return;
    }

    setFormMessage(config.validationMessage);
  }

  if (isMultiStep) {
    const scheduleFields = config.scheduleFields;
    const summaryItems = [
      { label: config.fields.fullName.label, value: inquiry.fullName, step: 0 },
      {
        label: config.fields.contactNumber.label,
        value: inquiry.contactNumber,
        step: 0,
      },
      { label: config.fields.location.label, value: inquiry.location, step: 1 },
      {
        label: config.fields.service.label,
        value: inquiry.service || "Not selected",
        step: 1,
      },
      ...(config.propertyTypes.options.length > 0
        ? [
            {
              label: config.fields.propertyType.label,
              value: inquiry.propertyType || "Not selected",
              step: 1,
            },
          ]
        : []),
      {
        label: config.fields.message.label,
        value: inquiry.message || "Not provided",
        step: 1,
      },
      {
        label: scheduleFields?.preferredDate.label ?? "Preferred Date",
        value: inquiry.preferredDate || "Not specified",
        step: 2,
      },
      {
        label: scheduleFields?.preferredTime.label ?? "Preferred Time",
        value: inquiry.preferredTime || "Not specified",
        step: 2,
      },
    ];

    return (
      <div className="rounded-3xl border border-primary/10 bg-surface p-5 text-foreground shadow-sm sm:p-8">
        <div className="mb-6">
          <h3 className="text-title font-semibold">{config.heading}</h3>
          <p className="mt-2 text-sm text-foreground/70">
            {config.requiredFieldsIntroduction}
          </p>
        </div>

        <nav aria-label="Inquiry progress" className="mb-8">
          <ol className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {steps.map((step, index) => {
              const isActive = index === currentStep;
              const isComplete = index < currentStep;

              return (
                <li
                  className={`rounded-lg border px-3 py-3 ${
                    isActive
                      ? "border-accent bg-accent/10"
                      : isComplete
                        ? "border-secondary/40 bg-secondary/5"
                        : "border-primary/10 bg-background"
                  }`}
                  key={step}
                >
                  <span
                    aria-current={isActive ? "step" : undefined}
                    className="flex items-start gap-2"
                  >
                    <span
                      className={`flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${
                        isActive
                          ? "bg-accent text-primary"
                          : isComplete
                            ? "bg-secondary text-white"
                            : "bg-primary/10 text-foreground/60"
                      }`}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={`text-xs font-medium leading-5 sm:text-sm ${
                        isActive ? "text-primary" : "text-foreground/70"
                      }`}
                    >
                      {step}
                    </span>
                  </span>
                </li>
              );
            })}
          </ol>
        </nav>

        <form
          className="space-y-5"
          onChange={() => setFormMessage("")}
          onSubmit={(event: FormEvent<HTMLFormElement>) =>
            event.preventDefault()
          }
          ref={formRef}
        >
          {currentStep === 0 && (
            <div aria-labelledby="step-your-information">
              <h4
                className="mb-5 text-lg font-semibold text-primary"
                id="step-your-information"
              >
                Your Information
              </h4>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    className="text-sm font-medium text-foreground"
                    htmlFor="inquiry-full-name"
                  >
                    {config.fields.fullName.label}{" "}
                    {config.fields.fullName.required && (
                      <>
                        <span aria-hidden="true">*</span>
                        <span className="sr-only"> required</span>
                      </>
                    )}
                  </label>
                  <input
                    autoComplete="name"
                    className={controlClasses}
                    id="inquiry-full-name"
                    name="fullName"
                    onChange={(event) =>
                      updateInquiry("fullName", event.target.value)
                    }
                    required={config.fields.fullName.required}
                    type="text"
                    value={inquiry.fullName}
                  />
                </div>

                <div>
                  <label
                    className="text-sm font-medium text-foreground"
                    htmlFor="inquiry-contact-number"
                  >
                    {config.fields.contactNumber.label}{" "}
                    {config.fields.contactNumber.required && (
                      <>
                        <span aria-hidden="true">*</span>
                        <span className="sr-only"> required</span>
                      </>
                    )}
                  </label>
                  <input
                    autoComplete="tel"
                    className={controlClasses}
                    id="inquiry-contact-number"
                    name="contactNumber"
                    onChange={(event) =>
                      updateInquiry("contactNumber", event.target.value)
                    }
                    required={config.fields.contactNumber.required}
                    type="tel"
                    value={inquiry.contactNumber}
                  />
                </div>
              </div>
            </div>
          )}

          {currentStep === 1 && (
            <div aria-labelledby="step-project-details">
              <h4
                className="mb-5 text-lg font-semibold text-primary"
                id="step-project-details"
              >
                Project Details
              </h4>
              <div className="grid gap-5 sm:grid-cols-2">
                <div
                  className={
                    config.propertyTypes.options.length === 0
                      ? "sm:col-span-2"
                      : undefined
                  }
                >
                  <label
                    className="text-sm font-medium text-foreground"
                    htmlFor="inquiry-location"
                  >
                    {config.fields.location.label}{" "}
                    {config.fields.location.required && (
                      <>
                        <span aria-hidden="true">*</span>
                        <span className="sr-only"> required</span>
                      </>
                    )}
                  </label>
                  <input
                    autoComplete="address-level2"
                    className={controlClasses}
                    id="inquiry-location"
                    name="location"
                    onChange={(event) =>
                      updateInquiry("location", event.target.value)
                    }
                    required={config.fields.location.required}
                    type="text"
                    value={inquiry.location}
                  />
                </div>

                {config.propertyTypes.options.length > 0 && (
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
                      id="inquiry-property-type"
                      name="propertyType"
                      onChange={(event) =>
                        updateInquiry("propertyType", event.target.value)
                      }
                      value={inquiry.propertyType}
                    >
                      <option value="">
                        {config.propertyTypes.placeholder}
                      </option>
                      {config.propertyTypes.options.map((propertyType) => (
                        <option key={propertyType} value={propertyType}>
                          {propertyType}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>

              <div className="mt-5">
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
                  id="inquiry-service"
                  name="service"
                  onChange={(event) =>
                    updateInquiry("service", event.target.value)
                  }
                  value={inquiry.service}
                >
                  <option value="">{config.servicePlaceholder}</option>
                  {services.map((service) => (
                    <option key={service} value={service}>
                      {service}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mt-5">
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
                  onChange={(event) =>
                    updateInquiry("message", event.target.value)
                  }
                  rows={4}
                  value={inquiry.message}
                />
              </div>
            </div>
          )}

          {currentStep === 2 && (
            <div aria-labelledby="step-consultation-schedule">
              <h4
                className="mb-2 text-lg font-semibold text-primary"
                id="step-consultation-schedule"
              >
                Consultation Schedule
              </h4>
              {scheduleFields?.disclosure && (
                <p className="mb-5 text-sm text-foreground/70">
                  {scheduleFields.disclosure}
                </p>
              )}
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    className="text-sm font-medium text-foreground"
                    htmlFor="inquiry-preferred-date"
                  >
                    {scheduleFields?.preferredDate.label ?? "Preferred Date"}{" "}
                    <span className="font-normal text-foreground/60">
                      {scheduleFields?.preferredDate.optionalLabel ??
                        "(optional)"}
                    </span>
                  </label>
                  <input
                    className={controlClasses}
                    id="inquiry-preferred-date"
                    name="preferredDate"
                    onChange={(event) =>
                      updateInquiry("preferredDate", event.target.value)
                    }
                    type="date"
                    value={inquiry.preferredDate}
                  />
                </div>

                <div>
                  <label
                    className="text-sm font-medium text-foreground"
                    htmlFor="inquiry-preferred-time"
                  >
                    {scheduleFields?.preferredTime.label ?? "Preferred Time"}{" "}
                    <span className="font-normal text-foreground/60">
                      {scheduleFields?.preferredTime.optionalLabel ??
                        "(optional)"}
                    </span>
                  </label>
                  <input
                    className={controlClasses}
                    id="inquiry-preferred-time"
                    name="preferredTime"
                    onChange={(event) =>
                      updateInquiry("preferredTime", event.target.value)
                    }
                    type="time"
                    value={inquiry.preferredTime}
                  />
                </div>
              </div>
            </div>
          )}

          {currentStep === 3 && (
            <div aria-labelledby="step-review-inquiry">
              <h4
                className="mb-5 text-lg font-semibold text-primary"
                id="step-review-inquiry"
              >
                Review Your Inquiry
              </h4>
              <dl className="grid gap-3 sm:grid-cols-2">
                {summaryItems.map((item) => (
                  <div
                    className="rounded-lg border border-primary/10 bg-background px-4 py-3"
                    key={item.label}
                  >
                    <dt className="text-xs font-semibold uppercase tracking-wide text-secondary">
                      {item.label}
                    </dt>
                    <dd className="mt-1 break-words text-sm text-foreground">
                      {item.value}
                    </dd>
                    <button
                      className="mt-2 text-xs font-semibold text-primary underline underline-offset-4"
                      onClick={() => {
                        setFormMessage("");
                        setCurrentStep(item.step);
                      }}
                      type="button"
                    >
                      Edit
                    </button>
                  </div>
                ))}
              </dl>
            </div>
          )}

          <p className="text-sm text-foreground/70">{config.previewDisclosure}</p>

          {formMessage && (
            <p className="text-sm font-medium text-foreground" role="status">
              {formMessage}
            </p>
          )}

          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
            {currentStep > 0 ? (
              <button
                className="button w-full border border-primary/20 bg-surface text-primary sm:w-auto"
                onClick={handlePreviousStep}
                type="button"
              >
                Back
              </button>
            ) : (
              <span />
            )}

            {currentStep < steps.length - 1 ? (
              <button
                className="button button-primary w-full sm:w-auto"
                onClick={handleNextStep}
                type="button"
              >
                Next
              </button>
            ) : (
              <button
                className="button button-primary w-full sm:w-auto"
                onClick={handleValidateInquiry}
                type="button"
              >
                {config.submitLabel}
              </button>
            )}
          </div>
        </form>
      </div>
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

          <div
            className={
              config.propertyTypes.options.length === 0
                ? "sm:col-span-2"
                : undefined
            }
          >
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

          {config.propertyTypes.options.length > 0 && (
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
          )}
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
