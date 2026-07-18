"use client"
import { ActionIcon } from "@mantine/core"
import { IconCirclePlus } from "@tabler/icons-react"
import Link from "next/link"

export default function ChannelAddButton() {
  return (
    <ActionIcon component={Link} variant={"light"} color={"gray"} radius={"lg"} size={320} href={"/channel/create"}>
      <IconCirclePlus size={300} />
    </ActionIcon>
  )
}
