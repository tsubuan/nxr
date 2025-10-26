import { Button } from "@mantine/core"
import { Template } from "@/lib/types/template"
import TemplateEditButton from "./template-edit-button"
import TempalteDeleteButton from "./template-delete-button"
import CommonCardWithEditButtons from "@/app/_components/common-card-with-edit-buttons"
import Link from "next/link"

export default function TemplateCard(props: {
  template: Template,
}) {
  const template = props.template

  return (
    <CommonCardWithEditButtons
      title={template.title}
      stationCode={template.stationCode}
      stationName={template.stationName}
      artwork={template.artwork}
      height={130}
      editButton={<TemplateEditButton {...props} />}
      deleteButton={<TempalteDeleteButton {...props} />}
    >
      <Button
        component={Link}
        color="lime"
        size={'xs'}
        radius={'sm'}
        href={`/template/${template.id}`}
        fullWidth
      >
        {template.code}
      </Button>
    </CommonCardWithEditButtons>
  )
}