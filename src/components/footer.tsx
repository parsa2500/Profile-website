import { getLocale } from "next-intl/server";
import { BrandMark } from "@/components/brand-mark";
import { SocialLinks } from "@/components/social-links";
import { getContent } from "@/content/store";
import { pick } from "@/content/types";

export async function Footer() {
  const locale = await getLocale();
  const content = await getContent();

  return (
    <footer className="relative z-10 border-t border-line">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-5 pt-8 pb-[max(2rem,env(safe-area-inset-bottom))] text-sm text-muted-fg md:flex-row md:items-center md:justify-between md:px-8">
        <div className="flex items-center gap-3">
          <BrandMark className="size-7" />
          <p>{pick(content.footer.note, locale)}</p>
        </div>
        <SocialLinks
          links={content.socials}
          locale={locale}
          githubUrl={content.githubUrl}
          githubHandle={content.githubHandle}
        />
      </div>
    </footer>
  );
}
