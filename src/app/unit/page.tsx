import { fetchUnits } from "@/lib/api/artist"
import UnitList from "./_components/unit-list"

export const dynamic = 'force-dynamic'

export default async function Unit() {
  const units = await fetchUnits()

  return (
    <UnitList units={units} />
  )
}