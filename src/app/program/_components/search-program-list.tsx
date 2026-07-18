"use client"
import { type ComboboxData, Divider, Stack } from "@mantine/core"
import { StationOptionsContext } from "@/lib/context/station-options-context"
import type { Program } from "@/lib/types/program"
import ProgramList from "./program-list"
import SearchFilter from "./search-filter"

export default function SearchProgramList(props: { programs: Program[]; stationOptions: ComboboxData }) {
  return (
    <StationOptionsContext.Provider value={props.stationOptions}>
      <Stack gap={"xs"}>
        <SearchFilter />
        <Divider size={"xs"} />
        <ProgramList programs={props.programs} />
      </Stack>
    </StationOptionsContext.Provider>
  )
}
