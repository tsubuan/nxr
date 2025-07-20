import { fetchRadikos } from "@/lib/api/radiko"
import RadikoList from "../../_components/radiko-list"
import { fetchStationOptions } from "@/lib/api/station"

export default async function RadikoListContainer() {
  const [radikos, stationOptions] = await Promise.all([
    fetchRadikos(),
    fetchStationOptions(),
  ])

  return <RadikoList radikos={radikos} stationOptions={stationOptions} />
}