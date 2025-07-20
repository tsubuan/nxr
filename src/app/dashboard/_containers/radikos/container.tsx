import { fetchRadikosToday } from "@/lib/api/radiko"
import TodaysRadikoList from "../../_components/todays-radiko-list"

export default async function TodaysRadikoListContainer() {
  const radikos = await fetchRadikosToday()

  return <TodaysRadikoList radikos={radikos} />
}