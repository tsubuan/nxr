import CommonModal from "@/app/_components/common-modal"
import ProgramEditPage from "@/app/program/edit/[id]/page"

export default async function ProgramEdit(props: {
  params: Promise<{ id: number }>
}) {
  return (
    <CommonModal title="Edit Program">
      <ProgramEditPage {...props} />
    </CommonModal>
  )
}