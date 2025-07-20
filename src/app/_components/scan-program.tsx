'use client'

import { ActionIcon } from "@mantine/core"
import { IconDeviceImacSearch } from "@tabler/icons-react"
import { scanProgram } from "@/lib/api/program"

export default function ScanProgram() {
  const doScan = async () => scanProgram()

  return (
    <ActionIcon variant="default" onClick={doScan}>
      <IconDeviceImacSearch />
    </ActionIcon>
  )
}