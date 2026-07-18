import { notFound } from "next/navigation"
import CommonModal from "@/app/_components/common-modal"
import ProgramDetail from "@/app/program/detail/[id]/_components/program-detail"
import { fetchProgram } from "@/lib/api/program"

export default async function ProgramDetailModal(props: { params: Promise<{ id: number }> }) {
  const params = await props.params
  const program = await fetchProgram(params.id)

  if (!program) {
    notFound()
  }

  return (
    <CommonModal title="Program Detail">
      <ProgramDetail program={program} />
    </CommonModal>
  )
}
