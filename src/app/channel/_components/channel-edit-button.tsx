'use client'
import Link from "next/link"
import { ActionIcon } from "@mantine/core"
import { IconPencil } from "@tabler/icons-react"
import { Channel } from "@/lib/types/channel"

export default function ChannelEditButton(props: {
  channel: Channel,
}) {
  const { id } = props.channel

  return (
    <ActionIcon component={Link} href={`/channel/edit/${id}`}>
      <IconPencil size={16} />
    </ActionIcon>
  )
}