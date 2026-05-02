import { fetchUnits } from "@/lib/api/artist"
import ArtistBase from "./_components/artist-base"

export const dynamic = 'force-dynamic'

export default async function Artist() {
  const units = await fetchUnits()

  return (
    <ArtistBase units={units} />
  )
}