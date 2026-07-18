import { ButtonGroup, Grid, Group } from "@mantine/core"
import CommonCard from "@/app/_components/common-card"
import type { Program } from "@/lib/types/program"
import ProgramDeleteButton from "./program-delete-button"
import ProgramDetailButton from "./program-detail-button"
import ProgramEditButton from "./program-edit-button"
import ProgramImportMenuButton from "./program-import-menu"

export default function ProgramCard(props: { program: Program }) {
  const { program } = props

  return (
    <CommonCard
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
    >
      <Grid align={"center"} mx={1}>
        <Grid.Col span={"auto"}>
          <ButtonGroup>
            <ProgramImportMenuButton {...props} />
            <ProgramDetailButton {...props} />
          </ButtonGroup>
        </Grid.Col>
        <Grid.Col span={3}>
          <Group justify={"flex-end"} gap={4}>
            <ProgramEditButton {...props} />
            <ProgramDeleteButton {...props} />
          </Group>
        </Grid.Col>
      </Grid>
    </CommonCard>
  )
}
