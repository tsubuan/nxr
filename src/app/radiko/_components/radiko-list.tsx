'use client'
import { ComboboxData, Divider, Flex, Stack } from "@mantine/core"
import ScrollToTop from "@/app/_components/scroll-to-top"
import { Radiko } from "@/lib/types/radiko"
import useRadikoFilter from "../_hooks/use-radiko-filter"
import RadikoFilter from "./radiko-filter"
import { StationOptionsContext } from "@/lib/context/station-options-context"
import RadikoCard from "./radiko-card"

export default function RadikoList(props: {
  radikos: Radiko[],
  stationOptions: ComboboxData,
}) {
  const { conds, filter } = useRadikoFilter()

  return (
    <StationOptionsContext.Provider value={props.stationOptions}>
      <Stack gap={'xs'}>
        <RadikoFilter {...conds} />
        <Divider size={'xs'} />
        <Flex justify={'flex-start'} wrap={'wrap'} gap={'md'} w={'100%'}>
          {props.radikos.filter(filter).map((radiko) => (
            <RadikoCard
              key={radiko.id}
              radiko={radiko}
            />
          ))}
        </Flex>
      </Stack>
      <ScrollToTop />
    </StationOptionsContext.Provider>
  )
}