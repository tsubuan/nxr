import { Flex, Tooltip } from "@mantine/core"
import type { Unit } from "@/lib/types/artist"
import ArtistAddButton from "./artist-add-button"
import ArtistCard from "./artist-card"

export default function ArtistList(props: { unit: Unit }) {
  const { code, artists } = props.unit

  return (
    <Flex justify="flex-start" gap={"xs"} align="center" wrap="wrap">
      {artists.map((artist) => (
        <ArtistCard
          id={artist.id}
          key={artist.id}
          code={artist.code}
          name={artist.name}
          unitCode={artist.unitCode}
          unitName={artist.unitName}
          avatarUrl={artist.avatarUrl}
          birthday={artist.birthday}
        />
      ))}
      <Tooltip label="Add New Artist">
        <ArtistAddButton unitCode={code} />
      </Tooltip>
    </Flex>
  )
}
