import { modals } from "@mantine/modals"
import { notifications } from "@mantine/notifications"
import { useRouter } from "next/navigation"
import DeleteButton from "@/app/_components/buttons/delete-button"
import { deleteTemplate } from "@/lib/api/template"
import type { Template } from "@/lib/types/template"
import "@mantine/notifications/styles.css"

export default function TempalteDeleteButton(props: { template: Template }) {
  const { template } = props
  const router = useRouter()

  const openDeleteModal = () => {
    modals.openConfirmModal({
      title: "Confirm",
      centered: true,
      withCloseButton: false,
      children: `'${template.title}' を削除しますか？`,
      labels: { confirm: "DELETE", cancel: "CANCEL" },
      confirmProps: { color: "red" },
      onCancel: () => {
        notifications.show({ title: "Cancelled", message: "キャンセルされました" })
      },
      onConfirm: async () => {
        deleteTemplate(template.id).then(() => {
          notifications.show({ title: "Success", message: "Template deleted." })
          router.refresh()
        })
      },
    })
  }

  return <DeleteButton onClick={openDeleteModal} />
}
