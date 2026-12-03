import { notFound } from "next/navigation"
import ChurchPrograms from "@/components/guest/ChurchPrograms"
import { getChurch } from "@/lib/churches"

export const dynamic = "force-dynamic"

export async function generateMetadata({
  params,
}: {
  params: Promise<{ church: string }>
}) {
  const { church } = await params
  const info = getChurch(church)

  return {
    title: info ? `${info.name} · Sábado en Orden` : "Sábado en Orden",
  }
}

export default async function ChurchGuestPage({
  params,
}: {
  params: Promise<{ church: string }>
}) {
  const { church } = await params
  const info = getChurch(church)
  if (!info) notFound()

  return <ChurchPrograms slug={info.slug} />
}
