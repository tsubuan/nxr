import { MiniCalendar } from "@mantine/dates"
import dayjs from "dayjs"
import { parseAsString, useQueryStates } from "nuqs"

export default function SearchCalendar() {
  const [{ fromDate }, setDates] = useQueryStates(
    { fromDate: parseAsString, toDate: parseAsString },
    { urlKeys: { fromDate: "fd", toDate: "td" } },
  )
  const defaultDate = dayjs(fromDate || undefined).startOf('isoWeek').format('YYYY-MM-DD')
  const setDate = (date: string) => {
    const selectedDate = date === fromDate ? null : date
    setDates({ fromDate: selectedDate, toDate: selectedDate }, { shallow: false })
  }

  return <MiniCalendar value={fromDate || undefined} defaultDate={defaultDate} onChange={setDate} mx="auto" mb="md" />
}
