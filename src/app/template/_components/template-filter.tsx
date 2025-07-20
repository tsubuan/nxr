import { Flex } from "@mantine/core"
import { IconBuildingBroadcastTower } from "@tabler/icons-react"
import StationSelect from "@/app/_components/station-select"

type TemplateFilterProps = {
  station: string | null,
  setStation: (station: string | null) => void,
}

export default function TemplateFilter({
  station,
  setStation,
}: TemplateFilterProps) {
  return (
    <Flex justify={'flex-start'} align={'center'} gap={'md'} px={'xs'}>
      <StationSelect
        value={station}
        handleSelect={setStation}
        leftSection={<IconBuildingBroadcastTower />}
        style={{ width: '16em' }}
      />
    </Flex>
  )
}