import { useRouter } from "next/navigation"
import { modals } from "@mantine/modals"
import { notifications } from "@mantine/notifications"
import { Program } from "@/lib/types/program"
import { deleteProgram } from "@/lib/api/program"
import DeleteButton from "@/app/_components/buttons/delete-button"

export default function ProgramDeleteButton(props: {
  program: Program,
}) {
  const program = props.program
  const router = useRouter()

  const openDeleteModal = () => {
    modals.openConfirmModal({
      title: 'プログラム削除',
      centered: true,
      withCloseButton: false,
      children: `'${program.title}'を削除しますか？`,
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
        deleteProgram(program.id).then(() => {
          notifications.show({
            title: 'Success',
            message: `'${program.title}'を削除しました`
          })
          router.push('/program', { scroll: false })
        })
      }
    })
  }

  return (
    <DeleteButton onClick={openDeleteModal} />
  )
}