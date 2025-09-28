import { Flex } from "@mantine/core"
import SearchDate from "./search-date"
import SearchStation from "./search-station"
import SearchKeyword from "./search-keyword"

export default function SearchFilter() {
  return (
    <Flex justify={'flex-start'} align={'center'} gap={'md'} px={'xs'}>
      <SearchDate />
      <SearchStation />
      <SearchKeyword />
    </Flex>
  )
}
