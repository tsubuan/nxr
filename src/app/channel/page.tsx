import { notFound } from "next/navigation"
import { fetchChannels } from "@/lib/api/channel"
import ChannelList from "./_components/channel-list"

export const dynamic = 'force-dynamic'

export default async function Channel() {
  const channels = await fetchChannels()

  if (!channels) {
    notFound()
  }

  return (
    <ChannelList channels={channels} />
  )
}
