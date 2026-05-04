import { useRouter } from "next/navigation"
import { ActionIcon, Text } from "@mantine/core"
import { modals } from "@mantine/modals"
import { IconTrash } from "@tabler/icons-react"
import { deleteUnit } from "@/lib/api/artist"

export default function UnitDeleteButton(props: {
  id: number,
  name: string,
  disabled: boolean,
}) {
  const router = useRouter()

  const onConfirm = async (id: number) => {
    deleteUnit(id).then(() => {
      router.push('/unit', { scroll: false })
    })
  }

  const openDeleteModal = () => {
    modals.openConfirmModal({
      title: 'Delete Unit',
      centered: true,
      children: (
        <Text size="md">
          {props.name} を削除しますか？
        </Text>
      ),
      labels: { confirm: 'Delete', cancel: 'Cancel' },
      confirmProps: { color: 'red' },
      onConfirm: () => onConfirm(props.id),
    })
  }

  return (
    <ActionIcon
      variant={'subtle'}
      color={'red'}
      onClick={openDeleteModal}
      disabled={props.disabled}
    >
      <IconTrash />
    </ActionIcon>
  )
}