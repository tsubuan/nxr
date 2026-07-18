import { Tabs, TabsList, TabsPanel, TabsTab, Text } from "@mantine/core"
import type { Region } from "@/lib/types/station"
import AreaList from "./area-list"

export default function RegionList(props: { regions: Region[] }) {
  const regions = props.regions

  const tabsList = regions.map((region) => (
    <TabsTab key={region.id} value={region.code}>
      <Text visibleFrom="sm">{region.name}</Text>
      <Text hiddenFrom="sm" size="xs">
        {region.shortName}
      </Text>
    </TabsTab>
  ))

  const tabsPanel = regions.map((region) => (
    <TabsPanel key={region.id} value={region.code} pt={"xs"}>
      <AreaList areas={region.areas} />
    </TabsPanel>
  ))

  return (
    <Tabs defaultValue={"kanto"} variant="default" color="blue" radius={"md"}>
      <TabsList grow>{tabsList}</TabsList>

      {tabsPanel}
    </Tabs>
  )
}
