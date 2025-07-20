import { fetchPrograms } from "@/lib/api/program"
import ProgramList from "../../_components/program-list"
import { fetchStationOptions } from "@/lib/api/station"

export default async function ProgramListContainer() {
  const [programs, stationOptions] = await Promise.all([
    fetchPrograms(),
    fetchStationOptions(),
  ])

  return <ProgramList programs={programs} stationOptions={stationOptions}/>
}