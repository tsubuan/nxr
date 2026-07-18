import CommonModal from "@/app/_components/common-modal"
import CreateChannelPage from "@/app/channel/create/page"

export default async function CreateChannelModal() {
  return (
    <CommonModal title="Create Channel">
      <CreateChannelPage />
    </CommonModal>
  )
}
