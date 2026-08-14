"use client"
import { Container } from "@mantine/core"
import ScrollToTop from "@/app/_components/scroll-to-top"
import type { Unit } from "@/lib/types/artist"
import ArtistList from "./artist-list"

export default function UnitDetail({ unit }: { unit: Unit }) {

  return (
    <Container fluid>
      <ArtistList unit={unit} />
      <ScrollToTop />
    </Container>
  )
}
