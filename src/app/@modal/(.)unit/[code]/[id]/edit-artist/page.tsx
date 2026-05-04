import { notFound } from "next/navigation"
import { fetchArtist } from "@/lib/api/artist"
import CommonModal from "@/app/_components/common-modal"
import ArtistEditPage from "@/app/unit/[code]/[id]/edit-artist/_components/artist-edit-page"

export default async function EditArtistPage({ params }: {
  params: Promise<{ id: number }>,
}) {
  const { id } = await params
  const artist = await fetchArtist(id)

  if (!artist) {
    return notFound()
  }
  
  return (
    <CommonModal title="Edit Artist">
      <ArtistEditPage artist={artist} />
    </CommonModal>
  )
}