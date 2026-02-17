import type { Metadata } from "next";
import AboutPageClient from "./AboutPageClient";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Aar Gee Info Solutions — our vision, mission, team, and the journey behind our enterprise AI consulting practice.",
};

export default function AboutPage() {
  return <AboutPageClient />;
}
