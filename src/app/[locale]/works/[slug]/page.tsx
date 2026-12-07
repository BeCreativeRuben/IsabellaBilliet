import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { JsonLd } from "@/components/JsonLd";
import { ARTWORK_QUALITY, WORK_DETAIL_SIZES } from "@/lib/image-quality";
import { displayWorkTitle, getWorkBySlug, works, type Work } from "@/lib/works";
import { pageMetadata, visualArtworkJsonLd, workMetaDescription } from "@/lib/seo";

function withDisplayTitle(work: Work, untitledLabel: string): Work {
  return { ...work, title: displayWorkTitle(work.title, untitledLabel) };
}

type Props = {
  params: Promise<{ locale: string; slug: string }>;
};

export function generateStaticParams() {
  return works.map((work) => ({ slug: work.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const work = getWorkBySlug(slug);
  if (!work) return {};

  const t = await getTranslations({ locale, namespace: "works" });
  const localized = withDisplayTitle(work, t("untitled"));

  return pageMetadata({
    locale,
    path: `/works/${localized.slug}`,
    title: localized.title,
    description: workMetaDescription(localized, {
      details: t("details"),
      dimensions: t("dimensions"),
      year: t("year"),
    }),
    image: localized.image,
    imageAlt: localized.title,
  });
}

export default async function WorkDetailPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("works");
  const stored = getWorkBySlug(slug);

  if (!stored) notFound();

  const work = withDisplayTitle(stored, t("untitled"));

  return (
    <div className="mx-auto max-w-6xl px-6 pt-36 pb-24 md:px-10 md:pt-44">
      <JsonLd data={visualArtworkJsonLd(work, locale)} />
      <Link
        href="/works"
        className="text-xs tracking-[0.22em] text-ink-muted uppercase transition-colors hover:text-ink"
        data-cursor="hover"
      >
        ← {t("title")}
      </Link>

      <div className="mt-10 grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <div className="relative aspect-[4/5] overflow-hidden bg-cream-dark">
            <Image
              src={work.image}
              alt={work.title}
              fill
              preload
              quality={ARTWORK_QUALITY}
              sizes={WORK_DETAIL_SIZES}
              className="object-cover"
            />
          </div>
        </div>

        <div className="lg:col-span-4 lg:pt-8">
          <h1 className="font-display text-4xl text-ink md:text-5xl">{work.title}</h1>
          {work.series && (
            <p className="mt-2 text-sm tracking-[0.18em] text-sage-ink uppercase">
              {work.series}
            </p>
          )}
          <dl className="mt-8 space-y-4 text-sm">
            <div>
              <dt className="text-ink-muted">{t("details")}</dt>
              <dd className="mt-1 text-ink">{work.medium}</dd>
            </div>
            <div>
              <dt className="text-ink-muted">{t("dimensions")}</dt>
              <dd className="mt-1 text-ink">{work.dimensions}</dd>
            </div>
            <div>
              <dt className="text-ink-muted">{t("year")}</dt>
              <dd className="mt-1 text-ink">{work.year}</dd>
            </div>
          </dl>

          <a
            href={work.instagramPost}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-flex rounded-full border border-ink px-5 py-3 text-xs tracking-[0.2em] text-ink uppercase transition-colors hover:bg-ink hover:text-cream"
            data-cursor="hover"
          >
            {t("viewOnInstagram")}
          </a>
        </div>
      </div>
    </div>
  );
}
