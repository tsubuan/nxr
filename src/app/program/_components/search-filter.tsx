import { Flex } from "@mantine/core"
import SearchDate from "./search-date"
import SearchStation from "./search-station"
import SearchKeyword from "./search-keyword"
import SearchDateMenu from "./search-date-menu"

export default function SearchFilter() {
  return (
    <Flex justify={'flex-start'} align={'center'} gap={'md'} px={'xs'}>
      <SearchDateMenu />
      <SearchDate />
      <SearchStation />
      <SearchKeyword />
    </Flex>
  )
}
