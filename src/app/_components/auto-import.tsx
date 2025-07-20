'use client'

import { autoImport } from "@/lib/api/radiko"
import { ActionIcon } from "@mantine/core"
import { IconFileImport } from "@tabler/icons-react"

export default function AutoImport() {
  const doImport = async () => autoImport()

  return (
    <ActionIcon variant="default" onClick={doImport}>
      <IconFileImport />
    </ActionIcon>
  )
}