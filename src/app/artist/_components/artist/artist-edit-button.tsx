'use client'
import Link from "next/link"
import { ActionIcon } from "@mantine/core"
import { IconPencil } from "@tabler/icons-react"
import { Artist } from "@/lib/types/artist"

export default function ArtistEditButton(props: {
  artist: Artist,
}) {
  const { id } = props.artist

  return (
    <ActionIcon
      component={Link}
      variant={'subtle'}
      color={'teal'}
      href={`/artist/edit-artist/${id}`}
    >
      <IconPencil/>
    </ActionIcon>
  )
}