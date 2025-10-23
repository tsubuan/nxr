import { ButtonGroup } from "@mantine/core"
import { Program } from "@/lib/types/program"
import ProgramEditButton from "./program-edit-button"
import ProgramDeleteButton from "./program-delete-button"
import ProgramImportMenuButton from "./program-import-menu"
import ProgramDetailButton from "./program-detail-button"
import CommonCardWithEditButtons from "@/app/_components/common-card-with-edit-buttons"

export default function ProgramCard(props: {
  program: Program,
}) {
  const program = props.program

  return (
    <CommonCardWithEditButtons
      title={program.title}
      stationCode={program.stationCode}
      stationName={program.stationName}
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
      <ButtonGroup>
        <ProgramImportMenuButton {...props} />
        <ProgramDetailButton {...props} />
      </ButtonGroup>
    </CommonCardWithEditButtons>
  )
}