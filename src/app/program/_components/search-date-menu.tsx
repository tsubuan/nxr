import { ActionIcon, Menu } from "@mantine/core"
import { IconCalendarStats } from "@tabler/icons-react"
import { parseAsString, useQueryStates } from "nuqs"
import dayjs, { Dayjs } from "dayjs"
import { start } from "repl"

export default function SearchDateMenu() {
  const [{ fromDate, toDate }, setDates] = useQueryStates({
    fromDate: parseAsString,
    toDate: parseAsString,
  }, {
    urlKeys: {
      fromDate: 'fd',
      toDate: 'td'
    }
  })

  const setRange = (from: Dayjs, to: Dayjs) => {
    const fd = from.format('YYYYMMDD')
    const td = to.format('YYYYMMDD')
    setDates({ fromDate: fd, toDate: td }, { shallow: false })
  }

  const today = dayjs().subtract(5, 'hours')
  const startOfWeek = dayjs().day() === 0 ? today.subtract(6, 'd') : today.startOf('w').add(1, 'd')

  return (
    <Menu transitionProps={{ transition: 'pop' }} position="bottom-end" withinPortal>
      <Menu.Target>
        <ActionIcon variant="default" size={36} radius="md">
          <IconCalendarStats size={20} />
        </ActionIcon>
      </Menu.Target>
      <Menu.Dropdown>
        <Menu.Item onClick={() => {setRange(today, today)}}>
          Today
        </Menu.Item>
        <Menu.Item onClick={() => {setRange(today.subtract(1, 'd'), today.subtract(1, 'd'))}}>
          Yesterday
        </Menu.Item>
        <Menu.Item onClick={() => {setRange(today.add(1, 'd'), today.add(1, 'd'))}}>
          Tomorrow
        </Menu.Item>
        <Menu.Divider />
        <Menu.Item onClick={() => {setRange(startOfWeek, startOfWeek.add(6, 'd'))}}>
          This Week
        </Menu.Item>
        <Menu.Item onClick={() => {setRange(startOfWeek.subtract(1, 'w'), startOfWeek.subtract(1, 'd'))}}>
          Last Week
        </Menu.Item>
        <Menu.Item onClick={() => {setRange(startOfWeek.add(1, 'w'), startOfWeek.add(6, 'd').add(1, 'w'))}}>
          Next Week
        </Menu.Item>
      </Menu.Dropdown>
    </Menu>
  )
}