'use client'
import { useRouter } from "next/navigation"
import { Modal } from "@mantine/core"
import { Channel } from "@/lib/types/channel"
import { createChannel } from "@/lib/api/channel"
import ChannelCreateForm from "../_components/channel-create-form"

export default function CreateChannel() {
  const router = useRouter()

  const close = () => {
    router.push('/channel')
  }

  const onSubmit = async (channel: Channel) => {
    createChannel(channel).then(() => {
      close()
    })
  }

  return (
    <Modal
      opened={true}
      title="Create Channel"
      onClose={close}
      withCloseButton={false}
      centered
    >
      <ChannelCreateForm
        onSubmit={onSubmit}
        onCancel={close}
      />
    </Modal>
  )
}