import ProgramEditContainer from "@/app/program/_containers/program-edit/container"
import CommonModal from "@/app/_components/common-modal"

export default async function ProgramEdit(props: {
  params: Promise<{ id: number }>
}) {
  return (
    <CommonModal title="Edit Program">
      <ProgramEditContainer {...props} />
    </CommonModal>
  )
}