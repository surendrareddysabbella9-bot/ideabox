"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { FormEvent, useCallback, useTransition } from "react";
import { CATEGORIES } from "@/lib/constants";

export default function IdeaFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const currentSearch = searchParams.get("q") ?? "";
  const currentCategory = searchParams.get("category") ?? "all";

  const applyFilters = useCallback(
    (search: string, category: string) => {
      const params = new URLSearchParams();
      const trimmedSearch = search.trim();
      if (trimmedSearch) params.set("q", trimmedSearch);
      if (category && category !== "all") params.set("category", category);

      const query = params.toString();
      startTransition(() => {
        router.push(query ? `/?${query}` : "/");
      });
    },
    [router],
  );

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const search = String(formData.get("q") ?? "");
    const category = String(formData.get("category") ?? "all");
    applyFilters(search, category);
  }

  function handleClear() {
    startTransition(() => {
      router.push("/");
    });
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-3 rounded-lg border border-gray-200 bg-white p-4"
    >
      <div className="flex flex-col gap-3 sm:flex-row">
        <label className="flex-1">
          <span className="sr-only">Search ideas</span>
          <input
            type="search"
            name="q"
            defaultValue={currentSearch}
            placeholder="Search by title..."
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus:border-gray-500 focus:outline-none"
          />
        </label>
        <label className="sm:w-44">
          <span className="sr-only">Filter by category</span>
          <select
            name="category"
            defaultValue={currentCategory}
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-gray-500 focus:outline-none"
          >
            <option value="all">All categories</option>
            {CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className="flex flex-wrap gap-2">
        <button
          type="submit"
          disabled={isPending}
          className="rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-800 disabled:opacity-60"
        >
          {isPending ? "Searching..." : "Search"}
        </button>
        <button
          type="button"
          onClick={handleClear}
          disabled={isPending}
          className="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-60"
        >
          Clear
        </button>
      </div>
    </form>
  );
}
