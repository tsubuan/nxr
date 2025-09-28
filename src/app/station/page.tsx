import { Suspense } from "react"
import { fetchRegions } from "@/lib/api/station"
import RegionList from "./_components/region-list"
import Loading from "../_components/loading"

export default async function StationPage() {
  const regions = await fetchRegions()
  return (
    <Suspense fallback={<Loading />}>
      <RegionList regions={regions}/>
    </Suspense>
  )
}