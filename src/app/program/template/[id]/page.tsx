import { Container } from "@mantine/core"
import { notFound } from "next/navigation"
import { fetchProgram } from "@/lib/api/program"
import { fetchStationOptions } from "@/lib/api/station"
import ProgramCreateTemplateForm from "../_components/program-create-template-form"

export default async function ProgramCreateTemplatePage(props: {
  params: Promise<{ id: number }>
}) {
  const { id } = await props.params
  const [program, stationOptions] = await Promise.all([
    fetchProgram(id),
    fetchStationOptions(),
  ])

  if (!program) {
    notFound()
  }
  
  return (
    <Container size={'xs'}>
      <ProgramCreateTemplateForm program={program} stationOptions={stationOptions} />
    </Container>
  )
}