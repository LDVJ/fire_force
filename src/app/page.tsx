import { buildPhoneHref, siteData } from "@/data/site";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AchievementCards } from "@/components/AchievementCards";
import { ProductsSection } from "@/components/ProductsSection";
import { ReviewsSection } from "@/components/ReviewsSection";
import { SiteSurveyForm } from "@/components/SiteSurveyForm";
import { MobileBottomBar } from "@/components/MobileBottomBar";
import { SafeImage } from "@/components/SafeImage";

export default function HomePage() {
  const phoneHref = buildPhoneHref(siteData.business.phone);

  return (
    <>
      <Navbar />

      <main>
        {/* 1. Hero (dark navy gradient with soft red glow + 3D extinguisher) */}
        <HeroSection />

        {/* 2. Achievement cards (4 flip cards just below hero) */}
        <AchievementCards />

        {/* 3. Products and prices */}
        <ProductsSection />

        {/* 4. Services (image cards with title over dark overlay, short text below) */}
        <section
          id="services"
          className="bg-[#F4F6F8] py-12 sm:py-16 border-y border-[#E5E7EB]"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <h2 className="font-heading text-3xl sm:text-4xl font-bold uppercase text-[#0F2540]">
                {siteData.services.heading}
              </h2>
              <p className="mt-2 text-base text-[#4B5563]">
                {siteData.services.subheading}
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {siteData.services.items.map((service) => (
                <article
                  key={service.id}
                  className="card-lift rounded-2xl border border-[#E5E7EB] bg-white overflow-hidden"
                >
                  <div className="relative aspect-[16/10] w-full bg-[#0F2540] overflow-hidden">
                    <SafeImage
                      src={service.image}
                      alt={service.title}
                      expectedSize={service.expectedSize}
                      className="w-full h-full object-cover"
                      containerClassName="w-full h-full"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#0A1930]/90 via-[#0A1930]/35 to-transparent"
                    />
                    <h3 className="font-heading absolute bottom-3 left-4 right-4 text-xl sm:text-2xl font-bold uppercase tracking-wide text-white drop-shadow-sm">
                      {service.title}
                    </h3>
                  </div>
                  <div className="p-4 sm:p-5">
                    <p className="text-sm text-[#4B5563] leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Clients ("Organisations we have served") */}
        <section id="clients" className="bg-white py-12 sm:py-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <h2 className="font-heading text-3xl sm:text-4xl font-bold uppercase text-[#0F2540]">
                {siteData.clients.heading}
              </h2>
              <p className="mt-2 text-base text-[#4B5563]">
                {siteData.clients.subheading}
              </p>
            </div>

            <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {siteData.clients.items.map((client) => (
                <div
                  key={client.id}
                  className="group card-lift relative overflow-hidden rounded-xl border border-[#E5E7EB] bg-[#F4F6F8] p-4 min-h-[104px] flex flex-col items-center justify-center text-center"
                >
                  <span
                    aria-hidden="true"
                    className="absolute top-0 inset-x-0 h-1 bg-[#B91C1C] scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left"
                  />
                  <span className="font-heading text-base font-bold uppercase tracking-wide text-[#0F2540]">
                    {client.label}
                  </span>
                  <span className="mt-1 text-xs text-[#4B5563]">
                    {client.slotNote}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Team (small cards in a row, max 260px wide, photo 4:5, name and role) */}
        <section
          id="team"
          className="bg-[#F4F6F8] py-12 sm:py-16 border-t border-[#E5E7EB]"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <h2 className="font-heading text-3xl sm:text-4xl font-bold uppercase text-[#0F2540]">
                {siteData.team.heading}
              </h2>
              <p className="mt-2 text-base text-[#4B5563]">
                {siteData.team.subheading}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap justify-center gap-5">
              {siteData.team.items.map((member) => (
                <article
                  key={member.id}
                  className="card-lift w-full sm:w-[calc(50%-10px)] lg:w-[calc(25%-15px)] max-w-[260px] rounded-2xl border border-[#E5E7EB] bg-white overflow-hidden"
                >
                  <div className="aspect-[4/5] w-full bg-white border-b border-[#E5E7EB] overflow-hidden">
                    <SafeImage
                      src={member.image}
                      alt={member.name}
                      expectedSize={member.expectedSize}
                      className="w-full h-full object-cover object-top"
                      containerClassName="w-full h-full"
                    />
                  </div>
                  <div className="p-4 text-center">
                    <h3 className="font-heading text-lg font-bold uppercase text-[#0F2540] break-words">
                      {member.name}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-[#4B5563] break-words">
                      {member.role}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Reviews (slow sliding row, pauses on hover, flip cards, marked SAMPLE, no stars) */}
        <ReviewsSection />

        {/* 8. Site survey form */}
        <section
          id="site-survey"
          className="bg-[#F4F6F8] py-12 sm:py-16 border-t border-[#E5E7EB]"
        >
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-6 sm:mb-8">
              <h2 className="font-heading text-3xl sm:text-4xl font-bold uppercase text-[#0F2540]">
                {siteData.form.heading}
              </h2>
              <p className="mt-2 text-base text-[#4B5563]">
                {siteData.form.subheading}
              </p>
            </div>
            <SiteSurveyForm />
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer-gradient text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-24 sm:pt-12 md:pb-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="min-w-0">
              <h2 className="font-heading text-xl sm:text-2xl font-bold uppercase text-white break-words">
                {siteData.business.companyName}
              </h2>
              <p className="mt-2 text-sm text-[#D9E2EF] leading-relaxed max-w-md">
                {siteData.footer.aboutText}
              </p>
              <p className="mt-4 inline-block rounded-md bg-white/10 border border-white/15 px-3 py-1.5 text-xs text-[#D9E2EF]">
                {siteData.meta.previewBanner}
              </p>
            </div>

            <div className="min-w-0">
              <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-[#D9E2EF]">
                {siteData.footer.detailsHeading}
              </h3>
              <dl className="mt-3 space-y-2.5 text-sm">
                <div className="flex flex-col sm:flex-row sm:gap-2">
                  <dt className="font-semibold text-white shrink-0">
                    {siteData.footer.labels.phone}:
                  </dt>
                  <dd className="text-[#D9E2EF] break-words">
                    <a
                      href={phoneHref}
                      className="underline decoration-white/40 hover:decoration-white inline-flex items-center min-h-[28px]"
                    >
                      {siteData.business.phone}
                    </a>
                  </dd>
                </div>
                <div className="flex flex-col sm:flex-row sm:gap-2">
                  <dt className="font-semibold text-white shrink-0">
                    {siteData.footer.labels.address}:
                  </dt>
                  <dd className="text-[#D9E2EF] break-words">
                    {siteData.business.address}
                  </dd>
                </div>
                <div className="flex flex-col sm:flex-row sm:gap-2">
                  <dt className="font-semibold text-white shrink-0">
                    {siteData.footer.labels.hours}:
                  </dt>
                  <dd className="text-[#D9E2EF] break-words">
                    {siteData.business.hours}
                  </dd>
                </div>
                <div className="flex flex-col sm:flex-row sm:gap-2">
                  <dt className="font-semibold text-white shrink-0">
                    {siteData.footer.labels.gstin}:
                  </dt>
                  <dd className="text-[#D9E2EF] break-words">
                    {siteData.business.gstin}
                  </dd>
                </div>
                <div className="flex flex-col sm:flex-row sm:gap-2">
                  <dt className="font-semibold text-white shrink-0">
                    {siteData.footer.labels.msme}:
                  </dt>
                  <dd className="text-[#D9E2EF] break-words">
                    {siteData.business.msmeNumber}
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-white/15 text-xs text-[#D9E2EF]">
            {siteData.footer.legalNote}
          </div>
        </div>
      </footer>

      {/* Fixed Call and WhatsApp bar on phones */}
      <MobileBottomBar />
    </>
  );
}
