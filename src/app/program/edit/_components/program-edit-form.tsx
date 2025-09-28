'use client'
import { useRouter } from "next/navigation"
import { ComboboxData } from "@mantine/core"
import { notifications } from "@mantine/notifications"
import { Program, ProgramProps } from "@/lib/types/program"
import { updateProgram } from "@/lib/api/program"
import { StationOptionsContext } from "@/lib/context/station-options-context"
import ProgramForm from "./program-form"

export default function ProgramEditForm(props: {
  program: Program,
  stationOptions: ComboboxData,
}) {
  const program = props.program
  const router = useRouter()

  const initialValues = {
    id: program.id,
    code: program.code,
    stationCode: program.stationCode,
    title: program.title,
    artists: program.artists,
    artwork: program.artwork,
    dateTime: program.dateTime,
    duration: program.duration,
    description: program.description,
    info: program.info,
    tags: program.tags,
    downloaded: program.downloaded,
  }

  const onSubmit = async (edited: ProgramProps) => {
    updateProgram(edited).then((res) => {
      if (res.success) {
        router.back()
        notifications.show({
          title: 'Success',
          message: `更新しました: ${edited.title}`
        })
      } else {
        notifications.show({
          color: 'red',
          title: 'Error',
          message: res.message,
        })
      }
    })
  }
  
  return (
    <StationOptionsContext value={props.stationOptions}>
      <ProgramForm
        initialValues={initialValues}
        submitLabel="UPDATE"
        onSubmit={onSubmit}
      />
    </StationOptionsContext>
  )
}