import { useRouter } from "next/navigation"
import { ActionIcon, Text, Tooltip } from "@mantine/core"
import { modals } from "@mantine/modals"
import { IconTrash } from "@tabler/icons-react"
import { deleteArtist } from "@/lib/api/artist"

export default function ArtistDeleteButton(props: {
  id: number,
  name: string,
  unitCode: string,
}) {
  const router = useRouter()

  const onConfirm = async (id: number) => {
    deleteArtist(id).then(() => {
      router.push(`/unit/${props.unitCode}`, { scroll: false })
    })
  }

  const openDeleteModal = () => {
    modals.openConfirmModal({
      title: 'Delete artist',
      centered: true,
      children: (
        <Text size="md">
          アーティスト「{props.name}」を削除しますか？
        </Text>
      ),
      labels: { confirm: 'Delete', cancel: 'Cancel' },
      confirmProps: { color: 'red' },
      onConfirm: () => onConfirm(props.id),
    })
  }

  return (
    <Tooltip label="Delete Artist">
      <ActionIcon variant={'subtle'} color={'red'} onClick={openDeleteModal}>
        <IconTrash />
      </ActionIcon>
    </Tooltip>
  )
}