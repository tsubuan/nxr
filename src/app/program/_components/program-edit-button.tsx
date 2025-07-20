import { Program } from "@/lib/types/program"
import EditButton from "@/app/_components/buttons/edit-button"

export default function ProgramEditButton(props: {
  program: Program,
}) {
  const { id } = props.program

  return (
    <EditButton href={`/program/edit/${id}`} />
  )
}