'use client'
import { useRouter } from "next/navigation"
import { Container } from "@mantine/core"
import { notifications } from "@mantine/notifications"
import { Channel } from "@/lib/types/channel"
import { createChannel } from "@/lib/api/channel"
import ChannelCreateForm from "../_components/channel-create-form"

export default function CreateChannelPage() {
  const router = useRouter()

  const close = () => {
    router.back()
  }

  const onSubmit = async (channel: Channel) => {
    createChannel(channel).then((res) => {
      if (res.success) {
        notifications.show({
          title: 'Success',
          message: 'Channel created successfully',
          color: 'green',
        })
      } else {
        notifications.show({
          title: 'Error',
          message: res.message,
          color: 'red',
        })
        close()
      }
    })
  }

  return (
    <Container size={'sm'}>
      <ChannelCreateForm
        onSubmit={onSubmit}
        onCancel={close}
      />
    </Container>
  )
}