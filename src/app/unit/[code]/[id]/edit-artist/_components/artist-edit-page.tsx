"use client"

import { Container } from "@mantine/core"
import { useRouter } from "next/navigation"
import type { Artist } from "@/lib/types/artist"
import ArtistEditForm from "./artist-edit-form"

export default function ArtistEditPage({ artist }: { artist: Artist }) {
  const router = useRouter()

  return (
    <Container>
      <ArtistEditForm artist={artist} onCancel={router.back} />
    </Container>
  )
}
