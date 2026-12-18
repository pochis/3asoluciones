"use server";

import { randomUUID } from "node:crypto";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { siteContentSchema } from "@/content/site-content";
import { getSiteContent, saveSiteContent } from "@/features/site/repository";
import { requireAdminSession } from "@/lib/admin-session";

function isSafeHttpUrl(value: string) {
  if (!value) return true;
  if (value.startsWith("/") && !value.startsWith("//")) return true;
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

const editorSchema = z.object({
  heroTitle: z.string().trim().min(1).max(120),
  heroDescription: z.string().trim().min(1).max(420),
  aboutTitle: z.string().trim().min(1).max(120),
  aboutParagraphs: z.array(z.string().trim().min(1).max(600)).length(3),
  valueTitle: z.string().trim().min(1).max(140),
  valueIntro: z.string().trim().min(1).max(320),
  valuePillars: z.array(z.object({
    title: z.string().trim().min(1).max(80),
    description: z.string().trim().min(1).max(320),
  })).length(5),
  processTitle: z.string().trim().min(1).max(100),
  processIntro: z.string().trim().min(1).max(240),
  processSteps: z.array(z.object({
    title: z.string().trim().min(1).max(80),
    description: z.string().trim().min(1).max(320),
  })).length(5),
  services: z.array(z.object({
    title: z.string().trim().min(1).max(100),
    description: z.string().trim().min(1).max(500),
    active: z.boolean(),
  })).length(5).refine((services) => services.some((service) => service.active)),
  visionTitle: z.string().trim().min(1).max(120),
  visionDescription: z.string().trim().min(1).max(420),
  visionClosing: z.string().trim().min(1).max(160),
  faqs: z.array(z.object({
    question: z.string().trim().min(1).max(180),
    answer: z.string().trim().min(1).max(500),
  })).length(5),
  contactTitle: z.string().trim().min(1).max(120),
  contactDescription: z.string().trim().min(1).max(420),
  contactEmail: z.string().trim().max(254).refine((value) => !value || z.email().safeParse(value).success),
  contactPhone: z.string().trim().max(40),
  contactWhatsapp: z.string().trim().max(40),
  privacyUrl: z.string().trim().max(500).refine(isSafeHttpUrl),
  termsUrl: z.string().trim().max(500).refine(isSafeHttpUrl),
});

function readText(formData: FormData, name: string) {
  const value = formData.get(name);
  return typeof value === "string" ? value : "";
}

export async function saveSiteContentAction(formData: FormData) {
  await requireAdminSession();

  const raw = {
    heroTitle: readText(formData, "heroTitle"),
    heroDescription: readText(formData, "heroDescription"),
    aboutTitle: readText(formData, "aboutTitle"),
    aboutParagraphs: [0, 1, 2].map((index) => readText(formData, `aboutParagraph${index}`)),
    valueTitle: readText(formData, "valueTitle"),
    valueIntro: readText(formData, "valueIntro"),
    valuePillars: [0, 1, 2, 3, 4].map((index) => ({
      title: readText(formData, `valueTitle${index}`),
      description: readText(formData, `valueDescription${index}`),
    })),
    processTitle: readText(formData, "processTitle"),
    processIntro: readText(formData, "processIntro"),
    processSteps: [0, 1, 2, 3, 4].map((index) => ({
      title: readText(formData, `stepTitle${index}`),
      description: readText(formData, `stepDescription${index}`),
    })),
    services: [0, 1, 2, 3, 4].map((index) => ({
      title: readText(formData, `serviceTitle${index}`),
      description: readText(formData, `serviceDescription${index}`),
      active: formData.get(`serviceActive${index}`) === "on",
    })),
    visionTitle: readText(formData, "visionTitle"),
    visionDescription: readText(formData, "visionDescription"),
    visionClosing: readText(formData, "visionClosing"),
    faqs: [0, 1, 2, 3, 4].map((index) => ({
      question: readText(formData, `faqQuestion${index}`),
      answer: readText(formData, `faqAnswer${index}`),
    })),
    contactTitle: readText(formData, "contactTitle"),
    contactDescription: readText(formData, "contactDescription"),
    contactEmail: readText(formData, "contactEmail"),
    contactPhone: readText(formData, "contactPhone"),
    contactWhatsapp: readText(formData, "contactWhatsapp"),
    privacyUrl: readText(formData, "privacyUrl"),
    termsUrl: readText(formData, "termsUrl"),
  };
  const result = editorSchema.safeParse(raw);
  if (!result.success) redirect(`/admin?error=validation&toastId=${randomUUID()}#editor`);

  let current;
  try {
    current = await getSiteContent();
  } catch {
    redirect(`/admin?error=database&toastId=${randomUUID()}#editor`);
  }
  const content = {
    ...current,
    hero: { ...current.hero, title: result.data.heroTitle, description: result.data.heroDescription },
    about: { title: result.data.aboutTitle, paragraphs: result.data.aboutParagraphs },
    value: { title: result.data.valueTitle, intro: result.data.valueIntro, pillars: result.data.valuePillars },
    process: { title: result.data.processTitle, intro: result.data.processIntro, steps: result.data.processSteps },
    services: result.data.services,
    vision: {
      title: result.data.visionTitle,
      description: result.data.visionDescription,
      closing: result.data.visionClosing,
    },
    faqs: result.data.faqs,
    contact: {
      title: result.data.contactTitle,
      description: result.data.contactDescription,
      email: result.data.contactEmail,
      phone: result.data.contactPhone,
      whatsapp: result.data.contactWhatsapp,
    },
    legal: { privacyUrl: result.data.privacyUrl, termsUrl: result.data.termsUrl },
  };
  const checked = siteContentSchema.safeParse(content);
  if (!checked.success) redirect(`/admin?error=validation&toastId=${randomUUID()}#editor`);

  try {
    await saveSiteContent(checked.data);
  } catch {
    redirect(`/admin?error=database&toastId=${randomUUID()}#editor`);
  }
  revalidatePath("/");
  revalidatePath("/admin");
  redirect(`/admin?saved=1&toastId=${randomUUID()}#editor`);
}
