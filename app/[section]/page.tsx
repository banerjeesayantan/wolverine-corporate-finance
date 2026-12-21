import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Home from "../page";
import { getPageFromPath } from "../../lib/page-routes";

type SectionPageProps = {
  params: Promise<{ section: string }>;
};

export async function generateMetadata({ params }: SectionPageProps): Promise<Metadata> {
  const { section } = await params;
  const page = getPageFromPath(`/${section}`);

  if (!page) {
    return { title: "Page not found | Wolverine AI" };
  }

  return {
    title: `${page} | Wolverine AI`,
    description: `${page} workspace in Wolverine AI corporate finance.`,
    robots: { index: false, follow: false },
  };
}

export default async function SectionPage({ params }: SectionPageProps) {
  const { section } = await params;
  if (!getPageFromPath(`/${section}`)) notFound();

  return <Home />;
}
