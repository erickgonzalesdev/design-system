import { headers } from "next/headers";
import { SiteFooter } from "../_components/site-footer";
import { SiteHeader } from "../_components/site-header";
import { DesignGallery } from "./_components/design-gallery";
import { getSessionUser } from "@/lib/auth";

export const metadata = {
  title: "Gallery · HCI Design System",
  description:
    "Live visual demo of the HCI design system on Next.js — tokens, chrome, visualization, and app surfaces.",
};

async function resolveRegistryBase() {
  const h = await headers();
  const host = h.get("x-forwarded-host") ?? h.get("host");
  const proto = h.get("x-forwarded-proto") ?? "https";
  if (host) return `${proto}://${host}`;
  return process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
}

export default async function GalleryPage() {
  const user = await getSessionUser();
  const registryBase = await resolveRegistryBase();

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader signedIn={Boolean(user)} />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 md:py-14">
        <DesignGallery registryBase={registryBase} />
      </main>
      <SiteFooter />
    </div>
  );
}
