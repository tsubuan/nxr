'use client'
import { useRouter } from "next/navigation"
import { ComboboxData } from "@mantine/core"
import { Template, TemplateProps } from "@/lib/types/template"
import { updateTemplate } from "@/lib/api/template"
import { StationOptionsContext } from "@/lib/context/station-options-context"
import TemplateForm from "./template-form"

export default function TemplateEditForm(props: {
  template: Template,
  stationOptions: ComboboxData,
}) {
  const template = props.template
  const router = useRouter()

  const initialValues = {
    id: template.id,
    code: template.code,
    stationCode: template.stationCode,
    title: template.title,
    titlePattern: template.titlePattern,
    artists: template.artists,
    dayOfWeek: template.dayOfWeek,
    startTime: template.startTime,
    artwork: template.artwork,
    autoImport: template.autoImport,
  }

  const onSubmit = async (edited: TemplateProps) => {
    updateTemplate(edited).then(() => {
      router.back()
    })
  }

  return (
    <StationOptionsContext value={props.stationOptions}>
      <TemplateForm
        initialValues={initialValues}
        submitLabel="UPDATE"
        onSubmit={onSubmit}
      />
    </StationOptionsContext>
  )
}