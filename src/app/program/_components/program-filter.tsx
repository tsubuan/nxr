import { Flex } from "@mantine/core"
import { DatePickerInput } from "@mantine/dates"
import { IconBuildingBroadcastTower, IconCalendar } from "@tabler/icons-react"
import StationSelect from "@/app/_components/station-select"
import '@mantine/dates/styles.css'

type ProgramFilterProps = {
  dates: [string | null, string | null],
  station: string | null,
  setDates: (dates: [string | null, string | null]) => void,
  setStation: (station: string | null) => void,
}

export default function ProgramFilter({
  dates,
  setDates,
  station,
  setStation,
}: ProgramFilterProps) {
  return (
    <Flex justify={'flex-start'} align={'center'} gap={'md'} px={'xs'}>
      <DatePickerInput
        type="range"
        valueFormat="YYYY/MM/DD"
        clearable
        placeholder="Pick dates range"
        value={dates}
        onChange={setDates}
        leftSection={<IconCalendar />}
        style={{ width: '15em' }}
      />
      <StationSelect
        value={station}
        handleSelect={setStation}
        leftSection={<IconBuildingBroadcastTower />}
        style={{ width: '16em' }}
      />
    </Flex>
  )
}