"use client";

import { useRef, useState, type FormEvent } from "react";

const services = [
  "Solar Engineering and Design",
  "Installation Supervision",
  "Drone Mapping and Site Modeling",
  "Maintenance and Technical Support",
  "Performance Diagnostics",
  "System Integration",
  "Energy Assessment",
];

const controlClasses =
  "mt-2 min-h-12 w-full rounded-xl border border-forest-green/20 bg-white px-4 py-3 text-body text-charcoal";

export default function InquiryForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [formMessage, setFormMessage] = useState("");

  function handleValidateInquiry() {
    if (!formRef.current?.reportValidity()) {
      return;
    }

    setFormMessage(
      "This form is not connected to an inquiry service, so your information has not been sent.",
    );
  }

  return (
    <div className="rounded-3xl border border-forest-green/10 bg-off-white p-5 text-charcoal sm:p-8">
      <div className="mb-6">
        <h3 className="text-title font-semibold">Project inquiry</h3>
        <p className="mt-2 text-sm text-charcoal/70">
          Fields marked <span className="font-semibold">*</span> are required.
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
              className="text-sm font-medium text-charcoal"
              htmlFor="inquiry-full-name"
            >
              Full Name <span aria-hidden="true">*</span>
              <span className="sr-only"> required</span>
            </label>
            <input
              autoComplete="name"
              className={controlClasses}
              id="inquiry-full-name"
              name="fullName"
              required
              type="text"
            />
          </div>

          <div>
            <label
              className="text-sm font-medium text-charcoal"
              htmlFor="inquiry-contact-number"
            >
              Contact Number <span aria-hidden="true">*</span>
              <span className="sr-only"> required</span>
            </label>
            <input
              autoComplete="tel"
              className={controlClasses}
              id="inquiry-contact-number"
              name="contactNumber"
              required
              type="tel"
            />
          </div>

          <div>
            <label
              className="text-sm font-medium text-charcoal"
              htmlFor="inquiry-location"
            >
              Location <span aria-hidden="true">*</span>
              <span className="sr-only"> required</span>
            </label>
            <input
              autoComplete="address-level2"
              className={controlClasses}
              id="inquiry-location"
              name="location"
              required
              type="text"
            />
          </div>

          <div>
            <label
              className="text-sm font-medium text-charcoal"
              htmlFor="inquiry-property-type"
            >
              Property Type <span className="font-normal text-charcoal/60">(optional)</span>
            </label>
            <select
              className={controlClasses}
              defaultValue=""
              id="inquiry-property-type"
              name="propertyType"
            >
              <option value="">Select a property type</option>
              <option value="Residential">Residential</option>
              <option value="Commercial">Commercial</option>
              <option value="Industrial">Industrial</option>
              <option value="Other">Other</option>
            </select>
          </div>
        </div>

        <div>
          <label
            className="text-sm font-medium text-charcoal"
            htmlFor="inquiry-service"
          >
            Service Interested In{" "}
            <span className="font-normal text-charcoal/60">(optional)</span>
          </label>
          <select
            className={controlClasses}
            defaultValue=""
            id="inquiry-service"
            name="service"
          >
            <option value="">Select a service</option>
            {services.map((service) => (
              <option key={service} value={service}>
                {service}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            className="text-sm font-medium text-charcoal"
            htmlFor="inquiry-message"
          >
            Message <span className="font-normal text-charcoal/60">(optional)</span>
          </label>
          <textarea
            className={`${controlClasses} min-h-32 resize-y`}
            id="inquiry-message"
            name="message"
            rows={4}
          />
        </div>

        <p className="text-sm text-charcoal/70">
          This preview form validates required fields in your browser but does
          not send inquiries.
        </p>

        {formMessage && (
          <p className="text-sm font-medium text-charcoal" role="status">
            {formMessage}
          </p>
        )}

        <button
          className="button button-primary w-full sm:w-auto"
          onClick={handleValidateInquiry}
          type="button"
        >
          Send Inquiry
        </button>
      </form>
    </div>
  );
}
