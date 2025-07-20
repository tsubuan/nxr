'use client'

import { reloadChannels } from "@/lib/api/channel"
import { reloadPrograms } from "@/lib/api/program"
import { reloadRadiko } from "@/lib/api/radiko"
import { reloadTemplates } from "@/lib/api/template"
import { ActionIcon } from "@mantine/core"
import { IconReload } from "@tabler/icons-react"

export default function ReloadAll() {
  const refresh = () => {
    reloadRadiko()
    reloadPrograms()
    reloadTemplates()
    reloadChannels()
  }

  return (
    <ActionIcon variant="default" onClick={refresh}>
      <IconReload />
    </ActionIcon>
  )
}