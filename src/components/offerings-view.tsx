import { pick, type SiteContent } from "@/content/types";

function kindLabel(kind: "product" | "service", locale: string) {
  if (kind === "service") return locale === "en" ? "Service" : "خدمت";
  return locale === "en" ? "Product" : "محصول";
}

function orderHref(email: string, name: string) {
  const trimmed = email.trim();
  if (!trimmed) return "#contact";
  return `mailto:${trimmed}?subject=${encodeURIComponent(name)}`;
}

export function OfferingsView({
  locale,
  offerings,
  email,
  cinematic = false,
  signal = false,
}: {
  locale: string;
  offerings: SiteContent["offerings"];
  email: string;
  cinematic?: boolean;
  signal?: boolean;
}) {
  const visible = offerings.items.filter(
    (item) => item.visible && (pick(item.name, locale) || pick(item.description, locale)),
  );
  if (visible.length === 0) return null;

  const orderLabel = locale === "en" ? "Order" : "سفارش";
  const round = signal ? "rounded-none" : "rounded-full";
  const card = cinematic
    ? "liquid-glass flex flex-col p-6 md:p-8"
    : `surface-card flex flex-col border border-line bg-card p-6 md:p-8 ${signal ? "rounded-none" : "rounded-[1.75rem]"}`;

  return (
    <section
      id="order"
      className={
        cinematic
          ? "scroll-mt-[var(--header-h)] border-t border-line"
          : "scroll-mt-24 border-t border-line"
      }
    >
      <div
        className={
          cinematic
            ? "cinematic-pad mx-auto max-w-6xl px-5 md:px-8"
            : "mx-auto w-full max-w-6xl px-5 py-20 md:px-8 md:py-28"
        }
      >
        <p
          className={
            cinematic
              ? "text-sm tracking-[0.22em] text-accent uppercase"
              : "text-sm text-accent"
          }
        >
          {pick(offerings.eyebrow, locale)}
        </p>
        <h2
          className={
            cinematic
              ? "cine-title mt-4 max-w-3xl font-medium"
              : "mt-3 max-w-3xl text-4xl font-medium tracking-tight md:text-5xl"
          }
        >
          {pick(offerings.title, locale)}
        </h2>
        <p
          className={
            cinematic
              ? "mt-4 max-w-2xl text-base leading-7 text-muted-fg md:mt-5 md:text-lg md:leading-8"
              : "mt-4 max-w-2xl text-lg leading-8 text-muted-fg"
          }
        >
          {pick(offerings.intro, locale)}
        </p>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {visible.map((item) => {
            const name = pick(item.name, locale);
            return (
              <article key={item.id} className={card}>
                <p className="text-xs tracking-[0.16em] text-accent uppercase">
                  {kindLabel(item.kind, locale)}
                </p>
                <h3 className="mt-3 text-2xl font-medium md:text-3xl">{name}</h3>
                <p className="mt-4 flex-1 text-base leading-7 text-muted-fg">
                  {pick(item.description, locale)}
                </p>
                <a
                  href={orderHref(email, name)}
                  className={`mt-6 inline-flex h-12 items-center self-start bg-accent px-5 text-sm text-on-accent transition-opacity hover:opacity-90 ${round}`}
                >
                  {orderLabel}
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
