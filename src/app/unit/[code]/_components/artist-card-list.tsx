import { move } from "@dnd-kit/helpers"
import { DragDropProvider } from "@dnd-kit/react"
import { Container, Flex } from "@mantine/core"
import type React from "react"
import type { Artist } from "@/lib/types/artist"
import ArtistCard from "./artist-card"

export default function ArtistCardList({
  artists,
  setArtists,
  children,
}: {
  artists: Artist[]
  setArtists: React.Dispatch<React.SetStateAction<Artist[]>>
  children: React.ReactNode
}) {
  return (
    <DragDropProvider
      onDragEnd={(event) => {
        setArtists((items) => move(items, event))
      }}
    >
      <Container fluid>
        <Flex wrap={"wrap"} gap={"sm"}>
          {artists.map((artist, index) => (
            <ArtistCard key={artist.id} index={index} {...artist} />
          ))}
          {children}
        </Flex>
      </Container>
    </DragDropProvider>
  )
}
