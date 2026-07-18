import CommonModal from "@/app/_components/common-modal"
import CreateUnitPage from "@/app/unit/create-unit/page"

export default async function CreateUnitModal() {
  return (
    <CommonModal title="Create Unit">
      <CreateUnitPage />
    </CommonModal>
  )
}
