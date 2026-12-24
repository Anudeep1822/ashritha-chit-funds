
import { notFound } from "next/navigation";
import ExampleDetail from "@/components/example-detail";
import { examples } from "@/lib/examples";

type ExampleSlug = keyof typeof examples;

export function generateStaticParams() {
  return Object.keys(examples).map((slug) => ({
    slug,
  }));
}

export default async function ExamplePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  if (!Object.prototype.hasOwnProperty.call(examples, slug)) {
    notFound();
  }

  const example = examples[slug as ExampleSlug];

  return <ExampleDetail example={example} />;
}
