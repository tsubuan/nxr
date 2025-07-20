import '@mantine/notifications/styles.css'
import { useRouter } from "next/navigation"
import { modals } from "@mantine/modals"
import { notifications } from "@mantine/notifications"
import { Template } from "@/lib/types/template"
import { deleteTemplate } from "@/lib/api/template"
import DeleteButton from "@/app/_components/buttons/delete-button"

export default function TempalteDeleteButton(props: {
  template: Template,
}) {
  const template = props.template
  const router = useRouter()

  const openDeleteModal = () => {
    modals.openConfirmModal({
      title: 'Confirm',
      centered: true,
      withCloseButton: false,
      children: `'${template.title}' を削除しますか？`,
      labels: { confirm: 'DELETE', cancel: 'CANCEL' },
      confirmProps: { color: 'red' },
      onCancel: () => {
        notifications.show({
          title: 'Cancelled',
          message: 'キャンセルされました',
        })
      },
      onConfirm: async () => {
        deleteTemplate(template.id).then(() => {
          notifications.show({
            title: 'Success',
            message: 'Template deleted.',
          })
          router.refresh()
        })
      }
    })
  }

  return (
    <DeleteButton onClick={openDeleteModal} />
  )
}