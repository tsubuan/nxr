import { Grid, GridCol, Group } from "@mantine/core"
import CommonCard from "./common-card"

export default function CommonCardWithEditButtons(props: {
  title: string,
  stationCode: string,
  artwork?: string,
  dateTime?: string,
  duration?: number,
  artists?: string[],
  info?: string,
  description?: string,
  height: number,
  children?: React.ReactNode,
  editButton?: React.ReactNode,
  deleteButton?: React.ReactNode,
}) {
  return (
    <CommonCard
      title={props.title}
      stationCode={props.stationCode}
      artwork={props.artwork}
      dateTime={props.dateTime}
      duration={props.duration}
      artists={props.artists}
      info={props.info}
      description={props.description}
      height={props.height}
    >
      <Grid align={'center'} mx={1}>
        <GridCol span={'auto'}>
          {props.children}
        </GridCol>
        <GridCol span={3}>
          <Group justify={'flex-end'} gap={4}>
            {props.editButton}
            {props.deleteButton}
          </Group>
        </GridCol>
      </Grid>
    </CommonCard>
  )
}