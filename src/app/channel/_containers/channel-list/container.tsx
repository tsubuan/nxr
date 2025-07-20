import { fetchChannels } from "@/lib/api/channel"
import ChannelList from "../../_components/channel-list"

export default async function ChannelListContainer() {
  const channels = await fetchChannels()

  return <ChannelList channels={channels}/>
}