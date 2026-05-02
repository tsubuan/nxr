import { fetchUnitByCode } from "@/lib/api/artist"
import UnitDetail from "../_components/unit-detail"

export default async function UnitPage({ params } : {
  params: Promise<{ code: string }>,
}) {
  const { code } = await params
  const unit = await fetchUnitByCode(code)

  return (
    <>
      <UnitDetail unit={unit} />
    </>
  )
}