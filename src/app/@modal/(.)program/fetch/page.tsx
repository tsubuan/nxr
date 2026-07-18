import CommonModal from "@/app/_components/common-modal"
import FetchProgramPage from "@/app/program/fetch/page"

export default async function FetchProgramModal() {
  return (
    <CommonModal title="Fetch Program">
      <FetchProgramPage />
    </CommonModal>
  )
}
