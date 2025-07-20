import { notFound } from "next/navigation"
import { fetchRadiko } from "@/lib/api/radiko"
import { fetchStationOptions } from "@/lib/api/station"
import RadikoEditForm from "../../_components/radiko-edit-form"

export default async function RadikoEditContainer(props: {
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
    <RadikoEditForm radiko={radiko} stationOptions={stationOptions} />
  )
}