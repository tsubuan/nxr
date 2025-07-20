import { fetchArtist } from "@/lib/api/artist"
import ArtistEditForm from "../../_components/artist/artist-edit-form"

export default async function ArtistEditContainer(props: {
  params: Promise<{ id: number }>
}) {
  const { id } = await props.params
  const artist = await fetchArtist(id)

  return <ArtistEditForm artist={artist} />
}