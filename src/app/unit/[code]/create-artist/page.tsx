import ArtistCreateForm from "./_components/artist-create-form"

export default async function NewArtistPage({ params } : {
  params: Promise<{ code: string }>,
}) {
  const { code } = await params

  return (
    <ArtistCreateForm unitCode={code} />
  )
}