import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CaseCover } from "@/components/CaseCover";
import { CaseJourneyGallery } from "@/components/CaseJourneyGallery";
import { CaseLinks } from "@/components/CaseLinks";
import { CaseNarrative } from "@/components/CaseNarrative";
import { OrangePlanetShowreel } from "@/components/OrangePlanetShowreel";
import { PlaceholderBanner } from "@/components/PlaceholderBanner";
import { PlaceholderFigure } from "@/components/PlaceholderFigure";
import { SmartBotStories, SmartBotPrototypes } from "@/components/SmartBotPrototypes";
import { SmartWorkDesignDemo } from "@/components/SmartWorkDesignDemo";
import {
  caseStudies,
  getAdjacentCases,
  getCaseBySlug,
} from "@/data/cases";
import { pageMetadata } from "@/lib/metadata";

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseBySlug(slug);

  if (!study) {
    return pageMetadata({
      title: "Case study",
      description: "Case study not found.",
      path: `/work/${slug}`,
    });
  }

  return pageMetadata({
    title: study.title,
    description: study.dek || study.title,
    path: `/work/${study.slug}`,
  });
}

export default async function CaseStudyPage({
  params,
}: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const study = getCaseBySlug(slug);

  if (!study) {
    notFound();
  }

  const { previous, next } = getAdjacentCases(study.slug);

  if (study.slug === "orange-planet-diary") {
    return (
      <OrangePlanetShowreel
        study={study}
        previous={previous}
        next={next}
      />
    );
  }

  return (
    <main id="main-content" className="site-shell py-14 sm:py-20">
      <p className="text-sm">
        <Link href="/work">← All work</Link>
      </p>

      <header className="mt-8 max-w-4xl space-y-6">
        <p className="font-serif text-sm tracking-[0.2em] text-muted">
          {study.year ? `${study.number} / ${study.year}` : study.number}
        </p>
        <h1 lang={study.locale} className="text-4xl leading-[1.08] sm:text-6xl">
          {study.title}
        </h1>
        {study.dek ? (
          <p
            lang={study.locale}
            className="max-w-3xl text-lg leading-relaxed text-muted sm:text-xl"
          >
            {study.dek}
          </p>
        ) : null}
        {study.slug === "smartwork-design-skill" && (
          <Link href="/smartwork-design" className="inline-flex border border-ink bg-ink px-4 py-2 text-sm text-paper no-underline hover:text-paper">
            打开交互展示页 ↗
          </Link>
        )}
        {study.slug !== "smartwork-design-skill" &&
          study.slug !== "smartbot" && (
          <PlaceholderBanner>
            {study.narrative.problem ||
            study.narrative.process ||
            study.narrative.result
              ? "Case template is fixed to 问题 / 过程 / 结果. Copy is live."
              : "Case template is fixed to 问题 / 过程 / 结果. Copy is not written yet."}
            {study.journey && study.journey.length > 0
              ? " Journey stills are live."
              : study.cover
                ? " Cover is live. Other figures stay placeholders until stills land."
                : " Figures stay placeholders until stills land."}{" "}
            Do not use this page for investment-product work.
          </PlaceholderBanner>
        )}
      </header>

      <div className="mt-10">
        {study.slug === "smartwork-design-skill" ? (
          <SmartWorkDesignDemo />
        ) : study.cover && study.coverSize ? (
          <>
            <div className={study.slug === "smartbot" ? "grid items-center gap-8 lg:grid-cols-[1fr_1.5fr] lg:gap-16" : undefined}>
              <CaseCover
                src={study.cover}
                alt={`${study.title}封面`}
                width={study.coverSize.width}
                height={study.coverSize.height}
                preload
                unoptimized={study.coverAnimated}
              />
              {study.slug === "smartbot" ? <SmartBotStories /> : null}
            </div>
            {study.slug === "smartbot" ? <SmartBotPrototypes /> : null}
          </>
        ) : (
          <PlaceholderFigure
            caption={
              study.figureCaptions?.hero ??
              "Hero image, product still, or research artifact for this case."
            }
          />
        )}
      </div>

      {study.overview ||
      study.role ||
      study.client ||
      study.duration ||
      study.tags.length > 0 ||
      (study.slug !== "smartwork-design-skill" &&
        study.slug !== "smartbot") ? (
      <section className="mt-14 grid gap-10 border-t border-rule pt-10 lg:grid-cols-[minmax(0,1.5fr)_minmax(16rem,0.7fr)]">
        {study.overview ? (
          <div className="space-y-4">
            <h2 className="text-2xl sm:text-3xl">Overview</h2>
            <p lang={study.locale} className="text-lg leading-relaxed text-muted">
              {study.overview}
            </p>
          </div>
        ) : (
          <div />
        )}
        <div className="space-y-8 border-t border-rule pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
          {study.role ||
          study.client ||
          study.duration ||
          study.tags.length > 0 ? (
            <dl className="space-y-5">
              {study.role ? (
                <div>
                  <dt className="text-sm tracking-[0.14em] text-muted uppercase">
                    Role
                  </dt>
                  <dd className="mt-1 font-serif text-xl">{study.role}</dd>
                </div>
              ) : null}
              {study.client ? (
                <div>
                  <dt className="text-sm tracking-[0.14em] text-muted uppercase">
                    Client
                  </dt>
                  <dd className="mt-1 font-serif text-xl">{study.client}</dd>
                </div>
              ) : null}
              {study.duration ? (
                <div>
                  <dt className="text-sm tracking-[0.14em] text-muted uppercase">
                    Duration
                  </dt>
                  <dd className="mt-1 font-serif text-xl">{study.duration}</dd>
                </div>
              ) : null}
              {study.tags.length > 0 ? (
                <div>
                  <dt className="text-sm tracking-[0.14em] text-muted uppercase">
                    Focus
                  </dt>
                  <dd className="mt-2 flex flex-wrap gap-2">
                    {study.tags.map((tag) => (
                      <span
                        key={tag}
                        className="border border-rule px-2 py-0.5 text-xs tracking-wide uppercase"
                      >
                        {tag}
                      </span>
                    ))}
                  </dd>
                </div>
              ) : null}
            </dl>
          ) : null}
          {study.slug !== "smartwork-design-skill" &&
            study.slug !== "smartbot" && (
            <CaseLinks figma={study.links?.figma} live={study.links?.live} />
          )}
        </div>
      </section>
      ) : null}

      <div className="mt-16">
        <CaseNarrative study={study} />
      </div>

      {study.slug === "smartbot" ? null : (
      <div className="mt-16">
        {study.slug === "smartwork-design-skill" ? null : study.journey && study.journey.length > 0 ? (
          <CaseJourneyGallery frames={study.journey} locale={study.locale} />
        ) : (
          <PlaceholderFigure
            caption={
              study.figureCaptions?.secondary ??
              "Secondary artifact — journey, UI frame, or quote from research."
            }
            ratio="wide"
          />
        )}
      </div>
      )}

      <nav
        aria-label="More case studies"
        className="mt-20 grid gap-8 border-t border-rule pt-10 sm:grid-cols-2"
      >
        {previous ? (
          <Link href={`/work/${previous.slug}`} className="group no-underline">
            <p className="text-sm tracking-wide text-muted uppercase">
              Previous
            </p>
            <p
              lang={previous.locale}
              className="mt-2 font-serif text-2xl group-hover:text-ink"
            >
              {previous.title}
            </p>
          </Link>
        ) : (
          <div />
        )}
        {next ? (
          <Link
            href={`/work/${next.slug}`}
            className="group no-underline sm:text-right"
          >
            <p className="text-sm tracking-wide text-muted uppercase">Next</p>
            <p
              lang={next.locale}
              className="mt-2 font-serif text-2xl group-hover:text-ink"
            >
              {next.title}
            </p>
          </Link>
        ) : null}
      </nav>
    </main>
  );
}
