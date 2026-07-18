import { Divider, Stack } from "@mantine/core"
import { searchPrograms } from "@/lib/api/program"
import SearchBox from "./_components/search-box"
import SearchResults from "./_components/search-results"

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ kw: string | undefined; filter: "future" | "past" | undefined; area: string | undefined }>
}) {
  const { kw, filter, area } = await searchParams
  const programs = await searchPrograms({ keyword: kw || "", filter: filter || "", area: area || "" })

  return (
    <Stack align="stretch" justify="center" style={{ height: "100%" }} mt={"xs"}>
      <SearchBox />
      <Divider
        size={"xs"}
        label={
          programs.length > 0 ? `${programs.length} program${programs.length > 1 ? "s" : ""} found` : "No results found"
        }
      />
      <SearchResults programs={programs} />
    </Stack>
  )
}
