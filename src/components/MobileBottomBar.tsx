import { buildPhoneHref, buildWhatsAppUrl, siteData } from "@/data/site";
import { PhoneIcon, WhatsAppIcon } from "./Icons";

export function MobileBottomBar() {
  const phoneHref = buildPhoneHref(siteData.business.phone);
  const { url: whatsappHref } = buildWhatsAppUrl(
    siteData.business.whatsappNumber,
    siteData.hero.defaultWhatsAppMessage
  );

  return (
    <div
      aria-label="Quick contact bar"
      className="fixed bottom-0 inset-x-0 z-40 md:hidden bg-white border-t border-[#E5E7EB] shadow-[0_-4px_16px_rgba(15,37,64,0.08)]"
    >
      <div className="grid grid-cols-2 gap-2.5 px-3 py-2.5">
        <a
          href={phoneHref}
          className="min-h-[44px] rounded-lg bg-[#0F2540] hover:bg-[#0A1930] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
        >
          <PhoneIcon className="w-4 h-4 shrink-0" />
          <span>{siteData.mobileBar.callLabel}</span>
        </a>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[44px] rounded-lg bg-[#0F7A3D] hover:bg-[#0B5C2E] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
        >
          <WhatsAppIcon className="w-4 h-4 shrink-0" />
          <span>{siteData.mobileBar.whatsappLabel}</span>
        </a>
      </div>
    </div>
  );
}
