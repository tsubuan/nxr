import { Suspense } from "react"
import Loading from "../_components/loading"
import RadikoListContainer from "./_containers/radiko-list"

export default async function Radiko() {
  return (
    <>
      <Suspense fallback={<Loading />}>
        <RadikoListContainer />
      </Suspense>
    </>
  )
}