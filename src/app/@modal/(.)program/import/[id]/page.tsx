import CommonModal from "@/app/_components/common-modal"
import ProgramImportPage from "@/app/program/import/[id]/page"

export default async function ProgramImportModal(props: {
  params: Promise<{ id: number }>
}) {
  return (
    <CommonModal title="Import Program">
      <ProgramImportPage {...props} />
    </CommonModal>
  )
} 