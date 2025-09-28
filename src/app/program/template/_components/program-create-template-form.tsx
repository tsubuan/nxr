'use client'
import { useRouter } from "next/navigation"
import { ComboboxData } from "@mantine/core"
import { notifications } from "@mantine/notifications"
import { createTemplate } from "@/lib/api/template"
import { Program } from "@/lib/types/program"
import { TemplateProps } from "@/lib/types/template"
import { DayOfWeeks } from "@/lib/types/template"
import dayjs from "dayjs"
import { StationOptionsContext } from "@/lib/context/station-options-context"
import TemplateForm from "@/app/template/[id]/edit/_components/template-form"

export default function ProgramCreateTemplateForm(props: {
  program: Program,
  stationOptions: ComboboxData,
}) {
  const { program } = props
  const router = useRouter()

  const initialValues: TemplateProps = {
      id: 0,
      code: '',
      stationCode: program.stationCode,
      title: program.title,
      titlePattern: program.title,
      artists: program.artists,
      artwork: program.artwork,
      dayOfWeek: DayOfWeeks[dayjs(program.dateTime).day()],
      startTime: dayjs(program.dateTime).format('HH:mm'),
      autoImport: false,
  }

    const onSubmit = async (template: TemplateProps) => {
      createTemplate(template).then((res) => {
        if (res.success) {
          notifications.show({
            title: 'Success',
            message: `作成しました: ${template.title}`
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
        <TemplateForm
          initialValues={initialValues}
          submitLabel="CREATE"
          onSubmit={onSubmit}
        />
      </StationOptionsContext>
    )
}