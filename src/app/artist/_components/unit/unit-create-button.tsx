'use client'
import Link from "next/link"
import { ActionIcon } from "@mantine/core"
import { IconUsersPlus } from "@tabler/icons-react"

export default function UnitCreateButton() {
  return (
    <ActionIcon
      component={Link}
      variant={'default'}
      color='indigo'
      href={'/artist/create-unit'}
    >
      <IconUsersPlus />
    </ActionIcon>
  )
}