import { fetchUnit } from "@/lib/api/artist"
import UnitEditForm from "../../_components/unit/unit-edit-form"

export default async function UnitEditContainer(props: {
  params: Promise<{ id: number }>
}) {
  const { id } = await props.params
  const unit = await fetchUnit(id)

  return <UnitEditForm unit={unit} />
}