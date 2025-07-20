import { useLocalStorage } from "@mantine/hooks"
import { Radiko } from "@/lib/types/radiko"
import dayjs from "dayjs"

const useRadikoFilter = () => {
  const [dates, setDates] = useLocalStorage<[string|null, string|null]>({
    key: 'filter-dates',
    defaultValue: [null, null]
  })
  const [station, setStation] = useLocalStorage<string | null>({
    key: 'filter-station',
    defaultValue: null,
  })
  const [keyword, setKeyword] = useLocalStorage<string | null>({
    key: 'filter-keyword',
    defaultValue: null
  })

  const filter = (radiko: Radiko) => {
    const dateFrom = dayjs(dates[0])
    const dateTo = dayjs(dates[1])
    const radiodate = dayjs(radiko.radioDate, 'YYYY-MM-DD')
    if (dateFrom && radiodate.isBefore(dateFrom)) {
      return false
    }
    if (dateTo && radiodate.isAfter(dateTo)) {
      return false
    }
    if (station && station !== radiko.stationCode) {
      return false
    }
    if (keyword 
        && !radiko.title.includes(keyword)
        && !radiko.artists.includes(keyword)
        && !radiko.description?.includes(keyword)) {
          return false
        }
    return true
  }

  return {
    conds: {
      dates,
      setDates,
      station,
      setStation,
      keyword,
      setKeyword,
    },
    filter,
  }
}

export default useRadikoFilter