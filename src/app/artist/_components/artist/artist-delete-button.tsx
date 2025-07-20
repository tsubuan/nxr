'use client'
import { ActionIcon, Text } from "@mantine/core"
import { IconTrash } from "@tabler/icons-react"
import { Artist } from "@/lib/types/artist"
import { modals } from "@mantine/modals"
import { deleteArtist } from "@/lib/api/artist"
import { useRouter } from "next/navigation"

export default function ArtistDeleteButton({
  artist,
}: {
  artist: Artist,
}) {
  const router = useRouter()

  const onConfirm = async (id: number) => {
    deleteArtist(id).then(() => {
      router.push('/artist', { scroll: false })
    })
  }

  const openDeleteModal = () => {
    modals.openConfirmModal({
      title: 'Delete artist',
      centered: true,
      children: (
        <Text size="md">
          アーティスト「{artist.name}」を削除しますか？
        </Text>
      ),
      labels: { confirm: 'Delete', cancel: 'Cancel' },
      confirmProps: { color: 'red' },
      onConfirm: () => onConfirm(artist.id),
    })
  }

  return (
    <ActionIcon variant={'subtle'} color={'red'} onClick={openDeleteModal}>
      <IconTrash />
    </ActionIcon>
  )
}