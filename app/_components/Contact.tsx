import { links } from "@/content/links";
import { site } from "@/content/site";

function embedUrl(calendly: string) {
  const url = new URL(calendly);
  url.searchParams.set("hide_gdpr_banner", "1");
  return url.toString();
}

export default function Contact() {
  const { title, subtitle, embedLabel } = site.contact;
  return (
    <section id="contact" className="flex scroll-mt-28 flex-col gap-5">
      <div className="flex flex-col gap-1.5">
        <h2 className="text-[26px] leading-[31px] font-bold tracking-[-0.02em] text-ink">{title}</h2>
        <p className="text-[15px] leading-[18px] text-muted">{subtitle}</p>
      </div>
      <p className="flex items-center gap-2 text-[13px] leading-4 font-medium text-muted">
        <span aria-hidden className="size-[7px] rounded-full bg-[#006bff]" />
        {embedLabel}
      </p>
      {links.calendly ? (
        <iframe
          src={embedUrl(links.calendly)}
          title="Book a 30 minute call"
          loading="lazy"
          className="h-[700px] w-full rounded-2xl border border-line"
        />
      ) : (
        <div className="flex h-[312px] items-center justify-center rounded-2xl border border-line bg-surface text-sm text-muted">
          Booking calendar coming soon
        </div>
      )}
      {links.email && (
        <p className="text-sm leading-[17px] text-muted">
          Prefer email?{" "}
          <a href={`mailto:${links.email}`} className="font-semibold text-ink">
            {links.email}
          </a>
        </p>
      )}
    </section>
  );
}
