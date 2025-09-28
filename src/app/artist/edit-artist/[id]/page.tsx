import { notFound } from "next/navigation"
import { Container } from "@mantine/core"
import ArtistEditForm from "../../_components/artist/artist-edit-form"
import { fetchArtist } from "@/lib/api/artist"

export default async function ArtistEditPage(props: {
  params: Promise<{ id: number }>
}) {
    const { id } = await props.params
    const artist = await fetchArtist(id)
  if (!artist) {
    notFound()
  }

  return (
    <Container size={'xs'}>
      <ArtistEditForm artist={artist} />
    </Container>
  )
}