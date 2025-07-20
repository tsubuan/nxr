import { useRouter } from "next/navigation"
import { ActionIcon, Text } from "@mantine/core"
import { modals } from "@mantine/modals"
import { IconTrash } from "@tabler/icons-react"
import { Unit } from "@/lib/types/artist"
import { deleteUnit } from "@/lib/api/artist"

export default function UnitDeleteButton({
  unit,
}: {
  unit: Unit,
}) {
  const router = useRouter()

  const onConfirm = async (id: number) => {
    deleteUnit(id).then(() => {
      router.push('/artist', { scroll: false })
    })
  }

  const openDeleteModal = () => {
    modals.openConfirmModal({
      title: 'Delete artist',
      centered: true,
      children: (
        <Text size="md">
          ユニット「{unit.name}」を削除しますか？
        </Text>
      ),
      labels: { confirm: 'Delete', cancel: 'Cancel' },
      confirmProps: { color: 'red' },
      onConfirm: () => onConfirm(unit.id),
    })
  }

  return (
    <ActionIcon variant={'subtle'} color={'red'} onClick={openDeleteModal}>
      <IconTrash />
    </ActionIcon>
  )
}