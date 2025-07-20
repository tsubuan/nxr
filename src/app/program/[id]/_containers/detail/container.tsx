import { fetchProgram } from "@/lib/api/program"
import ProgramDetail from "../../_components/program-detail"

export default async function ProgramDetailContainer({
  id,
}: {
  id: number,
}) {
  const program = await fetchProgram(id)
  return <ProgramDetail program={program} />
}