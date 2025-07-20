import { notFound } from "next/navigation"
import { fetchRadiko } from "@/lib/api/radiko"
import { fetchStationOptions } from "@/lib/api/station"
import RadikoCreateProgramForm from "../../_components/radiko-create-program-form"

export default async function RadikoCreateProgramContainer(props: {
  params: Promise<{ id: number }>
}) {
  const { id } = await props.params
  const [radiko, stationOptions] = await Promise.all([
    fetchRadiko(id),
    fetchStationOptions(),
  ])

  if (!radiko) {
    notFound()
  }

  return (
    <RadikoCreateProgramForm radiko={radiko} stationOptions={stationOptions} />
  )
}