import { fetchRegions } from "@/lib/api/station"
import RegionList from "../../_components/region-list"

export default async function StationListContainer() {
  const regions = await fetchRegions()

  return (
    <RegionList regions={regions} />
  )
}