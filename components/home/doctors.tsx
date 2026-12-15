import Image from "next/image";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/layout/heading";
import { Section, type SectionTone } from "@/components/layout/section";
import { Badge } from "@/components/ui/badge";
import { ButtonArrow, ButtonLink } from "@/components/ui/button";
import { bookingHref } from "@/lib/links";
import { cn, fillTemplate } from "@/lib/utils";

const { home, doctors } = siteConfig;

/**
 * Offset portraits: every second portrait drops on desktop, breaking the grid.
 * On mobile, a swipeable row (keyboard-scrollable via tabIndex).
 */
export function Doctors({
  eyebrow = home.doctors.eyebrow,
  title = home.doctors.title,
  intro = home.doctors.intro,
  tone = "sunk",
}: {
  eyebrow?: string;
  title?: string;
  intro?: string;
  tone?: SectionTone;
} = {}) {
  const section = home.doctors;

  return (
    <Section tone={tone} aria-labelledby="doctors-title">
      <Container>
        <SectionHeading
          id="doctors-title"
          layout="split"
          eyebrow={eyebrow}
          title={title}
          intro={intro}
        />

        <div
          tabIndex={0}
          role="region"
          aria-labelledby="doctors-title"
          className="no-scrollbar -mx-5 mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 sm:-mx-8 sm:px-8 md:mx-0 md:grid md:grid-cols-3 md:gap-8 md:overflow-visible md:px-0 lg:mt-20"
        >
          {doctors.map((doctor, index) => (
            <article
              key={doctor.slug}
              className={cn(
                "w-[78%] shrink-0 snap-start sm:w-[45%] md:w-auto",
                index % 2 === 1 && "md:mt-24",
              )}
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-surface">
                <Image
                  src={doctor.photo.src}
                  alt={doctor.photo.alt}
                  fill
                  sizes="(min-width: 768px) 30vw, 78vw"
                  className="object-cover"
                  style={{ objectPosition: doctor.photo.focus }}
                />
              </div>
              <h3 className="mt-6 text-h3 font-medium">{doctor.name}</h3>
              <p className="mt-1 text-small font-medium text-primary">{doctor.specialty}</p>
              <p className="mt-3 text-small text-muted">{doctor.qualifications.join(" · ")}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Badge variant="neutral" className="bg-surface">
                  {fillTemplate(section.experienceLabel, { years: doctor.yearsOfExperience })}
                </Badge>
                <Badge variant="neutral" className="bg-surface">
                  {doctor.languages.join(" · ")}
                </Badge>
              </div>
            </article>
          ))}
        </div>

        <ButtonLink href={bookingHref} className="mt-12 lg:mt-16">
          {section.cta}
          <ButtonArrow />
        </ButtonLink>
      </Container>
    </Section>
  );
}
