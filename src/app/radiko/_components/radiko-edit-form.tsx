'use client'
import { useRouter } from "next/navigation"
import { ComboboxData } from "@mantine/core"
import { notifications } from "@mantine/notifications"
import { Radiko, RadikoProps } from "@/lib/types/radiko"
import { updateRadiko } from "@/lib/api/radiko"
import RadikoForm from "./radiko-form"
import { StationOptionsContext } from "@/lib/context/station-options-context"
import { stationOptions } from "@/lib/stations"

export default function RadikoEditForm(props: {
  radiko: Radiko,
  stationOptions: ComboboxData,
}) {
  const { radiko } = props
  const router = useRouter()
  
  const initialValues = {
    id: radiko.id,
    title: radiko.title,
    artists: radiko.artists,
    stationCode: radiko.stationCode,
    dateTime: radiko.dateTime,
    duration: radiko.duration,
    url: radiko.url || '',
    description: radiko.description || '',
    info: radiko.info || '',
    artwork: radiko.artwork || '',
    tags: radiko.tags || [],
  }

  const onSubmit = async (edited: RadikoProps) => {
    updateRadiko(edited).then((res) => {
      if (res.success) {
        router.back()
      } else {
        notifications.show({
          title: 'Error',
          color: 'red',
          message: res.message,
        })
      }
    })
  }

  return (
    <StationOptionsContext value={stationOptions}>
      <RadikoForm
        initialValues={initialValues}
        onSubmit={onSubmit}
        onCancel={router.back}
      />
    </StationOptionsContext>
  )
}