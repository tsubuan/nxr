"use client"
import { HoverCard, UnstyledButton } from "@mantine/core"
import { Schedule, type ScheduleSingleEventData, type ScheduleViewLevel } from "@mantine/schedule"
import dayjs from "dayjs"
import { useEffect, useState } from "react"
import { getScheduleEvents } from "@/lib/api/schedule"
import EventDetails from "./event-detail"

export default function ScheduleView({ initialView }: { initialView: ScheduleViewLevel }) {
  const [view, setView] = useState(initialView)
  const [date, setDate] = useState(dayjs().format("YYYY-MM-DD"))
  const [events, setEvents] = useState<ScheduleSingleEventData[]>([])

  useEffect(() => {
    const fetchEventData = async () => {
      const data = await getScheduleEvents(view, date)
      if (data) setEvents(data)
    }
    fetchEventData()
  }, [view, date])

  return (
    <Schedule
      layout="responsive"
      locale="ja"
      view={view}
      onViewChange={setView}
      date={date}
      onDateChange={setDate}
      events={events}
      weekViewProps={{
        withAllDaySlots: false,
        withWeekNumber: false,
        highlightToday: true,
        renderEvent: (event, props) => (
          <HoverCard width={240} closeDelay={0} transitionProps={{ duration: 0 }}>
            <HoverCard.Target>
              <UnstyledButton {...props} />
            </HoverCard.Target>
            <HoverCard.Dropdown>
              <EventDetails event={event} />
            </HoverCard.Dropdown>
          </HoverCard>
        ),
        eventOverlapMode: "cascade",
      }}
      monthViewProps={{
        renderEvent: (event, props) => (
          <HoverCard width={240} closeDelay={0} transitionProps={{ duration: 0 }}>
            <HoverCard.Target>
              <UnstyledButton {...props} />
            </HoverCard.Target>
            <HoverCard.Dropdown>
              <EventDetails event={event} />
            </HoverCard.Dropdown>
          </HoverCard>
        )
      }}
      dayViewProps={{
        withAllDaySlot: false,
      }}
    />
  )
}
