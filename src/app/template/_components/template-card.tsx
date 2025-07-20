import { Template } from "@/lib/types/template"
import CommonCard from "@/app/_components/common-card"
import TemplateEditButton from "./template-edit-button"
import TempalteDeleteButton from "./template-delete-button"

export default function TemplateCard(props: {
  template: Template,
}) {
  const template = props.template

  return (
    <CommonCard
      title={template.title}
      stationCode={template.stationCode}
      artwork={template.artwork}
      height={130}
      editButton={<TemplateEditButton {...props} />}
      deleteButton={<TempalteDeleteButton {...props} />}
    />
  )
}