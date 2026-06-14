import Link from "next/link";
import { notFound } from "next/navigation";
import { getIdeaById } from "@/lib/ideas";

type IdeaPageProps = {
  params: Promise<{ id: string }>;
};

function formatDate(date: Date) {
  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "long",
    timeStyle: "short",
  }).format(date);
}

export default async function IdeaPage({ params }: IdeaPageProps) {
  const { id } = await params;
  const idea = await getIdeaById(id);

  if (!idea) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      <Link
        href="/"
        className="text-sm font-medium text-gray-600 hover:text-gray-900"
      >
        ← Back to Home
      </Link>

      <article className="mt-6 rounded-lg border border-gray-200 bg-white p-5 sm:p-6">
        <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
          <h1 className="text-2xl font-semibold text-gray-900">{idea.title}</h1>
          <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700">
            {idea.category}
          </span>
        </div>
        <p className="mb-6 whitespace-pre-wrap text-sm leading-relaxed text-gray-700">
          {idea.description}
        </p>
        <p className="text-xs text-gray-500">
          Created {formatDate(idea.createdAt)}
        </p>
      </article>
    </main>
  );
}
