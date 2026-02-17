import type { Metadata } from "next";
import CaseStudiesPageClient from "./CaseStudiesPageClient";

export const metadata: Metadata = {
  title: "Case Studies",
  description:
    "Explore our AI consulting case studies showcasing real results across manufacturing, financial services, and healthcare industries.",
};

export default function CaseStudiesPage() {
  return <CaseStudiesPageClient />;
}
