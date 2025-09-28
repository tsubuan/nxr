import { notFound } from "next/navigation"
import { Container } from "@mantine/core"
import { fetchProgram } from "@/lib/api/program"
import ProgramImportForm from "../_components/program-import-form"

export default async function ProgramImportPage(props: {
  params: Promise<{ id: number }>
}) {
  const { id } = await props.params
  const program = await fetchProgram(id)

  if (!program) {
    notFound()
  }

  return (
    <Container size={'sm'}>
      <ProgramImportForm program={program} />
    </Container>
  )
}