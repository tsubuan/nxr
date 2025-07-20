import { Container } from "@mantine/core"
import TemplateEditContainer from "../../_containers/template-edit/container"

export default async function TemplateEditPage(props: {
  params: Promise<{ id: number }>
}) {
  return (
    <Container size={'sm'}>
      <TemplateEditContainer {...props} />
    </Container>
  )
}