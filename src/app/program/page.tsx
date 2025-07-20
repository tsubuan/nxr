import { Suspense } from "react"
import Loading from "../_components/loading"
import ProgramListContainer from "./_containers/program-list"

export default async function Program() {
  return (
    <Suspense fallback={<Loading />}>
      <ProgramListContainer />
    </Suspense>
  )
}