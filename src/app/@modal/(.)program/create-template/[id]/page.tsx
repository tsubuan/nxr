import CommonModal from "@/app/_components/common-modal"
import ProgramCreateTemplatePage from "@/app/program/template/[id]/page"

export default async function CreateTemplateModal(props: {
  params: Promise<{ id: number }>
}) {
  return (
    <CommonModal title="Create Template">
      <ProgramCreateTemplatePage {...props} />
    </CommonModal>
  )
}