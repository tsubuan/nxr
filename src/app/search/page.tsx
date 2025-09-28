import { Divider, Stack } from "@mantine/core"
import { searchPrograms } from "@/lib/api/program"
import SearchBox from "./_components/search-box"
import SearchResults from "./_components/search-results"

export default async function SearchPage({
  searchParams
}: {
  searchParams: Promise<{
    kw: string | undefined,
    filter: 'FUTURE' | 'PAST' | 'ALL' |undefined,
  }>
}) {
  const { kw, filter } = await searchParams
  const programs = await searchPrograms(kw || '', filter || '')

  return (
    <Stack align="stretch" justify="center" style={{ height: '100%' }} mt={'xs'}>
      <SearchBox />
      <Divider
        size={'xs'}
        label={programs.length > 0 ? `${programs.length} program${programs.length > 1 ? 's' : ''} found` : 'No results found'}
      />
      <SearchResults programs={programs} />
    </Stack>
  )
}