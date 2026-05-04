import { Container } from "@mantine/core"
import ArtistCreateForm from "./artist-create-form"

export default function ArtistCreatePage(params: {
  unitCode: string,
}) {
  const { unitCode } = params

  return (
    <Container>
      <ArtistCreateForm unitCode={unitCode} />
    </Container>
  )
}