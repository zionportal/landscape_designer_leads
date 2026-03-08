import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LandscapeHomeTemplate } from "../components/landscape-home-template";
import { AREAS_SERVED, getAreaBySlug } from "../lib/areas-served";

type AreaPageProps = {
  params: Promise<{ nearSlug: string }>;
};

const NEAR_PREFIX = "near-";

const getAreaFromNearSlug = (nearSlug: string) => {
  if (!nearSlug.startsWith(NEAR_PREFIX)) {
    return undefined;
  }

  const slug = nearSlug.slice(NEAR_PREFIX.length);
  return getAreaBySlug(slug);
};

export const dynamicParams = false;

export function generateStaticParams() {
  return AREAS_SERVED.map((area) => ({ nearSlug: `${NEAR_PREFIX}${area.slug}` }));
}

export async function generateMetadata({
  params,
}: AreaPageProps): Promise<Metadata> {
  const { nearSlug } = await params;
  const area = getAreaFromNearSlug(nearSlug);

  if (!area) {
    return {};
  }

  const keyword = `Landscape Designers in ${area.cityStateZip}`;

  return {
    title: `${keyword} | Verdant Studio LA`,
    description: `${keyword} for custom patios, planting plans, irrigation upgrades, and full outdoor design-build services.`,
  };
}

export default async function AreaPage({ params }: AreaPageProps) {
  const { nearSlug } = await params;
  const area = getAreaFromNearSlug(nearSlug);

  if (!area) {
    notFound();
  }

  return (
    <LandscapeHomeTemplate
      keywordLocation={area.cityStateZip}
      marketLocation={area.cityState}
    />
  );
}
