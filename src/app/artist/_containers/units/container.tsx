import { fetchUnits } from "@/lib/api/artist"
import UnitList from "../../_components/unit/unit-list"

export default async function UnitListContainer() {
  const units = await fetchUnits()

  return <UnitList units={units} />
}