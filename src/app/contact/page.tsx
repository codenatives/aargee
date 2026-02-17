import type { Metadata } from "next";
import ContactPageClient from "./ContactPageClient";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Aar Gee Info Solutions. Book a free AI consultation and start your enterprise transformation journey.",
};

export default function ContactPage() {
  return <ContactPageClient />;
}
