import Link from "next/link";
import SubmitForm from "@/components/SubmitForm";

export default function SubmitPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      <div className="mb-6">
        <Link
          href="/"
          className="text-sm font-medium text-gray-600 hover:text-gray-900"
        >
          ← Back to Home
        </Link>
        <h1 className="mt-4 text-2xl font-semibold text-gray-900">
          Submit an Idea
        </h1>
        <p className="mt-2 text-sm text-gray-600">
          Share something new with the community.
        </p>
      </div>
      <SubmitForm />
    </main>
  );
}
