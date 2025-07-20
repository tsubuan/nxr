import CommonModal from "@/app/_components/common-modal"
import RadikoCreateProgramContainer from "@/app/radiko/_containers/radiko-create-program/container"

export default async function RadikoCreateProgramModal(props: {
  params: Promise<{ id: number }>
}) {
  return (
    <CommonModal title="Create Program">
      <RadikoCreateProgramContainer {...props} />
    </CommonModal>
  )
}