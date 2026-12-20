import { ArrowRight, Check } from 'lucide-react';
import { BRAND } from '../data/brand';
import { IMG } from '../data/images';
import { FoodImage } from '../components/ui/FoodImage';
import { Reveal } from '../components/ui/Reveal';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Button } from '../components/ui/Button';
import { useSEO } from '../hooks/useSEO';

export default function About() {
  useSEO({
    title: 'Our Story',
    description:
      'Meet CRAVELY — a fictional restaurant brand created for this template. Read our story, food philosophy and approach to ingredients.',
  });

  return (
    <div className="pb-20">
      {/* Hero */}
      <section className="bg-beige/55 pt-8 pb-14 sm:pt-14 sm:pb-20">
        <div className="container-x grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-cravely-soft px-3.5 py-1 text-xs font-bold tracking-[0.14em] text-cravely-dark uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-current" />
              Our story
            </span>
            <h1 className="mt-4 font-display text-4xl leading-[1] font-black text-balance text-charcoal sm:text-6xl lg:text-7xl">
              Good Food.
              <br />
              <span className="text-cravely">Great Mood.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-charcoal/70 sm:text-lg">{BRAND.intro}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button to="/menu" variant="primary" size="lg">
                Explore the menu <ArrowRight className="h-4 w-4" />
              </Button>
              <Button to="/contact" variant="outline" size="lg">
                Get in touch
              </Button>
            </div>
            <p className="mt-5 text-xs text-charcoal/45">
              Fictional brand story written for the CRAVELY template — edit it freely.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="grid grid-cols-12 gap-3 sm:gap-4">
              <Reveal className="col-span-7">
                <div className="aspect-[3/4] overflow-hidden rounded-[2rem] bg-beige">
                  <FoodImage src={IMG.chefsPlating} alt="Chefs plating dishes" width={900} className="h-full w-full object-cover" priority />
                </div>
              </Reveal>
              <div className="col-span-5 flex flex-col gap-3 sm:gap-4">
                <Reveal delay={0.1}>
                  <div className="aspect-square overflow-hidden rounded-[2rem] bg-beige">
                    <FoodImage src={IMG.pizzaiolo} alt="Pizzaiolo stretching dough" width={600} className="h-full w-full object-cover" />
                  </div>
                </Reveal>
                <Reveal delay={0.18} className="flex-1">
                  <div className="flex h-full flex-col justify-center rounded-[2rem] bg-cravely p-5 text-white">
                    <p className="font-display text-3xl font-black sm:text-4xl">Est. {BRAND.founded}</p>
                    <p className="mt-1 text-xs text-white/85 sm:text-sm">{BRAND.city} · One kitchen, one standard.</p>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-14 sm:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-12 lg:items-center">
          <Reveal className="lg:col-span-5">
            <div className="aspect-[4/5] overflow-hidden rounded-[2.5rem] bg-beige">
              <FoodImage src={IMG.restaurantCozy} alt="Cravely dining room" width={900} className="h-full w-full object-cover" />
            </div>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-7">
            <SectionHeading eyebrow="How it started" title="From a tiny kitchen to a neighborhood favorite" />
            <div className="mt-6 space-y-4">
              {BRAND.story.map((paragraph) => (
                <p key={paragraph.slice(0, 24)} className="text-base leading-relaxed text-charcoal/75">
                  {paragraph}
                </p>
              ))}
            </div>
            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {BRAND.stats.map((stat) => (
                <div key={stat.label} className="rounded-2xl bg-white p-4 text-center shadow-card">
                  <p className="font-display text-2xl font-black text-cravely">{stat.value}</p>
                  <p className="mt-1 text-xs text-charcoal/60">{stat.label}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Philosophy */}
      <section className="bg-charcoal py-16 text-white sm:py-24">
        <div className="container-x">
          <SectionHeading
            eyebrow="Our food philosophy"
            title="Three rules we never break"
            description="They decide what goes on the menu, what goes in the pan and what reaches your table."
            light
          />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {BRAND.philosophy.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.08}>
                <div className="h-full rounded-3xl bg-white/6 p-7 ring-1 ring-white/8">
                  <span className="font-display text-sm font-black tracking-[0.2em] text-butter">0{index + 1}</span>
                  <h3 className="mt-3 font-display text-2xl font-extrabold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/70">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Ingredients */}
      <section className="py-14 sm:py-24">
        <div className="container-x">
          <SectionHeading
            eyebrow="Quality ingredients"
            title="It starts long before the pan"
            description="We buy whole ingredients from people we know and turn them into food ourselves."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {BRAND.ingredients.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.07}>
                <div className="group h-full overflow-hidden rounded-[2rem] bg-white shadow-card">
                  <div className="aspect-[4/3] overflow-hidden bg-beige">
                    <FoodImage
                      src={item.image}
                      alt={item.title}
                      width={600}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="font-display text-lg font-extrabold text-charcoal">{item.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-charcoal/65">{item.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Kitchen */}
      <section className="bg-beige/55 py-14 sm:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-12 lg:items-center">
          <Reveal className="lg:col-span-6">
            <SectionHeading eyebrow="Our kitchen" title="Six in the morning, the quiet part" />
            <div className="mt-6 space-y-4">
              {BRAND.kitchen.map((paragraph) => (
                <p key={paragraph.slice(0, 24)} className="text-base leading-relaxed text-charcoal/75">
                  {paragraph}
                </p>
              ))}
            </div>
            <ul className="mt-6 space-y-2">
              {['Bread proofed for 48 hours', 'Broths simmered for 12 hours', 'Sauces made from scratch daily'].map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm font-semibold text-charcoal">
                  <span className="grid h-5 w-5 place-items-center rounded-full bg-basil text-white">
                    <Check className="h-3 w-3" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-6">
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <div className="aspect-[3/4] overflow-hidden rounded-[2rem] bg-beige">
                <FoodImage src={IMG.stirringSauce} alt="Chef stirring a sauce" width={700} className="h-full w-full object-cover" />
              </div>
              <div className="mt-8 aspect-[3/4] overflow-hidden rounded-[2rem] bg-beige">
                <FoodImage src={IMG.flamingPan} alt="Flaming pan in the kitchen" width={700} className="h-full w-full object-cover" />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Why choose */}
      <section className="py-14 sm:py-24">
        <div className="container-x">
          <SectionHeading eyebrow="Why choose Cravely" title="What you get every time" align="center" />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {BRAND.whyChoose.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.06}>
                <div className="h-full rounded-3xl bg-white p-6 shadow-card">
                  <span className="grid h-10 w-10 place-items-center rounded-2xl bg-cravely-soft font-display text-sm font-black text-cravely-dark">
                    0{index + 1}
                  </span>
                  <h3 className="mt-4 font-display text-lg font-extrabold text-charcoal">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-charcoal/65">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="bg-beige/55 py-14 sm:py-24">
        <div className="container-x">
          <SectionHeading eyebrow="Brand gallery" title="Inside Cravely" description="A look at the kitchen, the room and the people." />
          <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
            {BRAND.gallery.map((image, index) => (
              <Reveal key={image.caption} delay={(index % 4) * 0.06}>
                <figure className="group relative aspect-square overflow-hidden rounded-[1.75rem] bg-beige">
                  <FoodImage
                    src={image.src}
                    alt={image.caption}
                    width={600}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal/80 to-transparent p-4 text-xs font-semibold text-white">
                    {image.caption}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pt-14 sm:pt-20">
        <div className="container-x">
          <div className="relative overflow-hidden rounded-[2.5rem] bg-cravely px-6 py-14 text-center text-white sm:px-12 sm:py-20">
            <div aria-hidden="true" className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-butter/30 blur-2xl" />
            <h2 className="relative font-display text-3xl leading-tight font-black text-balance sm:text-5xl">
              Hungry already? You should be.
            </h2>
            <p className="relative mx-auto mt-3 max-w-xl text-sm text-white/90 sm:text-base">
              Explore more than 70 dishes, customize them to your taste and place a demo order in minutes.
            </p>
            <div className="relative mt-7 flex flex-wrap justify-center gap-3">
              <Button to="/menu" variant="white" size="lg">
                Explore the menu <ArrowRight className="h-4 w-4" />
              </Button>
              <Button to="/offers" variant="dark" size="lg">
                See special offers
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
