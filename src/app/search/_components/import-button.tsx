'use client'
import { startTransition, useActionState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@mantine/core"
import { IconDownload } from "@tabler/icons-react"
import { importSingleProgram } from "@/lib/api/program"
import { notifications } from "@mantine/notifications"
import dayjs from "dayjs"

export default function ImportButton(props: {
  stationCode: string,
  dateTime: string,
}) {
  const { stationCode, dateTime } = props
  const datetime = dayjs(dateTime).format('YYYYMMDDHHmmss')
  const router = useRouter()

  const importProgram = async () => {
    const res = await importSingleProgram(stationCode, datetime)
    if (res.success) {
      router.refresh()
      return true
    } else {
      notifications.show({
        color: 'red',
        title: 'Error',
        message: res.message,
      })
      return false
    }
  }

  const [status, action, isPending] = useActionState(importProgram, false)

  return (
      <Button
        onClick={() => startTransition(action)}
        radius="md"
        size="md"
        leftSection={<IconDownload size={16} />}
        loading={isPending}
      >
        {!status ?  'Import Program' : 'Importing...'}
      </Button>
  )
}