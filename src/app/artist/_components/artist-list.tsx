import { Flex } from "@mantine/core"
import { Artist } from "@/lib/types/artist"
import ArtistCard from "./artist-card"

export default function ArtistList(props: {
  artists: Artist[],
}) {
  const artists = props.artists

  return (
    <>
      <Flex justify="flex-start" gap={'xs'} align="center" wrap="wrap">
        {artists.map((artist) => (
          <ArtistCard
            id={artist.id}
            key={artist.id}
            name={artist.name}
            unitName={artist.unitName}
            profileUrl={artist.profileUrl}
            birthday={artist.birthday}
          />
        ))}
      </Flex>
    </>
  )
}