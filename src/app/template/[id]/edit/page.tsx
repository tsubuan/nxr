import { Container } from "@mantine/core"
import { notFound } from "next/navigation"
import { fetchStationOptions } from "@/lib/api/station"
import { fetchTemplate } from "@/lib/api/template"
import TemplateEditForm from "./_components/template-edit-form"

export default async function TemplateEditPage(props: { params: Promise<{ id: number }> }) {
  const { id } = await props.params
  const [template, stationOptions] = await Promise.all([fetchTemplate(id), fetchStationOptions()])

  if (!template) {
    notFound()
  }

  return (
    <Container size={"sm"}>
      <TemplateEditForm template={template} stationOptions={stationOptions} />
    </Container>
  )
}
