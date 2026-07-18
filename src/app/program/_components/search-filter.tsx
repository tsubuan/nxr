import { Flex, Group } from "@mantine/core"
import SearchCalendar from "./search-calendar"
import SearchFilterButton from "./search-filter-button"
import SearchKeyword from "./search-keyword"
import SearchScheduled from "./search-scheduled"
import SearchStation from "./search-station"

export default function SearchFilter() {
  return (
    <Flex justify={"flex-start"} align={"center"} gap={"md"} px={"xs"}>
      <Group visibleFrom={"sm"}>
        <SearchCalendar />
        <SearchStation />
        <SearchKeyword />
        <SearchScheduled />
      </Group>
      <SearchFilterButton hiddenFrom={"sm"} />
    </Flex>
  )
}
