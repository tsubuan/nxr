import { fetchChannel } from "@/lib/api/channel"
import { notFound } from "next/navigation"
import CommonModal from "@/app/_components/common-modal"
import ChannelEditForm from "@/app/channel/_components/channel-edit-form"

export default async function ChannelEditPage(props: {
  params: Promise<{ id: number }>
}) {
  const { id } = await props.params
  const channel = await fetchChannel(id)

  if (!channel) {
    notFound()
  }

  return (
    <CommonModal title="Edit Channel">
      <ChannelEditForm channel={channel} />
    </CommonModal>
  )
}