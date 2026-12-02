import { MapPin } from "lucide-react";
import InquiryForm from "@/components/landing/InquiryForm";

export default function Contact() {
  return (
    <section
      id="contact"
      className="section-padding bg-forest-green text-off-white"
      aria-labelledby="contact-heading"
    >
      <div className="site-container grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-start lg:gap-16">
        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.16em] text-off-white">
            Contact
          </p>
          <h2
            id="contact-heading"
            className="max-w-[18ch] text-heading font-semibold text-white"
          >
            Let&apos;s discuss your solar project.
          </h2>
          <p className="mt-5 max-w-reading text-body text-off-white/85">
            Have a project in mind? Share your requirements and let Bella Energy
            Solar know how they can assist.
          </p>

          <div className="mt-10 flex items-start gap-4 border-t border-off-white/20 pt-6">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-solar-gold/15 text-solar-gold">
              <MapPin
                aria-hidden="true"
                className="size-5"
                focusable="false"
              />
            </span>
            <div>
              <p className="text-sm font-semibold text-white">Location</p>
              <address className="mt-1 not-italic text-body text-off-white/85">
                Santa Maria, Bulacan, Philippines
              </address>
            </div>
          </div>
        </div>

        <InquiryForm />
      </div>
    </section>
  );
}
