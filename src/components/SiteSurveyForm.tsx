"use client";

import { FormEvent, useState } from "react";
import { buildWhatsAppUrl, siteData } from "@/data/site";
import { WhatsAppIcon } from "./Icons";

interface FormErrors {
  name?: string;
  phone?: string;
  service?: string;
  city?: string;
}

interface SubmittedResult {
  whatsappUrl: string;
  hasRealNumber: boolean;
  messagePreview: string;
}

export function SiteSurveyForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("");
  const [city, setCity] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState<SubmittedResult | null>(null);

  function validate(): FormErrors {
    const nextErrors: FormErrors = {};
    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    const phoneDigits = trimmedPhone.replace(/\D/g, "");
    const trimmedService = service.trim();
    const trimmedCity = city.trim();

    if (!trimmedName) {
      nextErrors.name = siteData.form.fields.name.requiredError;
    }

    if (!trimmedPhone) {
      nextErrors.phone = siteData.form.fields.phone.requiredError;
    } else if (phoneDigits.length < 10) {
      nextErrors.phone = siteData.form.fields.phone.invalidError;
    }

    if (!trimmedService) {
      nextErrors.service = siteData.form.fields.service.requiredError;
    }

    if (!trimmedCity) {
      nextErrors.city = siteData.form.fields.city.requiredError;
    }

    return nextErrors;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setSubmitted(null);
      return;
    }

    const message = [
      `Hello ${siteData.business.companyName}, I want to book a fire safety site survey.`,
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      `Service: ${service.trim()}`,
      `City/Area: ${city.trim()}`,
    ].join("\n");

    const { url, hasRealNumber } = buildWhatsAppUrl(
      siteData.business.whatsappNumber,
      message
    );

    setSubmitted({
      whatsappUrl: url,
      hasRealNumber,
      messagePreview: message,
    });

    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-white border border-[#E5E7EB] rounded-2xl p-5 sm:p-8 shadow-sm"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
        <div>
          <label
            htmlFor="survey-name"
            className="block text-sm font-semibold text-[#0F2540] mb-1.5"
          >
            {siteData.form.fields.name.label}{" "}
            <span className="text-[#B91C1C]" aria-hidden="true">
              *
            </span>
          </label>
          <input
            id="survey-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
            }}
            placeholder={siteData.form.fields.name.placeholder}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "survey-name-error" : undefined}
            className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-[#D9E2EF] bg-white text-[#1F2937] text-base placeholder:text-[#6B7280] focus:outline-none focus:ring-2 focus:ring-[#0F2540] focus:border-[#0F2540]"
          />
          {errors.name && (
            <p
              id="survey-name-error"
              role="alert"
              className="mt-1.5 text-sm font-medium text-[#B91C1C]"
            >
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="survey-phone"
            className="block text-sm font-semibold text-[#0F2540] mb-1.5"
          >
            {siteData.form.fields.phone.label}{" "}
            <span className="text-[#B91C1C]" aria-hidden="true">
              *
            </span>
          </label>
          <input
            id="survey-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            required
            autoComplete="tel"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              if (errors.phone)
                setErrors((prev) => ({ ...prev, phone: undefined }));
            }}
            placeholder={siteData.form.fields.phone.placeholder}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "survey-phone-error" : undefined}
            className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-[#D9E2EF] bg-white text-[#1F2937] text-base placeholder:text-[#6B7280] focus:outline-none focus:ring-2 focus:ring-[#0F2540] focus:border-[#0F2540]"
          />
          {errors.phone && (
            <p
              id="survey-phone-error"
              role="alert"
              className="mt-1.5 text-sm font-medium text-[#B91C1C]"
            >
              {errors.phone}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="survey-service"
            className="block text-sm font-semibold text-[#0F2540] mb-1.5"
          >
            {siteData.form.fields.service.label}{" "}
            <span className="text-[#B91C1C]" aria-hidden="true">
              *
            </span>
          </label>
          <select
            id="survey-service"
            name="service"
            required
            value={service}
            onChange={(e) => {
              setService(e.target.value);
              if (errors.service)
                setErrors((prev) => ({ ...prev, service: undefined }));
            }}
            aria-invalid={Boolean(errors.service)}
            aria-describedby={
              errors.service ? "survey-service-error" : undefined
            }
            className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-[#D9E2EF] bg-white text-[#1F2937] text-base focus:outline-none focus:ring-2 focus:ring-[#0F2540] focus:border-[#0F2540]"
          >
            <option value="">{siteData.form.fields.service.placeholder}</option>
            {siteData.form.fields.service.options.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {errors.service && (
            <p
              id="survey-service-error"
              role="alert"
              className="mt-1.5 text-sm font-medium text-[#B91C1C]"
            >
              {errors.service}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="survey-city"
            className="block text-sm font-semibold text-[#0F2540] mb-1.5"
          >
            {siteData.form.fields.city.label}{" "}
            <span className="text-[#B91C1C]" aria-hidden="true">
              *
            </span>
          </label>
          <input
            id="survey-city"
            name="city"
            type="text"
            required
            autoComplete="address-level2"
            value={city}
            onChange={(e) => {
              setCity(e.target.value);
              if (errors.city) setErrors((prev) => ({ ...prev, city: undefined }));
            }}
            placeholder={siteData.form.fields.city.placeholder}
            aria-invalid={Boolean(errors.city)}
            aria-describedby={errors.city ? "survey-city-error" : undefined}
            className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-[#D9E2EF] bg-white text-[#1F2937] text-base placeholder:text-[#6B7280] focus:outline-none focus:ring-2 focus:ring-[#0F2540] focus:border-[#0F2540]"
          />
          {errors.city && (
            <p
              id="survey-city-error"
              role="alert"
              className="mt-1.5 text-sm font-medium text-[#B91C1C]"
            >
              {errors.city}
            </p>
          )}
        </div>
      </div>

      <p className="mt-4 text-xs sm:text-sm text-[#4B5563]">
        {siteData.form.privacyNote}
      </p>

      <div className="mt-3 rounded-lg bg-[#FFFBEB] border border-[#FEF3C7] px-3.5 py-2.5 text-xs sm:text-sm text-[#1F2937]">
        {siteData.form.sendReminder}
      </div>

      <div className="mt-5">
        <button
          type="submit"
          className="w-full sm:w-auto min-h-[44px] px-6 py-3 rounded-lg inline-flex items-center justify-center gap-2 text-base font-semibold text-white bg-[#0F7A3D] hover:bg-[#0B5C2E] transition-colors cursor-pointer"
        >
          <WhatsAppIcon className="w-5 h-5 shrink-0" />
          <span>{siteData.form.submitButton}</span>
        </button>
      </div>

      {submitted && (
        <div
          role="status"
          aria-live="polite"
          className="mt-6 rounded-xl border border-[#D1FADF] bg-[#ECFDF3] p-4 sm:p-5 text-[#1F2937]"
        >
          <h3 className="text-base font-bold text-[#0B5C2E]">
            {siteData.form.successTitle}
          </h3>
          <p className="mt-1.5 text-sm text-[#1F2937]">
            {siteData.form.successBody}
          </p>
          {!submitted.hasRealNumber && (
            <p className="mt-2 text-xs font-medium text-[#991B1B]">
              {siteData.form.placeholderNumberNote}
            </p>
          )}
          <pre className="mt-3 whitespace-pre-wrap break-words rounded-lg bg-white border border-[#D1FADF] p-3 text-xs sm:text-sm text-[#1F2937] font-sans">
            {submitted.messagePreview}
          </pre>
          <div className="mt-3">
            <a
              href={submitted.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg text-sm font-semibold text-white bg-[#0F7A3D] hover:bg-[#0B5C2E] transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4 shrink-0" />
              <span>{siteData.form.openAgainButton}</span>
            </a>
          </div>
        </div>
      )}
    </form>
  );
}
