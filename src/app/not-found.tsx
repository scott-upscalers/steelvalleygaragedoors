import type { Metadata } from "next";
import CardGrid from "@/components/inner/CardGrid";
import PageHero from "@/components/inner/PageHero";
import { serviceCard } from "@/components/inner/cards";
import { servicesBySlug } from "@/content/services";

export const metadata: Metadata = { title: "Page Not Found" };

export default function NotFound() {
  return (
    <main>
      <PageHero
        title="This door doesn't open."
        subtitle="The page you were looking for isn't here. Rollie has checked. One of these might be what you need."
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Page not found", href: "#" },
        ]}
      />
      <CardGrid cards={servicesBySlug(["garage-door-repair-service", "garage-door-installation", "emergency-garage-door-repair"]).map(serviceCard)} />
    </main>
  );
}
