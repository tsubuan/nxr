import CommonModal from "@/app/_components/common-modal"
import RadikoEditContainer from "@/app/radiko/_containers/radiko-edit/container"

export default async function RadikoEditModal(props: {
  params: Promise<{ id: number }>
}) {
  return (
    <CommonModal title="Edit Radiko">
      <RadikoEditContainer {...props} />
    </CommonModal>
  )
}