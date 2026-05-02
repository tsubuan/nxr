'use client'
import { useRouter } from "next/navigation"
import { Button, Stack, Title } from "@mantine/core"
import { Unit } from "@/lib/types/artist"
import ArtistList from "./artist-list"

export default function UnitDetail(props: {
  unit: Unit,
}) {
  const { unit } = props
  const router = useRouter()

  return (
    <>
      <Stack align="center" gap={'md'} w="100%" p={'md'}>
        <Title order={2}>
          {unit.name}
        </Title>
        <ArtistList artists={unit.artists} />
        <Button fullWidth onClick={router.back}>
          Back
        </Button>
      </Stack>
    </>
  )
}
