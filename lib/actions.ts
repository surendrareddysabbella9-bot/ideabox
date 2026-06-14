"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { CATEGORIES } from "@/lib/constants";
import { prisma } from "@/lib/prisma";

export type ActionState = {
  error?: string;
};

function validateIdeaFields(title: string, category: string, description: string) {
  if (!title.trim()) {
    return "Title is required.";
  }
  if (title.trim().length > 200) {
    return "Title must be 200 characters or less.";
  }
  if (!category.trim()) {
    return "Category is required.";
  }
  if (!CATEGORIES.includes(category as (typeof CATEGORIES)[number])) {
    return "Please select a valid category.";
  }
  if (!description.trim()) {
    return "Description is required.";
  }
  if (description.trim().length > 5000) {
    return "Description must be 5000 characters or less.";
  }
  return null;
}

export async function createIdea(
  _prevState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const title = String(formData.get("title") ?? "");
  const category = String(formData.get("category") ?? "");
  const description = String(formData.get("description") ?? "");

  const validationError = validateIdeaFields(title, category, description);
  if (validationError) {
    return { error: validationError };
  }

  try {
    await prisma.idea.create({
      data: {
        title: title.trim(),
        category: category.trim(),
        description: description.trim(),
      },
    });
  } catch {
    return { error: "Failed to save your idea. Please try again." };
  }

  revalidatePath("/");
  redirect("/");
}
