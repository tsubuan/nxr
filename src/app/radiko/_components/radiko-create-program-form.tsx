'use client'

import { useRouter } from "next/navigation"
import { ComboboxData } from "@mantine/core"
import { Radiko } from "@/lib/types/radiko"
import { ProgramProps } from "@/lib/types/program"
import { createProgram } from "@/lib/api/program"
import { notifications } from "@mantine/notifications"
import { StationOptionsContext } from "@/lib/context/station-options-context"
import ProgramForm from "@/app/program/_components/program-form"

export default function RadikoCreateProgramForm(props: {
  radiko: Radiko,
  stationOptions: ComboboxData,
}) {
  const { radiko } = props
  const router = useRouter()

  const initialValues: ProgramProps = {
    id: 0,
    code: radiko.templateCode || radiko.stationCode,
    stationCode: radiko.stationCode,
    title: radiko.title,
    artists: radiko.performers,
    artwork: radiko.artwork,
    dateTime: radiko.dateTime,
    duration: radiko.duration,
    description: radiko.description,
    info: radiko.info,
    radikoId: radiko.id,
    downloaded: false,
  }

  const onSubmit = async (program: ProgramProps) => {
    createProgram(program).then((res) => {
      if (res.success) {
        notifications.show({
          title: 'Success',
          message: `作成しました: ${program.title}`,
        })
        router.back()
      } else {
        notifications.show({
          color: 'red',
          title: 'Error',
          message: res.message
        })
      }
    })
  }

  return (
    <StationOptionsContext value={props.stationOptions}>
      <ProgramForm
        initialValues={initialValues}
        submitLabel="CREATE"
        onSubmit={onSubmit}
      />
    </StationOptionsContext>
  )
}
