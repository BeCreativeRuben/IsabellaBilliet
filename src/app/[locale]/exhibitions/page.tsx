import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ARTWORK_QUALITY, EXHIBITION_SIZES } from "@/lib/image-quality";
import { exhibitionImages } from "@/lib/works";
import { featuredOgAlt, pageMetadata } from "@/lib/seo";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "exhibitions" });
  const worksT = await getTranslations({ locale, namespace: "works" });

  return pageMetadata({
    locale,
    path: "/exhibitions",
    title: t("title"),
    description: t("subtitle"),
    imageAlt: featuredOgAlt(worksT("untitled")),
  });
}

export default async function ExhibitionsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("exhibitions");

  return (
    <div className="mx-auto max-w-7xl px-6 pt-36 pb-24 md:px-10 md:pt-44">
      <div className="max-w-2xl">
        <h1 className="font-display text-5xl text-ink md:text-6xl">{t("title")}</h1>
        <p className="mt-4 text-lg leading-relaxed text-ink-muted">{t("subtitle")}</p>
      </div>

      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {exhibitionImages.map((item, index) => (
          <div
            key={item.slug}
            className="group relative aspect-[3/4] overflow-hidden bg-cream-dark"
            data-cursor="hover"
          >
            <Image
              src={item.image}
              alt={item.caption}
              fill
              quality={ARTWORK_QUALITY}
              sizes={EXHIBITION_SIZES}
              className="image-hover object-cover"
              preload={index === 0}
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/70 to-transparent p-5">
              <p className="font-display text-lg text-cream">{item.caption}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
