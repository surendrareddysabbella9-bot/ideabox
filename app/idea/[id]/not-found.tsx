import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6">
      <h1 className="text-2xl font-semibold text-gray-900">Idea not found</h1>
      <p className="mt-2 text-sm text-gray-600">
        This idea may have been removed or the link is incorrect.
      </p>
      <Link
        href="/"
        className="mt-6 inline-block text-sm font-medium text-gray-900 underline"
      >
        Go back home
      </Link>
    </main>
  );
}
