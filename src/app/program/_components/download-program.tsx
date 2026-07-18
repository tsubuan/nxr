"use client"
import { ActionIcon } from "@mantine/core"
import { IconWorldDownload } from "@tabler/icons-react"
import Link from "next/link"

export default function DownloadProgram() {
  return (
    <ActionIcon component={Link} variant="default" href="/program/fetch">
      <IconWorldDownload />
    </ActionIcon>
  )
}
