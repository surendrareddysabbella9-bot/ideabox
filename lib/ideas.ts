import { prisma } from "@/lib/prisma";

export type IdeaSummary = {
  id: string;
  title: string;
  category: string;
  description: string;
  createdAt: Date;
};

export async function getIdeas(filters?: {
  search?: string;
  category?: string;
}): Promise<IdeaSummary[]> {
  const search = filters?.search?.trim();
  const category = filters?.category?.trim();

  return prisma.idea.findMany({
    where: {
      ...(search
        ? {
            title: {
              contains: search,
              mode: "insensitive",
            },
          }
        : {}),
      ...(category && category !== "all" ? { category } : {}),
    },
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      title: true,
      category: true,
      description: true,
      createdAt: true,
    },
  });
}

export async function getIdeaById(id: string) {
  return prisma.idea.findUnique({
    where: { id },
  });
}

export function truncateDescription(text: string, maxLength = 120): string {
  if (text.length <= maxLength) return text;
  return `${text.slice(0, maxLength).trimEnd()}…`;
}
