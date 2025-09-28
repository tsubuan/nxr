'use client'

import { ComboboxData, Divider, Stack } from "@mantine/core"
import { Program } from "@/lib/types/program"
import { StationOptionsContext } from "@/lib/context/station-options-context"
import SearchFilter from "./search-filter"
import ProgramList from "./program-list"

export default function SearchProgramList(props: {
  programs: Program[],
  stationOptions: ComboboxData,
}) {
  return (
    <StationOptionsContext.Provider value={props.stationOptions}>
      <Stack gap={'xs'}>
        <SearchFilter />
        <Divider size={'xs'} />
        <ProgramList programs={props.programs} />
      </Stack>
    </StationOptionsContext.Provider>
  )
}
