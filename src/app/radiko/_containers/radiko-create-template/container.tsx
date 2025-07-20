import { notFound } from "next/navigation"
import { fetchRadiko } from "@/lib/api/radiko"
import { fetchStationOptions } from "@/lib/api/station"
import RadikoCreateTemplateForm from "../../_components/radiko-create-template-form"

export default async function RadikoCreateTemplateContainer(props: {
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
    <RadikoCreateTemplateForm radiko={radiko} stationOptions={stationOptions} />
  )
}