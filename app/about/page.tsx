import Image from "next/image";
import { siteConfig } from "@/config/site";
import { Doctors } from "@/components/home/doctors";
import { FinalCta } from "@/components/home/final-cta";
import { Container } from "@/components/layout/container";
import { Eyebrow, SectionHeading } from "@/components/layout/heading";
import { PageHero } from "@/components/layout/page-hero";
import { Section } from "@/components/layout/section";
import { Icon } from "@/components/shared/icon";
import { Reveal } from "@/components/shared/reveal";
import { pageMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";

const { about } = siteConfig;

export const metadata = pageMetadata({
  title: about.meta.title,
  description: about.meta.description,
  path: "/about",
  image: about.hero.image,
});

export default function AboutPage() {
  const { hero, story, mission, technology, certifications, team } = about;

  return (
    <>
      <PageHero eyebrow={hero.eyebrow} title={hero.title} intro={hero.intro} className="lg:pb-12" />

      <Container size="wide" className="px-0 sm:px-8 lg:px-12">
        <div className="relative aspect-[4/3] overflow-hidden bg-surface-sunk sm:aspect-[16/9] sm:rounded-md lg:aspect-[21/9]">
          <Image
            src={hero.image.src}
            alt={hero.image.alt}
            fill
            preload
            sizes="(min-width: 1440px) 1440px, 100vw"
            className="object-cover"
            style={{ objectPosition: hero.image.focus ?? "50% 40%" }}
          />
        </div>
      </Container>

      {/* Story: asymmetric 5/7 */}
      <Section aria-labelledby="story-title">
        <Container className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <Eyebrow>{story.eyebrow}</Eyebrow>
            <h2 id="story-title" className="mt-4 max-w-[16ch] text-h2 font-[450]">
              {story.title}
            </h2>
          </div>
          <div className="space-y-6 text-body-lg text-muted lg:col-span-6 lg:col-start-7">
            {story.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </Container>
      </Section>

      {/* Mission: the page's dark section */}
      <Section tone="dark" aria-labelledby="mission-title">
        <Container>
          <Eyebrow>{mission.eyebrow}</Eyebrow>
          <h2 id="mission-title" className="mt-6 max-w-[28ch] text-h1 font-normal">
            {mission.statement}
          </h2>
          <ul className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8 lg:mt-20">
            {mission.values.map((value, index) => (
              <li key={value.title} className="border-t border-primary-muted/40 pt-6">
                <Reveal index={index}>
                  <Icon name={value.icon} className="size-6 text-primary-muted" />
                  <h3 className="mt-5 text-h3 font-medium">{value.title}</h3>
                  <p className="mt-3 text-primary-muted">{value.description}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      {/* Technology: rows with optional images */}
      <Section aria-labelledby="technology-title">
        <Container>
          <SectionHeading
            id="technology-title"
            layout="split"
            eyebrow={technology.eyebrow}
            title={technology.title}
            intro={technology.intro}
          />
          <ul className="mt-12 border-t border-border lg:mt-16">
            {technology.items.map((item, index) => (
              <li
                key={item.title}
                className="grid gap-6 border-b border-border py-8 md:grid-cols-12 md:items-center md:gap-8"
              >
                <span aria-hidden="true" className="tabular text-small text-muted md:col-span-1">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className={cn(item.image ? "md:col-span-6" : "md:col-span-11")}>
                  <h3 className="text-h3 font-medium">{item.title}</h3>
                  <p className="mt-3 max-w-[56ch] text-muted">{item.description}</p>
                </div>
                {item.image ? (
                  <div className="relative aspect-[3/2] overflow-hidden rounded-md bg-surface-sunk md:col-span-4 md:col-start-9">
                    <Image
                      src={item.image.src}
                      alt={item.image.alt}
                      fill
                      sizes="(min-width: 768px) 30vw, 100vw"
                      className="object-cover"
                      style={{ objectPosition: item.image.focus }}
                    />
                  </div>
                ) : null}
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      {/* Certifications */}
      <Section tone="sunk" aria-labelledby="certifications-title">
        <Container className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <SectionHeading
              id="certifications-title"
              eyebrow={certifications.eyebrow}
              title={certifications.title}
              intro={certifications.intro}
            />
          </div>
          <dl className="lg:col-span-6 lg:col-start-7">
            {certifications.items.map((item) => (
              <div key={item.name} className="border-t border-border py-6 last:border-b">
                <dt className="font-medium">{item.name}</dt>
                <dd className="mt-1 text-small text-primary">{item.issuer}</dd>
                <dd className="mt-2 text-muted">{item.description}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </Section>

      <Doctors eyebrow={team.eyebrow} title={team.title} intro={team.intro} tone="default" />

      <FinalCta />
    </>
  );
}
