import Link from "next/link";
import { truncateDescription } from "@/lib/ideas";

type IdeaCardProps = {
  id: string;
  title: string;
  category: string;
  description: string;
};

export default function IdeaCard({
  id,
  title,
  category,
  description,
}: IdeaCardProps) {
  return (
    <article className="rounded-lg border border-gray-200 bg-white p-4 sm:p-5">
      <div className="mb-2 flex flex-wrap items-start justify-between gap-2">
        <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
        <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700">
          {category}
        </span>
      </div>
      <p className="mb-4 text-sm leading-relaxed text-gray-600">
        {truncateDescription(description)}
      </p>
      <Link
        href={`/idea/${id}`}
        className="inline-block text-sm font-medium text-gray-900 underline underline-offset-2 hover:text-gray-600"
      >
        View
      </Link>
    </article>
  );
}
