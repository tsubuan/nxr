import { notFound } from "next/navigation"
import { fetchProgram } from "@/lib/api/program"
import { fetchStationOptions } from "@/lib/api/station"
import ProgramEditForm from "../../_components/program-edit-form"

export default async function ProgramEditContainer(props: {
  params: Promise<{ id: number }>,
}) {
  const { id } = await props.params
  const [program, stationOptions] = await Promise.all([
    fetchProgram(id),
    fetchStationOptions()
  ])

  if (!program) {
    notFound()
  }

  return (
    <ProgramEditForm
      program={program}
      stationOptions={stationOptions}
    />
  )
}