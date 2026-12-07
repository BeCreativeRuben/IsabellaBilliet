import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { ARTWORK_QUALITY, WORK_CARD_SIZES } from "@/lib/image-quality";
import { displayWorkTitle, type Work } from "@/lib/works";

type Props = {
  work: Work;
  viewLabel: string;
  untitledLabel: string;
  preload?: boolean;
  headingLevel?: "h2" | "h3";
};

export function WorkCard({
  work,
  viewLabel,
  untitledLabel,
  preload = false,
  headingLevel = "h3",
}: Props) {
  const title = displayWorkTitle(work.title, untitledLabel);
  const Heading = headingLevel;

  return (
    <article className="group" data-cursor="hover">
      <Link href={`/works/${work.slug}`} className="block">
        <div className="relative aspect-[4/5] overflow-hidden bg-cream-dark">
          <Image
            src={work.image}
            alt={title}
            fill
            preload={preload}
            quality={ARTWORK_QUALITY}
            sizes={WORK_CARD_SIZES}
            className="image-hover object-cover"
          />
          <div className="absolute inset-0 bg-ink/0 transition-colors duration-500 group-hover:bg-ink/10" />
        </div>
        <div className="mt-4 flex items-start justify-between gap-4">
          <div>
            <Heading className="font-display text-xl text-ink md:text-2xl">{title}</Heading>
            <p className="mt-1 text-sm text-ink-muted">
              {work.medium} · {work.year}
            </p>
          </div>
          <span className="mt-1 text-xs tracking-[0.2em] text-ink-muted uppercase opacity-0 transition-opacity group-hover:opacity-100">
            {viewLabel}
          </span>
        </div>
      </Link>
    </article>
  );
}
