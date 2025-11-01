'use client'
import { useRouter } from "next/navigation"
import { ActionIcon } from "@mantine/core"
import { modals } from "@mantine/modals"
import { notifications } from "@mantine/notifications"
import { IconTrash } from "@tabler/icons-react"
import { deleteChannel } from "@/lib/api/channel"
import { Channel } from "@/lib/types/channel"

export default function ChannelDeleteButton(props: {
  channel: Channel,
}) {
  const channel = props.channel
  const router = useRouter()

  const openDeleteModal = () => {
    modals.openConfirmModal({
      title: 'Confirm',
      centered: true,
      withCloseButton: false,
      children: `'${channel.title}' を削除しますか？`,
      labels: {
        confirm: 'DELETE',
        cancel: 'CANCEL',
      },
      confirmProps: { color: 'red' },
      onCancel: () => {
        notifications.show({
          title: 'Cancelled',
          message: 'キャンセルされました',
        })
      },
      onConfirm: async () => {
        deleteChannel(channel.id).then(() => {
          notifications.show({
            title: 'Success',
            message: `'${channel.title}'を削除しました`,
          })
          router.refresh()
        })
      }
    })
  }

  return (
    <ActionIcon onClick={openDeleteModal} color="red">
      <IconTrash size={16} />
    </ActionIcon>
  )
}