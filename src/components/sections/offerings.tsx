import { getLocale } from "next-intl/server";
import { OfferingsView } from "@/components/offerings-view";
import { getContent } from "@/content/store";

export async function Offerings() {
  const locale = await getLocale();
  const content = await getContent();

  return (
    <OfferingsView
      locale={locale}
      offerings={content.offerings}
      email={content.contact.email}
      signal={content.template === "signal"}
    />
  );
}
