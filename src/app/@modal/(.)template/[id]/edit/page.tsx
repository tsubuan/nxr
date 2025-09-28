import CommonModal from "@/app/_components/common-modal"
import TemplateEditPage from "@/app/template/[id]/edit/page"

export default async function TemplateEdit(props: {
  params: Promise<{ id: number }>,
}) {
  return (
    <CommonModal title="Edit Template">
      <TemplateEditPage {...props} />
    </CommonModal>
  )
}