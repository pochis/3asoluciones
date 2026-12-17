import Image from "next/image";
import { saveHeroImageAction, removeHeroImageAction } from "@/features/admin/image-actions";
import { saveSiteContentAction } from "@/features/admin/content-actions";
import type { SiteContent } from "@/content/site-content";

function TextField({
  label,
  name,
  value,
  multiline = false,
  maxLength,
  required = true,
}: {
  label: string;
  name: string;
  value: string;
  multiline?: boolean;
  maxLength?: number;
  required?: boolean;
}) {
  const classes = "w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-sm outline-none transition focus:border-black focus:ring-2 focus:ring-[#d7ff5f]";
  return (
    <label className="grid gap-2 text-sm font-medium">
      {label}
      {multiline ? (
        <textarea name={name} defaultValue={value} rows={3} maxLength={maxLength} required={required} className={`${classes} resize-y`} />
      ) : (
        <input name={name} defaultValue={value} maxLength={maxLength} required={required} className={`${classes} min-h-12`} />
      )}
    </label>
  );
}

function GroupTitle({ number, title, description }: { number: string; title: string; description?: string }) {
  return (
    <div className="mb-6 border-b border-black/10 pb-4">
      <p className="text-xs font-semibold uppercase tracking-[0.17em] text-[#777777]">{number}</p>
      <h3 className="mt-2 text-xl font-semibold tracking-[-0.04em]">{title}</h3>
      {description && <p className="mt-2 text-sm leading-6 text-[#666666]">{description}</p>}
    </div>
  );
}

export function ContentEditor({ content }: { content: SiteContent }) {
  return (
    <>
      <section id="imagen" className="scroll-mt-8 rounded-3xl border border-black/10 bg-white p-6 sm:p-8">
        <GroupTitle number="A / Imagen" title="Imagen principal" description="En local se guarda dentro del proyecto. En GoDaddy, revisa la persistencia del almacenamiento tras desplegar." />
        <div className="grid gap-6 md:grid-cols-[1fr_1.2fr] md:items-center">
          <div className="relative aspect-[1.5] overflow-hidden rounded-2xl bg-[#f4f4f4]">
            {content.hero.imagePath ? (
              <Image src={content.hero.imagePath} alt="Imagen principal actual" fill unoptimized sizes="(max-width: 768px) 100vw, 40vw" className="object-cover" />
            ) : (
              <div className="absolute inset-0 grid place-items-center p-6 text-center text-sm text-[#666666]">Aún no hay una imagen cargada</div>
            )}
          </div>
          <div>
            <form action={saveHeroImageAction} className="grid gap-4">
              <label className="grid gap-2 text-sm font-medium">
                Subir imagen (JPG, PNG o WebP; máximo 5 MB)
                <input name="heroImage" type="file" accept="image/jpeg,image/png,image/webp" required className="block w-full text-sm file:mr-4 file:rounded-full file:border-0 file:bg-[#111111] file:px-4 file:py-2.5 file:font-medium file:text-white" />
              </label>
              <button className="min-h-11 justify-self-start rounded-full bg-[#111111] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#333333]">Guardar imagen</button>
            </form>
            {content.hero.imagePath && (
              <form action={removeHeroImageAction} className="mt-3">
                <button className="text-sm text-[#666666] underline underline-offset-4 hover:text-red-700">Quitar imagen</button>
              </form>
            )}
          </div>
        </div>
      </section>

      <form action={saveSiteContentAction} className="grid gap-6">
        <section id="contenido" className="scroll-mt-8 rounded-3xl border border-black/10 bg-white p-6 sm:p-8">
          <GroupTitle number="B / Contenido" title="Presentación y secciones" description="Edita los textos publicados. El nombre, el eslogan y el posicionamiento de marca se mantienen según la guía aprobada." />
          <div className="grid gap-5">
            <TextField label="Titular principal" name="heroTitle" value={content.hero.title} multiline maxLength={120} />
            <TextField label="Texto principal" name="heroDescription" value={content.hero.description} multiline maxLength={420} />
            <div className="mt-4 grid gap-5 border-t border-black/10 pt-6">
              <TextField label="Título de Nosotros" name="aboutTitle" value={content.about.title} maxLength={120} />
              {content.about.paragraphs.map((paragraph, index) => <TextField key={index} label={`Nosotros · párrafo ${index + 1}`} name={`aboutParagraph${index}`} value={paragraph} multiline maxLength={600} />)}
            </div>
            <div className="mt-4 grid gap-5 border-t border-black/10 pt-6">
              <TextField label="Título de propuesta de valor" name="valueTitle" value={content.value.title} multiline maxLength={140} />
              <TextField label="Introducción de propuesta de valor" name="valueIntro" value={content.value.intro} multiline maxLength={320} />
              {content.value.pillars.map((pillar, index) => (
                <div key={pillar.title} className="grid gap-4 rounded-2xl bg-[#f7f7f7] p-4 md:grid-cols-2">
                  <TextField label={`Pilar ${index + 1}`} name={`valueTitle${index}`} value={pillar.title} maxLength={80} />
                  <TextField label="Descripción" name={`valueDescription${index}`} value={pillar.description} multiline maxLength={320} />
                </div>
              ))}
            </div>
            <div className="mt-4 grid gap-5 border-t border-black/10 pt-6">
              <TextField label="Título de metodología" name="processTitle" value={content.process.title} maxLength={100} />
              <TextField label="Introducción de metodología" name="processIntro" value={content.process.intro} multiline maxLength={240} />
              {content.process.steps.map((step, index) => (
                <div key={step.title} className="grid gap-4 rounded-2xl bg-[#f7f7f7] p-4 md:grid-cols-2">
                  <TextField label={`Etapa ${index + 1}`} name={`stepTitle${index}`} value={step.title} maxLength={80} />
                  <TextField label="Descripción" name={`stepDescription${index}`} value={step.description} multiline maxLength={320} />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="servicios" className="scroll-mt-8 rounded-3xl border border-black/10 bg-white p-6 sm:p-8">
          <GroupTitle number="C / Servicios" title="Servicios principales" description="Edita los cinco servicios definidos en la guía o desactiva los que no quieras mostrar por ahora." />
          <div className="grid gap-4">
            {content.services.map((service, index) => (
              <article key={service.title} className="grid gap-4 rounded-2xl bg-[#f7f7f7] p-4 md:grid-cols-[0.7fr_1.3fr]">
                <TextField label={`Servicio ${index + 1}`} name={`serviceTitle${index}`} value={service.title} maxLength={100} />
                <TextField label="Descripción" name={`serviceDescription${index}`} value={service.description} multiline maxLength={500} />
                <label className="flex items-center gap-3 text-sm md:col-span-2">
                  <input type="checkbox" name={`serviceActive${index}`} defaultChecked={service.active} className="size-4 accent-[#111111]" />
                  Mostrar en el sitio y en el formulario de contacto
                </label>
              </article>
            ))}
          </div>
        </section>

        <section id="vision" className="scroll-mt-8 rounded-3xl border border-black/10 bg-white p-6 sm:p-8">
          <GroupTitle number="D / Próximamente" title="Nuestra visión en acción" description="Esta sección comunica expectativa. No permite crear proyectos ni tarjetas." />
          <div className="grid gap-5">
            <TextField label="Título" name="visionTitle" value={content.vision.title} maxLength={120} />
            <TextField label="Descripción" name="visionDescription" value={content.vision.description} multiline maxLength={420} />
            <TextField label="Frase de cierre" name="visionClosing" value={content.vision.closing} maxLength={160} />
          </div>
        </section>

        <section id="preguntas" className="scroll-mt-8 rounded-3xl border border-black/10 bg-white p-6 sm:p-8">
          <GroupTitle number="E / Preguntas frecuentes" title="Preguntas y respuestas" />
          <div className="grid gap-4">
            {content.faqs.map((faq, index) => (
              <article key={index} className="grid gap-4 rounded-2xl bg-[#f7f7f7] p-4">
                <TextField label={`Pregunta ${index + 1}`} name={`faqQuestion${index}`} value={faq.question} maxLength={180} />
                <TextField label="Respuesta" name={`faqAnswer${index}`} value={faq.answer} multiline maxLength={500} />
              </article>
            ))}
          </div>
        </section>

        <section id="contacto" className="scroll-mt-8 rounded-3xl border border-black/10 bg-white p-6 sm:p-8">
          <GroupTitle number="F / Contacto y legales" title="Datos de contacto" description="Las solicitudes del formulario también quedan guardadas en la bandeja del panel." />
          <div className="grid gap-5">
            <TextField label="Título de contacto" name="contactTitle" value={content.contact.title} maxLength={120} />
            <TextField label="Texto de contacto" name="contactDescription" value={content.contact.description} multiline maxLength={420} />
            <div className="grid gap-5 md:grid-cols-3">
              <TextField label="Correo de contacto" name="contactEmail" value={content.contact.email} maxLength={254} required={false} />
              <TextField label="Teléfono" name="contactPhone" value={content.contact.phone} maxLength={40} required={false} />
              <TextField label="WhatsApp (código de país + número)" name="contactWhatsapp" value={content.contact.whatsapp} maxLength={40} required={false} />
            </div>
            <div className="grid gap-5 border-t border-black/10 pt-5 md:grid-cols-2">
              <TextField label="URL de política de privacidad (opcional)" name="privacyUrl" value={content.legal.privacyUrl} maxLength={500} required={false} />
              <TextField label="URL de términos y condiciones (opcional)" name="termsUrl" value={content.legal.termsUrl} maxLength={500} required={false} />
            </div>
          </div>
        </section>

        <div className="sticky bottom-4 z-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-black/10 bg-white/95 p-4 shadow-lg backdrop-blur">
          <p className="text-sm text-[#666666]">Los cambios se guardan en el almacenamiento configurado y se reflejan en el sitio.</p>
          <button className="min-h-12 rounded-full bg-[#111111] px-6 py-3 text-sm font-semibold text-white hover:bg-[#333333]">Guardar cambios</button>
        </div>
      </form>
    </>
  );
}
