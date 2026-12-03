import ChurchPrograms from "@/components/guest/ChurchPrograms"
import { DEFAULT_CHURCH } from "@/lib/churches"

export const dynamic = "force-dynamic"

export default function GuestPage() {
  return <ChurchPrograms slug={DEFAULT_CHURCH} />
}
