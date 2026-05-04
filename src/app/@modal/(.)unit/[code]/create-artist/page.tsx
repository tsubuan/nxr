import CommonModal from "@/app/_components/common-modal"
import ArtistCreatePage from "@/app/unit/[code]/create-artist/_components/arttist-create-page"

export default async function CreateArtistModal({ params } : {
  params: Promise<{ unitCode: string}>,
}) {
  const { unitCode } = await params

  return (
    <CommonModal title="Create Artist">
      <ArtistCreatePage unitCode={unitCode} />
    </CommonModal>
  )
}