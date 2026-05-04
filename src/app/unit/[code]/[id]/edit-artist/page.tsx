import { notFound } from "next/navigation"
import { fetchArtist } from "@/lib/api/artist"
import ArtistEditPage from "./_components/artist-edit-page"

export default async function EditArtistPage({ params }: {
  params: Promise<{ id: number }>,
}) {
  const { id } = await params
  const artist = await fetchArtist(id)

  if (!artist) {
    return notFound()
  }
  
  return (
    <ArtistEditPage artist={artist} />
  )
}