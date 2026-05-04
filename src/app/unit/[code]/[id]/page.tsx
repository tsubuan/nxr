import { notFound } from "next/navigation"
import { fetchArtist } from "@/lib/api/artist"
import ArtistDetail from "./_components/artist-detail"

export default async function ArtistPage({ params }: {
  params: Promise<{ id: number }>,
}) {
  const { id } = await params
  const artist = await fetchArtist(id)

  if (!artist) {
    return notFound()
  }

  return (
    <ArtistDetail artist={artist} />
  )
}