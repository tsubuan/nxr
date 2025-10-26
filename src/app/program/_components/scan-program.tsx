'use client'
import { useRouter } from "next/navigation"
import { ActionIcon } from "@mantine/core"
import { notifications } from "@mantine/notifications"
import { IconDeviceImacSearch } from "@tabler/icons-react"
import { scanProgram } from "@/lib/api/program"
import { startTransition } from "react"

export default function ScanProgram() {
  const router = useRouter()
  
  const doScan = async () => {
    await scanProgram().then((res) => {
      if (res.success) {
        router.refresh()
        notifications.show({
          title: "Success",
          message: res.message || "Program scanned successfully",
          color: "green"
        })
      } else {
        notifications.show({
          title: "Error",
          message: res.message || "Failed to scan program",
          color: "red"
        })
      }
    })
  }

  return (
    <ActionIcon variant="default" onClick={() => startTransition(doScan)}>
      <IconDeviceImacSearch />
    </ActionIcon>
  )
}