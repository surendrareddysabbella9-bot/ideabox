import Link from "next/link";
import { Suspense } from "react";
import IdeaCard from "@/components/IdeaCard";
import IdeaFilters from "@/components/IdeaFilters";
import LoadingSpinner from "@/components/LoadingSpinner";
import { getIdeas } from "@/lib/ideas";

type HomePageProps = {
  searchParams: Promise<{
    q?: string;
    category?: string;
  }>;
};

export default async function HomePage({ searchParams }: HomePageProps) {
  const params = await searchParams;
  const ideas = await getIdeas({
    search: params.q,
    category: params.category,
  });

  return (
    <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      <section className="mb-8">
        <h1 className="text-2xl font-semibold text-gray-900 sm:text-3xl">
          Idea Box
        </h1>
        <p className="mt-2 text-gray-600">
          Share your ideas and explore ideas from others.
        </p>
        <Link
          href="/submit"
          className="mt-4 inline-block rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-800"
        >
          Submit Idea
        </Link>
      </section>

      <section className="mb-8">
        <Suspense fallback={<LoadingSpinner />}>
          <IdeaFilters />
        </Suspense>
      </section>

      <section>
        <h2 className="mb-4 text-lg font-medium text-gray-900">All Ideas</h2>
        {ideas.length === 0 ? (
          <p className="rounded-lg border border-dashed border-gray-300 bg-white px-4 py-8 text-center text-sm text-gray-500">
            No ideas found. Be the first to{" "}
            <Link href="/submit" className="font-medium text-gray-900 underline">
              submit one
            </Link>
            .
          </p>
        ) : (
          <ul className="space-y-4">
            {ideas.map((idea) => (
              <li key={idea.id}>
                <IdeaCard
                  id={idea.id}
                  title={idea.title}
                  category={idea.category}
                  description={idea.description}
                />
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
