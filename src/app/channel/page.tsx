import { Suspense } from "react"
import ChannelListContainer from "./_containers/channel-list"
import Loading from "../_components/loading"

export default async function Channel() {
  return (
    <Suspense fallback={<Loading />}>
      <ChannelListContainer />
    </Suspense>
  )
}
