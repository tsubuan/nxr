import { notFound } from "next/navigation"
import { fetchUnit } from "@/lib/api/artist"
import CommonModal from "@/app/_components/common-modal"
import UnitEditForm from "@/app/artist/_components/unit/unit-edit-form"

export default async function UnitEditModal(props: {
  params: Promise<{ id: number }>
}) {
  const { id } = await props.params
  const unit = await fetchUnit(id)

  if (!unit) {
    notFound()
  }

  return (
    <CommonModal title="Edit Unit">
      <UnitEditForm unit={unit} />
    </CommonModal>
  )
}