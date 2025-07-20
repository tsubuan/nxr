import { Suspense } from "react"
import Loading from "../_components/loading"
import StationListContainer from "./_containers/station-list"

export default async function Station() {
  return (
    <Suspense fallback={<Loading />}>
      <StationListContainer />
    </Suspense>
  )
}