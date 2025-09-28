import Link from "next/link"
import { Button } from "@mantine/core"
import { Program } from "@/lib/types/program"

export default function ProgramDetailButon(props: {
  program: Program,
}) {
  const { id, code } = props.program
  
  return (
    <Button
      component={Link}
      size="compact-md"
      color='lime'
      href={`/program/detail/${id}`}
      style={{ minWidth: 100 }}
    >
      {code || '...'}
    </Button>
  )
}