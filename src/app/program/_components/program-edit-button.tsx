import EditButton from "@/app/_components/buttons/edit-button"
import type { Program } from "@/lib/types/program"

export default function ProgramEditButton(props: { program: Program }) {
  const { id } = props.program

  return <EditButton href={`/program/edit/${id}`} />
}
