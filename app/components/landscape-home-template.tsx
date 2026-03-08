import Image from "next/image";
import Link from "next/link";

export const BOOKING_LINK =
  "https://www.homeyou.com/quotes/landscaping?api_key=792ecf797b80a5596c47b69d0f43ed465535c0d5";

const PHONE_LABEL = "1 (844) 466-3968";
const PHONE_HREF = "tel:+18444663968";

const navigation = [
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

const services = [
  {
    title: "Landscape Architecture",
    description:
      "Site planning, plant palettes, grading, and hardscape concepts tailored to your home's style and microclimate.",
    image: "/images/service-design.jpg",
    alt: "Landscape plan and material selection",
  },
  {
    title: "Build + Installation",
    description:
      "Crafted stonework, custom lighting, irrigation upgrades, and drought-tolerant planting installed by our local crew.",
    image: "/images/landscaping_img_0.jpg",
    alt: "Modern landscaping installation in progress",
  },
  {
    title: "Seasonal Garden Care",
    description:
      "Ongoing pruning, soil health, and irrigation tuning that keeps your outdoor rooms sharp through every season.",
    image: "/images/landscaping_img_1.jpg",
    alt: "Maintained garden with structured greenery",
  },
];

const projects = [
  {
    src: "/images/landscaping_img_3.jpg",
    label: "Brentwood courtyard retreat",
    span: "col-span-2 md:row-span-2",
  },
  {
    src: "/images/landscaping_img_4.jpg",
    label: "Silver Lake terraced planting",
    span: "",
  },
  {
    src: "/images/landscaping_img_5.jpg",
    label: "West Hollywood entry refresh",
    span: "",
  },
  {
    src: "/images/landscaping_img_7.jpg",
    label: "Santa Monica poolside planting",
    span: "md:row-span-2",
  },
  {
    src: "/images/landscaping_img_10.jpg",
    label: "Los Feliz minimalist front yard",
    span: "",
  },
  {
    src: "/images/landscaping_img_11.jpg",
    label: "Pasadena dining patio",
    span: "md:col-span-2",
  },
  {
    src: "/images/landscaping_img_12.jpg",
    label: "Manhattan Beach side garden",
    span: "",
  },
  {
    src: "/images/landscaping_img_13.jpg",
    label: "Hancock Park sculpture garden",
    span: "",
  },
  {
    src: "/images/landscaping_img_14.jpg",
    label: "Culver City outdoor lounge",
    span: "",
  },
  {
    src: "/images/landscaping_img_15.jpg",
    label: "Echo Park sloped backyard",
    span: "",
  },
];

const processSteps = [
  {
    phase: "01 / Discovery",
    title: "On-site walk-through and goals",
    text: "We review architecture, sunlight, drainage, and how you want to live in the space day-to-day.",
  },
  {
    phase: "02 / Design",
    title: "Concept boards and layout options",
    text: "You receive a polished direction with materials, planting strategy, and phased budget clarity.",
  },
  {
    phase: "03 / Build",
    title: "Managed installation",
    text: "Our team coordinates permits, specialty trades, and finishing details from first demo to final walkthrough.",
  },
];

const testimonials = [
  {
    quote:
      "Our yard now feels like an extension of the house. Every planting choice looks intentional and effortless.",
    author: "Maya T.",
    location: "Studio City",
  },
  {
    quote:
      "They transformed a difficult slope into a calm, usable garden. The process was organized from day one.",
    author: "Evan R.",
    location: "Los Feliz",
  },
  {
    quote:
      "The design solved drainage issues and gave us an outdoor space we use almost every night.",
    author: "Nina K.",
    location: "Culver City",
  },
];

type LandscapeHomeTemplateProps = {
  keywordLocation: string;
  marketLocation: string;
};

export function LandscapeHomeTemplate({
  keywordLocation,
  marketLocation,
}: LandscapeHomeTemplateProps) {
  const heroHeadline = `${marketLocation} Landscape Designers \u2013 Call for a Free Consultation`;
  const heroSubheadline = `Custom landscape design and outdoor living spaces across ${marketLocation}.`;

  const highlights = [
    { value: "150+", label: `${marketLocation} landscapes completed` },
    { value: "18", label: "Years of design + build experience" },
    { value: "48h", label: "Average time to schedule consultation" },
  ];

  return (
    <div className="relative overflow-x-clip">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-40 top-20 h-80 w-80 rounded-full bg-[rgba(55,115,76,0.18)] blur-3xl" />
        <div className="absolute -right-24 top-[32rem] h-72 w-72 rounded-full bg-[rgba(224,180,106,0.22)] blur-3xl" />
      </div>

      <section id="home" className="relative min-h-[92vh] px-5 pb-16 pt-5 md:px-10 lg:px-16">
        <div className="absolute inset-x-5 top-5 -z-10 h-[calc(100%-1.25rem)] overflow-hidden rounded-[2rem] border border-white/30 shadow-[0_35px_90px_-45px_rgba(14,27,18,0.85)] md:inset-x-10 lg:inset-x-16">
          <Image
            src="/images/landscaping-hero.png"
            alt={`Luxury backyard landscaping in ${marketLocation}`}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[rgba(15,28,19,0.86)] via-[rgba(24,43,29,0.64)] to-[rgba(24,43,29,0.22)]" />
        </div>

        <nav className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 rounded-full border border-white/25 bg-black/20 px-5 py-3 text-white backdrop-blur-sm md:px-7">
          <p className="font-display text-lg tracking-wide text-white">Verdant Studio LA</p>
          <div className="hidden items-center gap-6 text-sm text-white/90 md:flex">
            {navigation.map((item) => (
              <a key={item.href} href={item.href} className="transition hover:text-white">
                {item.label}
              </a>
            ))}
          </div>
          <a
            href={PHONE_HREF}
            className="rounded-full bg-white px-4 py-2 text-xs font-semibold text-[var(--accent-strong)] transition hover:bg-[var(--surface-alt)]"
          >
            Call Now
          </a>
        </nav>

        <div className="mx-auto mt-16 max-w-6xl pb-8 text-white md:mt-24 md:pb-20">
          <p className="fade-up w-fit rounded-full border border-white/30 bg-white/10 px-4 py-2 text-xs uppercase tracking-[0.2em] text-white/95">
            Landscape Designers in {keywordLocation}
          </p>
          <h1 className="fade-up stagger-1 mt-6 max-w-3xl font-display text-4xl leading-tight md:text-6xl md:leading-[1.05]">
            {heroHeadline}
          </h1>
          <p className="fade-up stagger-2 mt-6 max-w-2xl text-base leading-relaxed text-white/90 md:text-lg">
            {heroSubheadline}
          </p>
          <div className="fade-up stagger-3 mt-8 flex flex-wrap gap-4">
            <a
              href={PHONE_HREF}
              aria-label={`Call ${PHONE_LABEL}`}
              className="rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[var(--accent-strong)]"
            >
              Call Now
            </a>
            <a
              href={BOOKING_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/40 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
            >
              Book Consultation
            </a>
          </div>
          <p className="mt-3 text-sm text-white/90">
            Prefer to talk first?{" "}
            <a href={PHONE_HREF} className="font-semibold text-white underline underline-offset-4">
              {PHONE_LABEL}
            </a>
          </p>

          <div className="mt-12 grid gap-4 sm:grid-cols-3">
            {highlights.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-white/25 bg-white/10 p-4 backdrop-blur-sm"
              >
                <p className="font-display text-3xl text-white">{item.value}</p>
                <p className="mt-1 text-sm text-white/80">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="services" className="mx-auto max-w-6xl px-5 py-20 md:px-10 lg:px-16">
        <div className="mb-10 grid gap-5 md:grid-cols-[1.2fr_1fr] md:items-end">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[var(--muted)]">What we offer</p>
            <h2 className="mt-3 font-display text-3xl leading-tight md:text-5xl">
              Design, installation, and long-term garden care.
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-[var(--muted)] md:text-base">
            We design landscapes across Los Angeles and nearby communities,
            including Santa Monica, Beverly Hills, Pasadena, Culver City,
            Glendale, Burbank, Malibu, Torrance, Manhattan Beach, Redondo Beach,
            and West Hollywood. Explore our{" "}
            <a
              href="https://landscapedesignersinlosangeles.com/areas-served"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[var(--accent-strong)]"
            >
              Areas We Serve
            </a>{" "}
            page to find local coverage and request service near you.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {services.map((service, index) => (
            <article
              key={service.title}
              className={`group rounded-[1.4rem] border border-[var(--line)] bg-[var(--surface)] p-4 shadow-[0_18px_45px_-35px_rgba(24,43,29,0.7)] fade-up ${
                index === 0 ? "stagger-1" : index === 1 ? "stagger-2" : "stagger-3"
              }`}
            >
              <div className="relative h-52 overflow-hidden rounded-[1rem]">
                <Image
                  src={service.image}
                  alt={service.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
              </div>
              <h3 className="mt-5 font-display text-2xl">{service.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted)] md:text-base">
                {service.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section id="projects" className="bg-[var(--surface-alt)] py-20">
        <div className="mx-auto max-w-6xl px-5 md:px-10 lg:px-16">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[var(--muted)]">Selected work</p>
              <h2 className="mt-3 font-display text-3xl leading-tight md:text-5xl">
                Recent landscapes in and around {marketLocation}.
              </h2>
            </div>
            <a
              href={BOOKING_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-[var(--line)] bg-[var(--surface)] px-5 py-2 text-sm font-semibold text-[var(--accent-strong)] transition hover:border-[var(--accent)]"
            >
              Start Your Project
            </a>
          </div>

          <div className="grid grid-cols-2 gap-4 md:auto-rows-[190px] md:grid-cols-4">
            {projects.map((project) => (
              <figure
                key={project.src}
                className={`group relative min-h-[170px] overflow-hidden rounded-[1.1rem] border border-[var(--line)] ${project.span}`}
              >
                <Image
                  src={project.src}
                  alt={project.label}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                <figcaption className="absolute bottom-0 left-0 p-4 text-sm text-white">
                  {project.label}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section
        id="process"
        className="mx-auto grid max-w-6xl gap-8 px-5 py-20 md:px-10 lg:grid-cols-[1fr_1.05fr] lg:px-16"
      >
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-[var(--muted)]">How we work</p>
          <h2 className="mt-3 font-display text-3xl leading-tight md:text-5xl">
            Clear milestones from first sketch to final planting.
          </h2>

          <div className="mt-8 space-y-5">
            {processSteps.map((step) => (
              <article
                key={step.phase}
                className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5"
              >
                <p className="text-xs uppercase tracking-[0.14em] text-[var(--accent)]">{step.phase}</p>
                <h3 className="mt-2 font-display text-2xl">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--muted)] md:text-base">
                  {step.text}
                </p>
              </article>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <article className="overflow-hidden rounded-[1.7rem] border border-[var(--line)] bg-[var(--surface)] p-4">
            <div className="relative h-[420px] overflow-hidden rounded-[1.15rem]">
              <Image
                src="/images/landscaping_img_16.jpg"
                alt="Detailed plantings around modern patio"
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <p className="absolute bottom-4 left-4 text-sm text-white">
                Material-driven landscapes with native and Mediterranean planting.
              </p>
            </div>
          </article>

          <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
            {testimonials.map((item) => (
              <blockquote
                key={item.author}
                className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5"
              >
                <p className="text-sm leading-relaxed text-[var(--foreground)]">&ldquo;{item.quote}&rdquo;</p>
                <footer className="mt-3 text-xs uppercase tracking-[0.12em] text-[var(--muted)]">
                  {item.author} - {item.location}
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-20 md:px-10 lg:px-16">
        <article className="rounded-[1.7rem] border border-[var(--line)] bg-[var(--surface)] p-6 md:p-10">
          <p className="text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
            Local Expertise
          </p>
          <h2 className="mt-3 font-display text-3xl leading-tight md:text-5xl">
            Landscaping in Los Angeles: What Homeowners Should Know Before They Build
          </h2>
          <div className="mt-6 space-y-5 text-sm leading-relaxed text-[var(--muted)] md:text-base">
            <p>
              Landscaping in Los Angeles is about more than curb appeal. Homes
              across the city face long dry seasons, intense summer sun,
              changing soils, and neighborhood microclimates that shift quickly
              between the coast, foothills, and inland streets. A planting plan
              that thrives in Malibu can struggle in Pasadena, and drainage
              solutions in Glendale often differ from those in Culver City. That
              is why every project should begin with site-specific strategy
              instead of one-size-fits-all templates. If you are planning an
              upgrade, <a href={PHONE_HREF} className="font-semibold text-[var(--accent-strong)]">Call today for a consultation</a> and get a
              professional assessment before you invest.
            </p>
            <p>
              One of the first priorities in Southern California is drought
              tolerant landscaping. Smart design reduces water demand without
              sacrificing beauty by combining climate-appropriate plant groups,
              soil preparation, mulching, and hydrozoning. Instead of applying
              the same irrigation schedule to every section of the yard, water
              use is tailored by sun exposure, slope, and root depth. This
              approach creates healthier plants and lowers monthly utility costs.
              Drought-tolerant projects can still look lush when structure,
              texture, and seasonal color are planned with intention from the
              beginning.
            </p>
            <p>
              California native plants are another major advantage for Los
              Angeles properties. Native species often require less supplemental
              water once established, support pollinators, and stay more stable
              through heat fluctuations. They also pair well with Mediterranean
              varieties for a balanced look that feels both natural and refined.
              A strong planting palette blends evergreen anchors, flowering
              accents, and layered groundcovers so your garden has depth in
              every season. Proper spacing and mature-size planning are key, so
              beds fill in gracefully instead of becoming overgrown and costly to
              correct.
            </p>
            <p>
              Irrigation efficiency is where many landscapes either succeed for
              years or become expensive to maintain. High-performance systems use
              pressure regulation, matched precipitation rates, smart
              controllers, and weather-based scheduling to prevent runoff and
              overspray. Drip lines in planting zones and focused nozzles in turf
              alternatives help every gallon go where it is needed. Ongoing
              checks for leaks, clogged emitters, and controller updates protect
              both your landscape and your water budget. If your system is
              outdated, <a href={PHONE_HREF} className="font-semibold text-[var(--accent-strong)]">Speak with a Los Angeles landscape designer</a> to
              map practical upgrades.
            </p>
            <p>
              Hillside landscaping requires specialized planning that blends
              engineering awareness with visual cohesion. Sloped properties in
              Los Angeles can face erosion, uneven drainage, and access
              limitations that flat lots do not. Effective hillside design may
              include retaining walls, terracing, deep-rooted plantings, and
              carefully directed runoff paths that protect both the home and the
              yard below. Material selections matter as much as layout, because
              weight, permeability, and maintenance needs all impact long-term
              stability. A well-executed hillside plan turns difficult terrain
              into usable outdoor zones.
            </p>
            <p>
              Patio and hardscape design should always support daily living, not
              just appearance. In Los Angeles, the best hardscapes balance heat
              performance, drainage, slip resistance, and architectural style.
              Permeable pavers, natural stone, concrete finishes, and integrated
              edging each have a role depending on the property and intended use.
              Thoughtful circulation paths connect entries, seating, and garden
              zones so movement feels intuitive. When patio dimensions are
              planned around real furniture and hosting patterns, the result is a
              space that feels comfortable and intentional from the first day.
            </p>
            <p>
              Outdoor living spaces continue to drive the highest homeowner value
              because they extend how people use their homes year-round. Covered
              dining areas, shade structures, low-voltage lighting, fire
              features, and integrated planting can transform underused yards
              into everyday gathering places. The strongest designs combine
              comfort and resilience, so materials hold up while the space still
              feels warm and inviting. Whether your priority is quiet family
              evenings or larger weekend entertaining, planning around your
              lifestyle is what makes the investment pay off. For expert guidance
              tailored to your property goals, call now or book a consultation.
            </p>
            <p>
              Local knowledge also matters when scheduling and sequencing a
              project. Permit needs, HOA standards, slope reviews, and utility
              constraints can affect scope and timeline, especially when multiple
              trades are involved. Working with a team that understands the local
              process helps avoid delays and keeps budgets realistic.
              If you want to confirm whether we service your neighborhood, visit
              our <Link href="/areas-served" className="font-semibold text-[var(--accent-strong)]">Areas Served</Link> page for the full directory of
              nearby communities and location-specific pages.
            </p>
            <p>
              The right landscape plan creates beauty now and better performance
              over time. When design, plant selection, irrigation strategy, and
              build quality align, homeowners get a yard that is easier to
              maintain and more enjoyable every week of the year. If you are
              ready to begin, <a href={PHONE_HREF} className="font-semibold text-[var(--accent-strong)]">Speak with a Los Angeles landscape designer</a>,
              then <a href={BOOKING_LINK} target="_blank" rel="noopener noreferrer" className="font-semibold text-[var(--accent-strong)]">Schedule your landscape design consultation</a>
              to start your project with a clear, professional plan.
            </p>
          </div>
        </article>
      </section>

      <section id="contact" className="px-5 pb-24 md:px-10 lg:px-16">
        <div className="mx-auto grid max-w-6xl overflow-hidden rounded-[2rem] border border-[var(--line)] bg-[var(--accent-strong)] text-white lg:grid-cols-[1.2fr_0.8fr]">
          <div className="p-8 md:p-10">
            <p className="text-xs uppercase tracking-[0.2em] text-white/80">Ready to begin</p>
            <h2 className="mt-3 max-w-xl font-display text-3xl leading-tight md:text-5xl">
              Let&apos;s shape an outdoor space that feels distinctly yours.
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/85 md:text-base">
              Share your goals, timeline, and neighborhood in {marketLocation}.
              We&apos;ll follow up with next steps and a consultation window.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href={PHONE_HREF}
                className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-[var(--accent-strong)] transition hover:bg-[var(--surface-alt)]"
              >
                {PHONE_LABEL}
              </a>
              <a
                href={BOOKING_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Book Online
              </a>
            </div>
          </div>

          <div className="relative min-h-[280px] lg:min-h-full">
            <Image
              src="/images/landscaping_img_17.jpg"
              alt="Evening landscape lighting and seating area"
              fill
              sizes="(max-width: 1024px) 100vw, 35vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <footer className="border-t border-[var(--line)] px-5 py-8 text-sm text-[var(--muted)] md:px-10 lg:px-16">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <p>Verdant Studio LA</p>
          <div className="flex flex-wrap items-center gap-3">
            <p>Serving {marketLocation} and nearby Los Angeles communities.</p>
            <Link
              href="/areas-served"
              className="rounded-full border border-[var(--line)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--accent-strong)] transition hover:border-[var(--accent)]"
            >
              Areas Served
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
