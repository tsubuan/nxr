import { Container } from "@mantine/core"
import ScheduleView from "./_components/schedule-view"

export default function SchedulePage() {
  return (
    <Container fluid>
      <ScheduleView initialView="week" />
    </Container>
  )
}
