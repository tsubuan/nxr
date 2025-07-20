import CommonModal from "@/app/_components/common-modal"
import ArtistCreateForm from "@/app/artist/_components/artist/artist-create-form"

export default function CrateArtistModal() {
  return (
    <CommonModal title="Create Artist">
      <ArtistCreateForm />
    </CommonModal>
  )
}