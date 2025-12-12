import { Flex, Group } from "@mantine/core"
import SearchDate from "./search-date"
import SearchStation from "./search-station"
import SearchKeyword from "./search-keyword"
import SearchDateMenu from "./search-date-menu"
import SearchScheduled from "./search-scheduled"
import SearchFilterButton from "./search-filter-button"

export default function SearchFilter() {
  return (
    <Flex justify={'flex-start'} align={'center'} gap={'md'} px={'xs'}>
      <SearchDateMenu />
      <Group visibleFrom={'sm'}>
        <SearchDate />
        <SearchStation />
        <SearchKeyword />
        <SearchScheduled />
      </Group>
      <SearchFilterButton hiddenFrom={'sm'} />
    </Flex>
  )
}
