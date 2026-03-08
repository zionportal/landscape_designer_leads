import type { Metadata } from "next";
import { LandscapeHomeTemplate } from "./components/landscape-home-template";

export const metadata: Metadata = {
  title: "Los Angeles Landscape Designers - Call for a Free Consultation",
  description:
    "Custom landscape design and outdoor living spaces across Los Angeles. Call now or book a consultation with a local landscape designer.",
};

export default function Home() {
  return (
    <LandscapeHomeTemplate
      keywordLocation="Los Angeles"
      marketLocation="Los Angeles"
    />
  );
}
