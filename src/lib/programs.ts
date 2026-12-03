import { prisma } from "@/lib/prisma"
import { DEFAULT_CHURCH } from "@/lib/churches"

export async function getActivePrograms(churchSlug: string = DEFAULT_CHURCH) {
  return prisma.program.findMany({
    where: { isActive: true, churchSlug },
    include: { parts: { orderBy: { orderIndex: "asc" } } },
    orderBy: { date: "asc" },
  })
}
