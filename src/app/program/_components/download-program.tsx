'use client'
import Link from "next/link"
import { ActionIcon } from "@mantine/core"
import { IconWorldDownload } from "@tabler/icons-react"

export default function DownloadProgram() {
  return (
    <ActionIcon
      component={Link}
      variant="default"
      href="/program/fetch"
    >
      <IconWorldDownload />
    </ActionIcon>
  )
}