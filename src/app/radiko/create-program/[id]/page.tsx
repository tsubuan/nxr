import { Container } from "@mantine/core"
import RadikoCreateProgramContainer from "../../_containers/radiko-create-program/container"

export default async function RadikoCreateProgramPage(props: {
  params: Promise<{ id: number}>
}) {
  return (
    <Container size={'xs'}>
      <RadikoCreateProgramContainer {...props} />
    </Container>
  )
}