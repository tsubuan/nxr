import { CloseButton, Flex, TextInput } from "@mantine/core"
import { DatePickerInput } from "@mantine/dates"
import { IconBuildingBroadcastTower, IconCalendar, IconSearch } from "@tabler/icons-react"
import StationSelect from "@/app/_components/station-select"
import '@mantine/dates/styles.css'
import dayjs from "dayjs"
import { useMediaQuery } from "@mantine/hooks"

type RadikoFilterProps = {
  dates: [string | null, string | null],
  setDates: (dates: [string | null, string | null]) => void,
  station: string | null,
  setStation: (station: string | null) => void,
  keyword: string | null,
  setKeyword: (keyword: string | null) => void,
}

export default function RadikoFilter(props: RadikoFilterProps) {
  const matches = useMediaQuery('(min-width: 60em)')

  return matches ? (
    <Flex justify={'flex-start'} align={'center'} gap={'md'} px={'xs'}>
      <DatePickerInput
        type="range"
        valueFormat="YYYY/MM/DD"
        clearable
        placeholder="Pick dates range"
        value={props.dates}
        minDate={dayjs().subtract(7, 'days').toDate()}
        maxDate={dayjs().add(7, 'days').toDate()}
        onChange={props.setDates}
        leftSection={<IconCalendar />}
        style={{ width: '15em' }}
      />
      <StationSelect
        value={props.station}
        handleSelect={props.setStation}
        leftSection={<IconBuildingBroadcastTower />}
        style={{ width: '16em' }}
      />
      <TextInput
        placeholder="Keyword"
        value={props.keyword || ''}
        onChange={(event) => props.setKeyword(event.currentTarget.value)}
        leftSection={<IconSearch />}
        rightSection={
          <CloseButton
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => props.setKeyword('')}
            style={{ display: props.keyword ? undefined : 'none' }}
          />
        }
        style={{ width: '20em' }}
      />
    </Flex>
  ) : null
}