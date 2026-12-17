"use server";

import { randomUUID } from "node:crypto";
import { mkdir, unlink, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { siteContentSchema } from "@/content/site-content";
import { getSiteContent, saveSiteContent } from "@/features/site/repository";
import { requireAdminSession } from "@/lib/admin-session";

function identifyImage(bytes: Buffer) {
  if (bytes.length >= 8 && bytes.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))) {
    return "png";
  }
  if (bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) {
    return "jpg";
  }
  if (
    bytes.length >= 12 &&
    bytes.toString("ascii", 0, 4) === "RIFF" &&
    bytes.toString("ascii", 8, 12) === "WEBP"
  ) {
    return "webp";
  }
  return null;
}

export async function saveHeroImageAction(formData: FormData) {
  await requireAdminSession();
  const file = formData.get("heroImage");
  if (!(file instanceof File) || file.size === 0) redirect("/admin?image=missing#imagen");
  if (file.size > 5 * 1024 * 1024) redirect("/admin?image=large#imagen");

  const bytes = Buffer.from(await file.arrayBuffer());
  const extension = identifyImage(bytes);
  if (!extension) redirect("/admin?image=type#imagen");

  const filename = `3a-${randomUUID()}.${extension}`;
  const directory = join(process.cwd(), "public", "assets");
  const filepath = join(directory, filename);
  await mkdir(directory, { recursive: true });
  await writeFile(filepath, bytes, { flag: "wx" });

  try {
    const current = await getSiteContent();
    const nextContent = siteContentSchema.parse({
      ...current,
      hero: { ...current.hero, imagePath: `/assets/${filename}` },
    });
    await saveSiteContent(nextContent);
  } catch (error) {
    await unlink(filepath).catch(() => undefined);
    throw error;
  }

  revalidatePath("/");
  revalidatePath("/admin");
  redirect("/admin?image=saved#imagen");
}

export async function removeHeroImageAction() {
  await requireAdminSession();
  let current;
  try {
    current = await getSiteContent();
  } catch {
    redirect("/admin?error=database#imagen");
  }
  const imagePath = current.hero.imagePath;

  if (/^\/assets\/3a-[a-f0-9-]+\.(png|jpg|webp)$/.test(imagePath)) {
    await unlink(join(process.cwd(), "public", imagePath.slice(1))).catch(() => undefined);
  }

  await saveSiteContent(siteContentSchema.parse({
    ...current,
    hero: { ...current.hero, imagePath: "" },
  }));
  revalidatePath("/");
  revalidatePath("/admin");
  redirect("/admin?image=removed#imagen");
}
