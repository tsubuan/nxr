'use client'
import { useRouter } from "next/navigation"
import { ComboboxData } from "@mantine/core"
import { notifications } from "@mantine/notifications"
import { createTemplate } from "@/lib/api/template"
import { Radiko } from "@/lib/types/radiko"
import { TemplateProps } from "@/lib/types/template"
import { DayOfWeeks } from "@/lib/types/template"
import TemplateForm from "@/app/template/_components/template-form"
import dayjs from "dayjs"
import { StationOptionsContext } from "@/lib/context/station-options-context"

export default function RadikoCreateTemplateForm(props: {
  radiko: Radiko,
  stationOptions: ComboboxData,
}) {
  const { radiko } = props
  const router = useRouter()

  const initialValues: TemplateProps = {
      id: 0,
      code: radiko.templateCode || '',
      stationCode: radiko.stationCode,
      title: radiko.title,
      artists: radiko.artists,
      artwork: radiko.artwork,
      dayOfWeek: DayOfWeeks[dayjs(radiko.dateTime).day()],
      startTime: dayjs(radiko.dateTime).format('HH:mm'),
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