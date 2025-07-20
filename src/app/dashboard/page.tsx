import { Suspense } from "react"
import { Tabs, TabsList, TabsPanel, TabsTab, Text } from "@mantine/core"
import TodaysRadikoListContainer from "./_containers/radikos"
import TodaysProgramListContainer from "./_containers/programs"
import Loading from "../_components/loading"
import FetchRadiko from "./_components/fetch-radiko"

export default async function Dashboard() {
  return (
    <Tabs defaultValue={'radiko'} variant="outline" px={'md'} mt={'sm'}>
      <TabsList>
        <TabsTab value="radiko"><Text fw={500}>Radiko</Text></TabsTab>
        <TabsTab value="program"><Text fw={500}>Program</Text></TabsTab>
        <TabsTab value="fetch"><Text fw={500}>Fetch</Text></TabsTab>
      </TabsList>

      <TabsPanel value="radiko">
        <Suspense fallback={<Loading />}>
          <TodaysRadikoListContainer />
        </Suspense>
      </TabsPanel>
      <TabsPanel value="program">
        <Suspense fallback={<Loading />}>
          <TodaysProgramListContainer />
        </Suspense>
      </TabsPanel>
      <TabsPanel value="fetch">
        <FetchRadiko />
      </TabsPanel>
    </Tabs>
  )
}