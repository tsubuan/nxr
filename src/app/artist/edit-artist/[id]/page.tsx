import { Container } from "@mantine/core"
import ArtistEditContainer from "../../_containers/edit-artist/container"

export default async function ArtistEditPage(props: {
  params: Promise<{ id: number }>
}) {
  return (
    <Container size={'xs'}>
      <ArtistEditContainer {...props} />
    </Container>
  )
}