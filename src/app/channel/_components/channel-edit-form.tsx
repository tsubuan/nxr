'use client'
import { useRouter } from "next/navigation"
import { notifications } from "@mantine/notifications"
import { Channel } from "@/lib/types/channel"
import { updateChannel } from "@/lib/api/channel"
import ChannelForm from "./channel-form"

export default function ChannelEditForm(props: {
  channel: Channel,
}) {
  const channel = props.channel
  const router = useRouter()

  const initialValues = {
    id: channel.id,
    code: channel.code,
    title: channel.title,
    link: channel.link,
    artwork: channel.artwork,
    description: channel.description,
    feedPeriod: channel.feedPeriod,
  }

  const onSubmitEdit = async (edited: Channel) => {
    updateChannel(edited).then((res) => {
      if (res.success) {
        router.back()
      } else {
        notifications.show({
          color: 'red',
          title: 'Failed',
          message: res.message,
        })
      }
    })
  }

  return (
    <ChannelForm
      initialValues={initialValues}
      submitLabel="UPDATE"
      onSubmit={onSubmitEdit}
      onCancel={router.back}
    />
  )
}