'use client'
import Link from "next/link"
import { ActionIcon } from "@mantine/core"
import { IconCirclePlus } from "@tabler/icons-react"

export default function ChannelAddButton() {
  return (
    <ActionIcon
      component={Link}
      variant={'light'}
      color={'gray'}
      radius={'lg'}
      size={320}
      href={'/channel/create'}
    >
      <IconCirclePlus size={300}/>
    </ActionIcon>
  )
}