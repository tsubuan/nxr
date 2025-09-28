import { DatePickerInput } from "@mantine/dates"
import { IconCalendar } from "@tabler/icons-react"
import { parseAsString, useQueryStates } from "nuqs"
import '@mantine/dates/styles.css'

export default function SearchDate() {
  const [{ fromDate, toDate }, setDates] = useQueryStates({
    fromDate: parseAsString,
    toDate: parseAsString,
  }, {
    urlKeys: {
      fromDate: 'fd',
      toDate: 'td'
    }
  })

  return (
    <DatePickerInput
      type="range"
      valueFormat="YYYY/MM/DD"
      clearable
      placeholder="Pick dates range"
      value={[fromDate, toDate]}
      onChange={(dates) => {
        const [fd, td] = dates || [null, null]
        setDates({
          fromDate: fd ? fd.replaceAll('-', '') : null,
          toDate: td ? td.replaceAll('-', '') : null
        }, { shallow: false})
      }}
      leftSection={<IconCalendar />}
      style={{ width: '17em' }}
    />
  )
}
