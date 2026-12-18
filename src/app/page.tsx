import { connection } from "next/server";
import { ContactForm } from "@/components/site/contact-form";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { HeroBackground } from "@/components/site/hero-background";
import { brand } from "@/content/site-content";
import { getSiteContent } from "@/features/site/repository";

export default async function Home() {
  await connection();
  const content = await getSiteContent();
  const activeServices = content.services.filter((service) => service.active);

  return (
    <div className="min-h-screen bg-white text-[#111111]">
      <a href="#contenido" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[#111111] focus:px-5 focus:py-3 focus:text-white">
        Ir al contenido
      </a>
      <SiteHeader />

      <main id="contenido">
        <section id="inicio" aria-labelledby="hero-title" className="hero-network relative isolate overflow-hidden bg-[#111111] text-white">
          <HeroBackground />
          <div className="relative mx-auto flex min-h-[620px] w-full items-center justify-center px-5 py-20 text-center sm:px-8 sm:py-24 lg:min-h-[720px] lg:px-12">
            <div className="relative z-10 flex w-full max-w-6xl flex-col items-center">
              <p className="mb-8 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-white/60 sm:text-sm">
                <span className="size-2 rounded-full bg-[#d7ff5f]" aria-hidden="true" />
                Soluciones digitales · Tecnología con propósito
              </p>
              <h1 id="hero-title" className="w-full text-balance text-[clamp(3.35rem,8vw,7.25rem)] font-semibold leading-[0.92] tracking-[-0.075em]">
                {content.hero.title}
              </h1>
              <p className="mt-8 max-w-4xl text-lg leading-8 text-white/70 sm:text-xl sm:leading-9">
                {content.hero.description}
              </p>
              <p className="mt-7 text-sm font-medium tracking-wide text-[#d7ff5f] sm:text-base">
                {brand.slogan}
              </p>
              <div className="mt-9 flex flex-wrap justify-center gap-3">
                <a href="#contacto" className="inline-flex min-h-12 items-center gap-3 rounded-full bg-[#d7ff5f] px-6 py-3 text-sm font-semibold text-[#111111] transition-transform hover:-translate-y-0.5 motion-reduce:transform-none motion-reduce:transition-none">
                  Hablemos de tu proyecto <span aria-hidden="true">↗</span>
                </a>
                <a href="#servicios" className="inline-flex min-h-12 items-center rounded-full border border-white/25 px-5 py-3 text-sm font-medium text-white transition-colors hover:border-white hover:bg-white/10 motion-reduce:transition-none">
                  Explorar servicios
                </a>
              </div>
            </div>

          </div>
          <div aria-hidden="true" className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-[#d7ff5f]/60 to-transparent" />
        </section>

        <section id="nosotros" aria-labelledby="about-title" className="mx-auto grid max-w-7xl gap-10 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[0.7fr_1.3fr] lg:gap-24 lg:px-12">
          <div>
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-[#777777]">01 / Nosotros</p>
            <h2 id="about-title" className="max-w-md text-4xl font-semibold leading-[1.03] tracking-[-0.065em] sm:text-6xl">
              {content.about.title}
            </h2>
          </div>
          <div className="max-w-3xl space-y-5 text-base leading-8 text-[#555555] sm:text-lg sm:leading-9">
            {content.about.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </section>

        <section aria-labelledby="value-title" className="border-y border-[#111111]/10 bg-[#f4f4f4]">
          <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
            <div className="mb-12 grid gap-5 sm:mb-16 sm:grid-cols-[1.2fr_0.8fr] sm:items-end">
              <div>
                <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-[#777777]">02 / Propuesta de valor</p>
                <h2 id="value-title" className="max-w-3xl text-4xl font-semibold leading-[1.03] tracking-[-0.065em] sm:text-6xl">
                  {content.value.title}
                </h2>
              </div>
              <p className="max-w-md text-base leading-7 text-[#666666] sm:justify-self-end sm:text-lg">
                {content.value.intro}
              </p>
            </div>
            <div className="grid gap-px overflow-hidden rounded-2xl border border-[#111111]/10 bg-[#111111]/10 sm:grid-cols-2 lg:grid-cols-5">
              {content.value.pillars.map((pillar, index) => (
                <article key={pillar.title} className="min-h-52 bg-white p-6 sm:p-7">
                  <p className="font-mono text-xs text-[#8b8b8b]">0{index + 1}</p>
                  <h3 className="mt-8 text-lg font-semibold tracking-[-0.035em]">{pillar.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-[#666666]">{pillar.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="servicios" aria-labelledby="services-title" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
          <div className="mb-12 flex flex-col justify-between gap-5 sm:mb-16 sm:flex-row sm:items-end">
            <div>
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-[#777777]">03 / Servicios</p>
              <h2 id="services-title" className="text-4xl font-semibold tracking-[-0.065em] sm:text-6xl">Tecnología para avanzar.</h2>
            </div>
            <p className="max-w-md text-base leading-7 text-[#666666] sm:text-lg">
              Soluciones que pueden combinarse para responder a las necesidades de cada negocio.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {activeServices.map((service, index) => (
              <article key={service.title} className="group flex min-h-64 flex-col rounded-2xl border border-[#111111]/12 p-6 transition-colors hover:border-[#111111] hover:bg-[#f4f4f4] motion-reduce:transition-none sm:p-8">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-[#888888]">0{index + 1} / 0{activeServices.length}</span>
                  <span className="grid size-10 place-items-center rounded-full border border-[#111111]/15 text-lg transition-colors group-hover:border-[#d7ff5f] group-hover:bg-[#d7ff5f]" aria-hidden="true">↗</span>
                </div>
                <h3 className="mt-12 text-xl font-semibold tracking-[-0.04em] sm:text-2xl">{service.title}</h3>
                <p className="mt-3 text-sm leading-6 text-[#666666]">{service.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="metodologia" aria-labelledby="process-title" className="bg-[#111111] text-white">
          <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
            <div className="mb-12 grid gap-5 sm:mb-16 sm:grid-cols-[1fr_0.75fr] sm:items-end">
              <div>
                <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-white/50">04 / Metodología</p>
                <h2 id="process-title" className="text-4xl font-semibold tracking-[-0.065em] sm:text-6xl">{content.process.title}</h2>
              </div>
              <p className="max-w-md text-base leading-7 text-white/60 sm:justify-self-end sm:text-lg">{content.process.intro}</p>
            </div>
            <ol className="grid gap-x-8 gap-y-10 border-t border-white/20 pt-8 sm:grid-cols-2 lg:grid-cols-5">
              {content.process.steps.map((step, index) => (
                <li key={step.title} className="relative flex flex-col">
                  <span className="font-mono text-sm text-[#d7ff5f]">0{index + 1}</span>
                  <h3 className="mt-5 min-h-14 text-lg font-semibold leading-6 tracking-[-0.03em]">{step.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-white/60">{step.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="portafolio" aria-labelledby="portfolio-title" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
          <div className="relative overflow-hidden rounded-[2rem] border border-[#111111]/10 bg-[#f4f4f4] px-6 py-10 sm:px-10 sm:py-14 lg:px-16 lg:py-20">
            <span className="absolute right-6 top-6 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#777777] sm:right-10 sm:top-10">Our work · Coming soon</span>
            <div className="relative grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
              <div>
                <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-[#777777]">05 / Portafolio</p>
                <h2 id="portfolio-title" className="max-w-3xl text-5xl font-semibold leading-[0.98] tracking-[-0.075em] sm:text-7xl">{content.vision.title}</h2>
              </div>
              <div className="max-w-xl lg:justify-self-end">
                <p className="text-base leading-8 text-[#555555] sm:text-lg sm:leading-9">{content.vision.description}</p>
                <p className="mt-8 flex items-center gap-3 text-sm font-semibold">
                  <span className="size-2 rounded-full bg-[#b6d936]" aria-hidden="true" />
                  {content.vision.closing}
                </p>
              </div>
            </div>
            <div aria-hidden="true" className="mt-12 h-px w-full bg-[#111111]/15 sm:mt-16" />
            <p className="mt-4 text-xs text-[#777777]">Muy pronto compartiremos más sobre nuestro trabajo.</p>
          </div>
        </section>

        <section id="vision" aria-labelledby="vision-title" className="bg-[#111111] text-white">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24 lg:px-12">
            <div>
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-[#d7ff5f]">06 / Visión</p>
              <h2 id="vision-title" className="max-w-2xl text-4xl font-semibold leading-[1.02] tracking-[-0.065em] sm:text-6xl lg:text-7xl">
                Imaginamos un futuro donde la tecnología abre nuevas posibilidades.
              </h2>
            </div>
            <div className="max-w-2xl space-y-6 text-base leading-8 text-white/65 sm:text-lg sm:leading-9 lg:justify-self-end">
              <p>En 3ASOLUCIONES creemos que la tecnología debe ser una herramienta para transformar ideas en oportunidades reales.</p>
              <p>Nuestra visión es impulsar la evolución digital de empresas y emprendedores mediante soluciones tecnológicas innovadoras, accesibles y diseñadas para resolver desafíos reales.</p>
              <p>Queremos contribuir a un entorno empresarial donde la innovación, el desarrollo de software y la inteligencia artificial permitan crear nuevas oportunidades de crecimiento.</p>
            </div>
          </div>
        </section>

        <section aria-labelledby="faq-title" className="border-y border-[#111111]/10 bg-[#f4f4f4]">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[0.7fr_1.3fr] lg:gap-24 lg:px-12">
            <div>
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-[#777777]">07 / Preguntas frecuentes</p>
              <h2 id="faq-title" className="max-w-md text-4xl font-semibold leading-[1.03] tracking-[-0.065em] sm:text-6xl">Respuestas claras para empezar.</h2>
            </div>
            <div className="divide-y divide-[#111111]/15 border-y border-[#111111]/15">
              {content.faqs.map((faq) => (
                <details key={faq.question} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-base font-semibold tracking-[-0.02em] marker:hidden sm:text-lg [&::-webkit-details-marker]:hidden">
                    {faq.question}
                    <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-full border border-[#111111]/15 text-lg transition-transform group-open:rotate-45 motion-reduce:transition-none">+</span>
                  </summary>
                  <p className="max-w-2xl pr-10 pt-4 text-sm leading-7 text-[#666666] sm:text-base">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="contacto" aria-labelledby="contact-title" className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24 lg:px-12">
          <div>
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-[#777777]">08 / Contacto</p>
            <h2 id="contact-title" className="max-w-lg text-4xl font-semibold leading-[1.03] tracking-[-0.065em] sm:text-6xl">{content.contact.title}</h2>
            <p className="mt-5 max-w-md text-base leading-7 text-[#666666] sm:text-lg">{content.contact.description}</p>
            <div className="mt-8 space-y-3 text-sm text-[#555555]">
              {content.contact.email && <p><span className="font-semibold text-[#111111]">Correo:</span> <a className="underline underline-offset-4" href={`mailto:${content.contact.email}`}>{content.contact.email}</a></p>}
              {content.contact.phone && <p><span className="font-semibold text-[#111111]">Teléfono:</span> <a className="underline underline-offset-4" href={`tel:${content.contact.phone}`}>{content.contact.phone}</a></p>}
              {content.contact.whatsapp && <p><span className="font-semibold text-[#111111]">WhatsApp:</span> <a className="underline underline-offset-4" href={`https://wa.me/${content.contact.whatsapp.replace(/\D/g, "")}`}>Escríbenos</a></p>}
            </div>
          </div>
          <div className="rounded-[1.5rem] border border-[#111111]/12 bg-[#f8f8f8] p-5 sm:p-8">
            <ContactForm services={activeServices.map((service) => service.title)} />
          </div>
        </section>
      </main>

      <SiteFooter content={content} />
    </div>
  );
}
