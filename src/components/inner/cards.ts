import type { Area } from "@/content/areas";
import type { Service } from "@/content/services";
import type { GridCard } from "./CardGrid";

export const serviceCard = (service: Service): GridCard => ({
  href: `/services/${service.slug}`,
  title: service.title,
  text: service.summary,
  tags: service.tags,
});

export const areaCard = (area: Area): GridCard => ({
  href: `/service-areas/${area.slug}`,
  title: `${area.city}, Ohio`,
  text: area.summary,
  tags: [area.county],
});
