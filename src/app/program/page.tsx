import { createSerializer, SearchParams } from "nuqs/server"
import { loadSearchParams, programSearchParams } from "./_components/search-params"
import { getPrograms } from "@/lib/api/program"
import { fetchStationOptions } from "@/lib/api/station"
import SearchProgramList from "./_components/search-program-list"

type PageProps = {
  searchParams: Promise<SearchParams>
}

export default async function ProgramPage({ searchParams }: PageProps) {
  const { fd, td, st, kw, so } = await loadSearchParams(searchParams)
  const serialize = createSerializer(programSearchParams)
  const query = serialize({ fd, td, st, kw, so })
  const [programs, stationOptions] = await Promise.all([
    getPrograms(query),
    fetchStationOptions()
  ])

  return (
    <SearchProgramList programs={programs} stationOptions={stationOptions} />
  )
}