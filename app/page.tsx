import type { Metadata } from "next";
import { LandscapeHomeTemplate } from "./components/landscape-home-template";

export const metadata: Metadata = {
  title: "Landscape Designers in Los Angeles | Verdant Studio LA",
  description:
    "Landscape Designers in Los Angeles delivering drought-conscious outdoor living spaces, tailored planting plans, and full design-build services.",
};

export default function Home() {
  return (
    <LandscapeHomeTemplate
      keywordLocation="Los Angeles"
      marketLocation="Los Angeles"
    />
  );
}
