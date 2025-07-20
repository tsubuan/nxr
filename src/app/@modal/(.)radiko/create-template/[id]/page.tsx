import CommonModal from "@/app/_components/common-modal"
import RadikoCreateTemplateContainer from "@/app/radiko/_containers/radiko-create-template/container"

export default async function RadikoCreateTemplateModal(props: {
  params: Promise<{ id: number }>
}) {
  return (
    <CommonModal title="Create Template">
      <RadikoCreateTemplateContainer {...props} />
    </CommonModal>
  )
}