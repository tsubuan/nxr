import { Suspense } from "react"
import { fetchRegions } from "@/lib/api/station"
import Loading from "../_components/loading"
import RegionList from "./_components/region-list"

export default async function StationPage() {
  const regions = await fetchRegions()
  return (
    <Suspense fallback={<Loading />}>
      <RegionList regions={regions} />
    </Suspense>
  )
}
