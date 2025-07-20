'use client'
import { ComboboxData, Divider, Flex, Stack } from "@mantine/core"
import { Program } from "@/lib/types/program"
import ScrollToTop from "@/app/_components/scroll-to-top"
import useProgramFilter from "../_hooks/use-program-filter"
import ProgramFilter from "./program-filter"
import { StationOptionsContext } from "@/lib/context/station-options-context"
import ProgramCard from "./program-card"

type ProgramListProps = {
  programs: Program[],
  stationOptions: ComboboxData,
}

export default function ProgramList(props: ProgramListProps) {
  const { dates, setDates, station, setStation, filter } = useProgramFilter()

  return (
    <StationOptionsContext.Provider value={props.stationOptions}>
      <Stack gap={'xs'}>
        <ProgramFilter
          dates={dates}
          setDates={setDates}
          station={station}
          setStation={setStation}
        />
        <Divider size={'xs'} />
        <Flex justify={'flex-start'} wrap={'wrap'} gap={'md'} w={'100%'}>
          {props.programs.filter(filter).map((program) => (
            <ProgramCard
              key={program.id}
              program={program}
            />
          ))}
        </Flex>
      </Stack>
      <ScrollToTop />
    </StationOptionsContext.Provider>
  )
}