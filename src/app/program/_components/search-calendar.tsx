import { MiniCalendar } from "@mantine/dates"
import { parseAsString, useQueryStates } from "nuqs"

export default function SearchCalendar() {
  const [{ fromDate, toDate }, setDates] = useQueryStates({
    fromDate: parseAsString,
    toDate: parseAsString,
  }, {
    urlKeys: {
      fromDate: 'fd',
      toDate: 'td'
    }
  })

  const setDate = (date: string) => {
    const selectedDate = date === fromDate ? null : date
    setDates({
      fromDate: selectedDate,
      toDate: selectedDate,
    }, { shallow: false})
  }

  return (
    <MiniCalendar value={fromDate || undefined} onChange={setDate} mx="auto" mb="md" />
  )
}