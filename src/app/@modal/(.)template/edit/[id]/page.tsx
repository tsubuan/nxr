import TemplateEditContainer from "@/app/template/_containers/template-edit/container"
import CommonModal from "@/app/_components/common-modal"

export default async function TemplateEdit(props: {
  params: Promise<{ id: number }>,
}) {
  return (
    <CommonModal title="Edit Template">
      <TemplateEditContainer {...props} />
    </CommonModal>
  )
}