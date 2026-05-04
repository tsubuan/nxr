'use client'

import { useRouter } from "next/navigation"
import { Artist } from "@/lib/types/artist"
import { Container } from "@mantine/core"
import ArtistEditForm from "./artist-edit-form"

export default function ArtistEditPage({ artist } : {
  artist: Artist,
}) {
  const router = useRouter()
  
  return (
    <Container>
      <ArtistEditForm artist={artist} onCancel={router.back} />
    </Container>
  )
}