import { Container } from "@mantine/core"
import UnitEditContainer from "../../_containers/edit-unit/container"

export default async function UnitEditPage(props: {
  params: Promise<{ id: number }>
}) {
  return (
    <Container size={'xs'}>
      <UnitEditContainer {...props} />
    </Container>
  )
}