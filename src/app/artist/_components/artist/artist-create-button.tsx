'use client'
import Link from "next/link"
import { ActionIcon } from "@mantine/core"
import { IconUserPlus } from "@tabler/icons-react"

export default function ArtistCreateButton() {
  return (
    <ActionIcon
      component={Link}
      variant={'default'}
      color={'indigo'}
      href={'/artist/create-artist'}
    >
      <IconUserPlus />
    </ActionIcon>
  )
}