import CommonModal from "@/app/_components/common-modal"
import UnitCreateForm from "@/app/artist/_components/unit/unit-create-form"

export default function CreateUnitModal() {
  return (
    <CommonModal title="Create Unit">
      <UnitCreateForm />
    </CommonModal>
  )
}