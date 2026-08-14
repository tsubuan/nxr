import { ActionIcon, Group, Stack, Title, Tooltip } from "@mantine/core"
import { IconArrowBackUp } from "@tabler/icons-react"
import { useRouter } from "next/navigation"
import { useState } from "react"
import type { Artist, Unit } from "@/lib/types/artist"
import ArtistAddButton from "./artist-add-button"
import ArtistCardList from "./artist-card-list"
import ReorderButton from "./artist-reorder-button"
import UnitDeleteButton from "./unit-delete-button"
import UnitEditButton from "./unit-edit-button"

export default function ArtistList({ unit }: { unit: Unit }) {
  const [artists, setArtists] = useState<Artist[]>(unit.artists)
  const router = useRouter()

  const modified = unit.artists.map((a) => a.id).join(",") !== artists.map((a) => a.id).join(",")

  return (
    <Stack align={"center"} gap={"md"} w={"100%"} p={"md"}>
      <Group justify="space-between" w="100%" align="center" px={"md"}>
        <Title order={2} onClick={router.back} style={{ cursor: "pointer" }}>
          {unit.name}
          <ActionIcon size="lg" variant="subtle">
            <IconArrowBackUp />
          </ActionIcon>
        </Title>
        <Group gap={"sm"} align="center" px="md">
          <UnitEditButton code={unit.code} />
          <ReorderButton unitCode={unit.code} artists={artists} status={modified} />
          <UnitDeleteButton id={unit.id} name={unit.name} disabled={artists.length > 0} />
        </Group>
      </Group>

      <ArtistCardList artists={artists} setArtists={setArtists}>
        <Tooltip label="Add New Artist">
          <ArtistAddButton unitCode={unit.code} />
        </Tooltip>
      </ArtistCardList>
    </Stack>
  )
}
