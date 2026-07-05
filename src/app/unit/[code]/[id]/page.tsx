import { notFound } from "next/navigation"
import { fetchArtist } from "@/lib/api/artist"
import ArtistDetail from "./_components/artist-detail"
import { getProfile } from "@/lib/api/profile"

export default async function ArtistPage({ params }: {
  params: Promise<{ id: number }>,
}) {
  const { id } = await params
  const artist = await fetchArtist(id)

  if (!artist) {
    return notFound()
  }

  const profile = await getProfile(artist.id)
  return (
    <ArtistDetail name={artist.name} unitName={artist.unitName} profile={profile} />
  )
}