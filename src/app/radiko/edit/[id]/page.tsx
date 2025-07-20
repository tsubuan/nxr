import { Container } from "@mantine/core"
import RadikoEditContainer from "../../_containers/radiko-edit/container"

export default async function RadikoEditPage(props: {
  params: Promise<{ id: number}>
}) {
  return (
    <Container size={'md'}>
      <RadikoEditContainer {...props} />
    </Container>
  )
}