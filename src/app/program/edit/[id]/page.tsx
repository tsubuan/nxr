import { Container } from "@mantine/core"
import ProgramEditContainer from "../../_containers/program-edit/container"

export default async function ProgramEditPage(props: {
  params: Promise<{ id: number }>
}) {
  return (
    <Container size={'sm'}>
      <ProgramEditContainer {...props} />
    </Container>
  )
}