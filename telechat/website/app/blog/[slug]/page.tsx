import type { Metadata } from 'next';

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  return {
    title: params.slug.replace(/-/g, ' '),
    description: 'Read practical AI engineering and SEO guides from TeleChat.',
    alternates: { canonical: `/blog/${params.slug}` },
  };
}

export default function BlogArticlePage({
  params,
}: {
  params: { slug: string };
}) {
  return (
    <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <h1 className="text-3xl font-extrabold capitalize text-zinc-950">
        {params.slug.replace(/-/g, ' ')}
      </h1>
      <p className="mt-6 text-base leading-relaxed text-zinc-700">
        Published on the TeleChat Engineering & SEO Journal with clean canonical
        permalinks and structured metadata.
      </p>
    </main>
  );
}
