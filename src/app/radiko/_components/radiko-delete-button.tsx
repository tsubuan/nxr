import { useRouter } from "next/navigation"
import { modals } from "@mantine/modals"
import { notifications } from "@mantine/notifications"
import { Radiko } from "@/lib/types/radiko"
import { deleteRadiko } from "@/lib/api/radiko"
import DeleteButton from "@/app/_components/buttons/delete-button"

export default function RadikoDeleteButton(props: {
  radiko: Radiko,
}) {
  const { radiko } = props
  const router = useRouter()

  const openDeleteModal = () => {
    modals.openConfirmModal({
      title: 'Confirm',
      centered: true,
      withCloseButton: false,
      children: `'${radiko.title}'を削除しますか？`,
      labels: { confirm: 'DELETE', cancel: 'CANCEL' },
      confirmProps: { color: 'red' },
      onCancel: () => notifications.show({ title: 'Cancelled', message: 'キャンセルされました' }),
      onConfirm: async () => {
        deleteRadiko(radiko.id).then(() => {
          notifications.show({ title: 'Success', message: `'${radiko.title}'を削除しました` })
          router.refresh()
        })
      }
    })
  }

  return (
    <DeleteButton onClick={openDeleteModal} />
  )
}