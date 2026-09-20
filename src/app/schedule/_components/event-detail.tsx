import { Stack, Text } from "@mantine/core"
import type { ScheduleEventData, ScheduleResourceData } from "@mantine/schedule"
import dayjs from "dayjs"

interface EventDetailsProps {
  event: ScheduleEventData
  resources?: ScheduleResourceData[]
}

export default function EventDetails({ event }: EventDetailsProps) {
  const artists = Array.isArray(event.payload?.artists) ? event.payload.artists.join(" ") : event.payload?.artists

  return (
    <Stack gap={"xs"}>
      <Text fw={600} size="sm">
        {event.title}
      </Text>

      <Text size="xs" c={"dimmed"}>
        {dayjs(event.start).format("YYYY/MM/DD HH:mm")} - {dayjs(event.end).format("HH:mm")}
      </Text>

      <Text size="xs" c={"dimmed"}>
        {event.title}
      </Text>

      {artists && (
        <Text size="xs" c={"dimmed"}>
          {artists}
        </Text>
      )}

      {event.payload?.description && (
        <Text size="xs" c={"dimmed"}>
          {event.payload.description}
        </Text>
      )}
    </Stack>
  )
}
