import type { Metadata } from "next";
import ServicesPageClient from "./ServicesPageClient";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore our comprehensive AI consulting services including AI Strategy, Enterprise Implementation, Data Engineering, AI Agents, and LLM Integration.",
};

export default function ServicesPage() {
  return <ServicesPageClient />;
}
