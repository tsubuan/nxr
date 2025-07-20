import Link from "next/link"
import { Button } from "@mantine/core"
import { IconInfoCircle, IconPlayerPlay } from "@tabler/icons-react"
import { Program } from "@/lib/types/program"
import CommonCard from "@/app/_components/common-card"
import ProgramEditButton from "./program-edit-button"
import ProgramDeleteButton from "./program-delete-button"

export default function ProgramCard(props: {
  program: Program,
}) {
  const program = props.program

  return (
    <CommonCard
      title={program.title}
      stationCode={program.stationCode}
      artwork={program.artwork}
      dateTime={program.dateTime}
      duration={program.duration}
      artists={program.artists}
      info={program.info}
      description={program.description}
      height={240}
      editButton={<ProgramEditButton {...props} />}
      deleteButton={<ProgramDeleteButton {...props} />}
    >
      <Button
        component={Link}
        size="compact-md"
        leftSection={program.length>0 ? <IconPlayerPlay /> : <IconInfoCircle />}
        color={program.length>0 ? 'teal' : 'lime'}
        href={`/program/${program.id}`}
      >
        {program.code}
      </Button>
    </CommonCard>
  )
}