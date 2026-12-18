import type { Metadata } from "next";
import { Mail, MessageCircle, MapPin, Clock, Settings } from "lucide-react";
import { ContactForm } from "@/components/forms/ContactForm";
import { getPublicContactSettings } from "@/lib/services/settings";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact MISTI AGENCY for business inquiries, partnerships, and technical support.",
};

export default async function ContactPage() {
  const settings = await getPublicContactSettings();
  const cleanWhatsApp = settings.whatsapp_number?.replace(/[^\d]/g, "");
  const hasDirectChannels = Boolean(
    settings.business_email || cleanWhatsApp || settings.business_address
  );

  return (
    <>
      <section className="border-b border-[#D9D9D9] bg-[#F5F7FA]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#0C85D0]">
            Get In Touch
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-bold text-[#111111] sm:text-5xl">
            Contact MISTI AGENCY
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-[#4B5563]">
            Have a question about our services, pricing, or an ongoing project?
            Send us a message or connect via our official business channels.
          </p>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

          <aside className="space-y-6 lg:col-span-5">
            <div className="rounded-[14px] border border-[#D9D9D9] bg-[#F5F7FA] p-6 sm:p-8">
              <h2 className="text-lg font-bold text-[#111111]">
                Official Communication Channels
              </h2>

              {hasDirectChannels ? (
                <div className="mt-6 space-y-5 text-sm text-[#4B5563]">
                  {settings.business_email && (
                    <div className="flex items-start gap-3">
                      <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#009DFF]" />
                      <div>
                        <p className="font-semibold text-[#111111]">
                          Business Email
                        </p>
                        <a
                          href={`mailto:${settings.business_email}`}
                          className="hover:text-[#009DFF]"
                        >
                          {settings.business_email}
                        </a>
                      </div>
                    </div>
                  )}

                  {cleanWhatsApp && (
                    <div className="flex items-start gap-3">
                      <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#009DFF]" />
                      <div>
                        <p className="font-semibold text-[#111111]">WhatsApp</p>
                        <a
                          href={`https://wa.me/${cleanWhatsApp}?text=${encodeURIComponent(
                            settings.whatsapp_message ||
                              "Hello MISTI AGENCY, I would like to discuss a project."
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-medium text-[#0C85D0] hover:underline"
                        >
                          Chat on WhatsApp
                        </a>
                      </div>
                    </div>
                  )}

                  {settings.business_address && (
                    <div className="flex items-start gap-3">
                      <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#009DFF]" />
                      <div>
                        <p className="font-semibold text-[#111111]">Office</p>
                        <p>{settings.business_address}</p>
                      </div>
                    </div>
                  )}

                  {settings.business_hours && (
                    <div className="flex items-start gap-3">
                      <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#009DFF]" />
                      <div>
                        <p className="font-semibold text-[#111111]">
                          Working Hours
                        </p>
                        <p>{settings.business_hours}</p>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="mt-5 flex items-start gap-3 rounded-[10px] border border-[#D9D9D9] bg-white p-4 text-sm text-[#4B5563]">
                  <Settings className="mt-0.5 h-5 w-5 shrink-0 text-[#009DFF]" />
                  <p>
                    Business email, WhatsApp contact, and office details are
                    configured dynamically in the Admin Dashboard under Website
                    Settings. Use the contact form on the left to reach our
                    team directly.
                  </p>
                </div>
              )}

              <div className="mt-8 border-t border-[#D9D9D9] pt-6">
                <p className="text-sm font-semibold text-[#111111]">
                  Looking for a detailed project estimate?
                </p>
                <p className="mt-1 text-xs text-[#4B5563]">
                  Submit your requirements, budget range, and timeline using our
                  structured quotation form.
                </p>
                <div className="mt-4">
                  <ButtonLink href="/quote" variant="secondary" size="sm">
                    Go to Request a Quote
                  </ButtonLink>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
