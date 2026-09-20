"use server"

import type { ScheduleSingleEventData, ScheduleViewLevel } from "@mantine/schedule"
import dayjs, { type Dayjs } from "dayjs"
import isoWeek from "dayjs/plugin/isoWeek"
import { api } from "./api"

dayjs.extend(isoWeek)

function getDateRange(view: ScheduleViewLevel, date: Dayjs) {
  if (view === "week") {
    return { from: date.startOf("isoWeek").format("YYYY-MM-DD"), to: date.endOf("isoWeek").format("YYYY-MM-DD") }
  } else if (view === "day") {
    return { from: date.add(-1, "day").format("YYYY-MM-DD"), to: date.format("YYYY-MM-DD") }
  } else {
    return { from: date.startOf(view).format("YYYY-MM-DD"), to: date.endOf(view).format("YYYY-MM-DD") }
  }
}

export const getScheduleEvents = async (view: ScheduleViewLevel, date: string) => {
  const { from, to } = getDateRange(view, dayjs(date))
  const events = await api(`program/schedule/${from}/${to}`)
    .then((res) => res.json())
    .catch((err) => {
      console.log(err)
      return []
    })
  return events as ScheduleSingleEventData[]
}
