import { fetchProgramsToday } from "@/lib/api/program"
import TodaysProgramList from "../../_components/todays-program-list"

export default async function TodaysProgramListContainer() {
  const programs = await fetchProgramsToday()

  return <TodaysProgramList programs={programs} />
}