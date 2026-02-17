import type { Metadata } from "next";
import BlogPageClient from "./BlogPageClient";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Insights, guides, and thought leadership on AI strategy, enterprise implementation, data engineering, and emerging AI technologies.",
};

export default function BlogPage() {
  return <BlogPageClient />;
}
