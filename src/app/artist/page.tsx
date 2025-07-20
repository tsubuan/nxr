import { Suspense } from "react"
import { Tabs, TabsList, TabsPanel, TabsTab, Text } from "@mantine/core"
import Loading from "../_components/loading"
import ArtistListContainer from "./_containers/artists"
import UnitListContainer from "./_containers/units"

export default async function Artist() {
  return (
    <Tabs defaultValue={'artist'} variant="outline" px={'sm'} mt={'sm'}>
      <TabsList>
        <TabsTab value="artist">
          <Text fw={500}>Artists</Text>
        </TabsTab>
        <TabsTab value="unit">
          <Text fw={500}>Units</Text>
        </TabsTab>
      </TabsList>

      <TabsPanel value="artist">
        <Suspense fallback={<Loading />}>
          <ArtistListContainer />
        </Suspense>
      </TabsPanel>
      <TabsPanel value="unit">
        <Suspense fallback={<Loading />}>
          <UnitListContainer />
        </Suspense>
      </TabsPanel>
    </Tabs>
  )
}