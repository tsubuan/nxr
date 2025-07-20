'use client'
import { ComboboxData, Divider, Flex, Stack } from "@mantine/core"
import { Template } from "@/lib/types/template"
import { StationOptionsContext } from "@/lib/context/station-options-context"
import ScrollToTop from "@/app/_components/scroll-to-top"
import TemplateCard from "./template-card"
import TemplateFilter from "./template-filter"
import useTemplateFilter from "../_hooks/use-template-filter"

export default function TemplateList(props: {
  templates: Template[],
  stationOptions: ComboboxData,
}) {
  const { station, setStation, filter } = useTemplateFilter()

  return (
    <StationOptionsContext.Provider value={props.stationOptions}>
      <Stack gap={'xs'}>
        <TemplateFilter
          station={station}
          setStation={setStation}
        />
        <Divider size={'xs'} />
        <Flex justify={'flex-start'} wrap="wrap" gap={'md'} w={'100%'}>
          {props.templates.filter(filter).map((template) => (
            <TemplateCard
              key={template.id}
              template={template}
            />
          ))}
        </Flex>
      </Stack>
      <ScrollToTop />
    </StationOptionsContext.Provider>
  )
}