import { useLocalStorage } from "@mantine/hooks"
import { Program } from "@/lib/types/program"
import dayjs from "dayjs"

export default function useProgramFilter() {
  const [dates, setDates] = useLocalStorage<[string|null, string|null]>({
    key: 'filter-dates',
    defaultValue: [null, null]
  })
  const [station, setStation] = useLocalStorage<string | null>({
    key: 'filter-station',
    defaultValue: null,
  })

  const filter = (program: Program) => {
    const dateFrom = dayjs(dates[0])
    const dateTo = dayjs(dates[1])
    const radiodate = dayjs(program.radioDate, 'YYYY-MM-DD')
    if (dateFrom && radiodate.isBefore(dateFrom)) {
      return false
    }
    if (dateTo && radiodate.isAfter(dateTo)) {
      return false
    }
    if (station && station !== program.stationCode) {
      return false
    }
    return true
  }

  return {
    dates,
    setDates,
    station,
    setStation,
    filter,
  }
}