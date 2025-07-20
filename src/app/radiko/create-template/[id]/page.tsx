import { Container } from "@mantine/core"
import RadikoCreateTemplateContainer from "../../_containers/radiko-create-template/container"

export default async function RadikoCreateTemplatePage(props: {
  params: Promise<{ id: number}>
}) {
  return (
    <Container size={'xs'}>
      <RadikoCreateTemplateContainer {...props} />
    </Container>
  )
}