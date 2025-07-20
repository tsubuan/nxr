'use client'
import Link from "next/link"
import { ActionIcon } from "@mantine/core"
import { IconPencil } from "@tabler/icons-react"
import { Unit } from "@/lib/types/artist"

export default function UnitEditButton(props: {
  unit: Unit,
}) {
  const { id } = props.unit

  return (
    <ActionIcon
      component={Link}
      variant={'subtle'}
      color={'teal'}
      href={`/artist/edit-unit/${id}`}
    >
      <IconPencil/>
    </ActionIcon>
  )
}