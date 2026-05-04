import { notFound } from "next/navigation"
import CommonModal from "@/app/_components/common-modal"
import UnitEditForm from "@/app/unit/[code]/edit-unit/_components/unit-edit-form"
import { fetchUnitByCode } from "@/lib/api/artist"

export default async function EditUnitModal({ params }: {
  params: Promise<{ code: string}>,
}) {
  const { code } = await params
    const unit = await fetchUnitByCode(code)
  
    if (!unit) {
      return notFound()
    }
  
    return (
      <CommonModal title="Edit Unit">
        <UnitEditForm unit={unit} />
      </CommonModal>
    )
}