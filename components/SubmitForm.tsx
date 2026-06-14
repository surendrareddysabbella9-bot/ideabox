"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { createIdea, type ActionState } from "@/lib/actions";
import { CATEGORIES } from "@/lib/constants";

const initialState: ActionState = {};

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-800 disabled:opacity-60"
    >
      {pending ? "Submitting..." : "Submit"}
    </button>
  );
}

export default function SubmitForm() {
  const [state, formAction] = useActionState(createIdea, initialState);

  function handleClear() {
    const form = document.getElementById("submit-idea-form") as HTMLFormElement;
    form?.reset();
  }

  return (
    <form
      id="submit-idea-form"
      action={formAction}
      className="space-y-5 rounded-lg border border-gray-200 bg-white p-4 sm:p-6"
    >
      {state.error ? (
        <p
          role="alert"
          className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700"
        >
          {state.error}
        </p>
      ) : null}

      <div>
        <label
          htmlFor="title"
          className="mb-1 block text-sm font-medium text-gray-700"
        >
          Idea Title <span className="text-red-600">*</span>
        </label>
        <input
          id="title"
          name="title"
          type="text"
          required
          maxLength={200}
          className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-gray-500 focus:outline-none"
          placeholder="Enter a short title"
        />
      </div>

      <div>
        <label
          htmlFor="category"
          className="mb-1 block text-sm font-medium text-gray-700"
        >
          Category <span className="text-red-600">*</span>
        </label>
        <select
          id="category"
          name="category"
          required
          defaultValue=""
          className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-gray-500 focus:outline-none"
        >
          <option value="" disabled>
            Select a category
          </option>
          {CATEGORIES.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="description"
          className="mb-1 block text-sm font-medium text-gray-700"
        >
          Description <span className="text-red-600">*</span>
        </label>
        <textarea
          id="description"
          name="description"
          required
          rows={6}
          maxLength={5000}
          className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-gray-500 focus:outline-none"
          placeholder="Describe your idea"
        />
      </div>

      <div className="flex flex-wrap gap-2">
        <SubmitButton />
        <button
          type="button"
          onClick={handleClear}
          className="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
        >
          Clear
        </button>
      </div>
    </form>
  );
}
