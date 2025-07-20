import { notFound } from "next/navigation"
import { fetchArtist } from "@/lib/api/artist"
import CommonModal from "@/app/_components/common-modal"
import ArtistEditForm from "@/app/artist/_components/artist/artist-edit-form"

export default async function ArtistEditModal(props: {
  params: Promise<{ id: number }>
}) {
  const { id } = await props.params
  const artist = await fetchArtist(id)

  if (!artist) {
    notFound()
  }

  return (
    <CommonModal title="Edit Artist">
      <ArtistEditForm artist={artist}/>
    </CommonModal>
  )
}