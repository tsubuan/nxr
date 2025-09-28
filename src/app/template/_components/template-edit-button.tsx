import EditButton from "@/app/_components/buttons/edit-button"
import { Template } from "@/lib/types/template"

export default function TemplateEditButton(props: {
  template: Template,
}) {
  const { id } = props.template

  return (
    <EditButton href={`/template/${id}/edit`} />
  )
}