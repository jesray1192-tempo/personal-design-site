import Image from "next/image";
import Link from "next/link";
import type { CaseStudy } from "@/data/cases";

type CaseCardProps = {
  study: CaseStudy;
  featured?: boolean;
};

export function CaseCard({ study, featured = false }: CaseCardProps) {
  return (
    <article className="border-t border-rule py-8 first:border-t-0 first:pt-0">
      <Link
        href={`/work/${study.slug}`}
        className="group grid gap-5 no-underline sm:grid-cols-[5rem_minmax(0,1fr)_auto] sm:items-start"
      >
        <p className="font-serif text-sm tracking-[0.18em] text-muted">
          {study.number}
        </p>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-3">
            {study.year || study.role ? (
              <p className="text-sm text-muted">
                {[study.year, study.role].filter(Boolean).join(" · ")}
              </p>
            ) : null}
            <h3
              lang={study.locale}
              className={`font-serif tracking-tight text-ink group-hover:underline ${
                featured
                  ? "text-3xl leading-tight sm:text-4xl"
                  : "text-2xl leading-tight sm:text-3xl"
              }`}
            >
              {study.title}
            </h3>
            {study.dek ? (
              <p
                lang={study.locale}
                className="max-w-2xl text-base leading-relaxed text-muted"
              >
                {study.dek}
              </p>
            ) : null}
            {study.tags.length > 0 ? (
              <ul className="flex flex-wrap gap-2 pt-1" aria-label="Topics">
                {study.tags.map((tag) => (
                  <li
                    key={tag}
                    className="border border-rule px-2 py-0.5 text-xs tracking-wide text-muted uppercase"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
          {study.cover && study.coverSize ? (
            <Image
              src={study.cover}
              alt=""
              width={study.coverSize.width}
              height={study.coverSize.height}
              className={`h-auto w-[4.5rem] shrink-0 border border-rule ${
                featured ? "sm:w-[5.5rem]" : ""
              }`}
              sizes="88px"
              unoptimized={study.coverAnimated || undefined}
            />
          ) : null}
        </div>
        <p className="text-sm tracking-wide text-ink uppercase">
          Read case
        </p>
      </Link>
    </article>
  );
}
