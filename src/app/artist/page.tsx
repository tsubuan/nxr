import { Suspense } from "react"
import { notFound } from "next/navigation"
import { Tabs, TabsList, TabsPanel, TabsTab, Text } from "@mantine/core"
import { fetchArtists, fetchUnits } from "@/lib/api/artist"
import UnitList from "./_components/unit/unit-list"
import ArtistList from "./_components/artist/artist-list"
import Loading from "../_components/loading"

export const dynamic = 'force-dynamic'

export default async function Artist() {
  const [artists, units] = await Promise.all([
    fetchArtists(),
    fetchUnits()
  ])

  if (!artists || !units) {
    notFound()
  }

  return (
    <Tabs defaultValue={'artist'} variant="outline" px={0} mt={'xs'}>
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
          <ArtistList artists={artists} />
        </Suspense>
      </TabsPanel>
      <TabsPanel value="unit">
        <Suspense fallback={<Loading />}>
          <UnitList units={units} />
        </Suspense>
      </TabsPanel>
    </Tabs>
  )
}