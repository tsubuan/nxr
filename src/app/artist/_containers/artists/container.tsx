import { fetchArtists } from "@/lib/api/artist"
import ArtistList from "../../_components/artist/artist-list"

export default async function ArtistListContainer() {
  const artists = await fetchArtists()

  return <ArtistList artists={artists} />
}