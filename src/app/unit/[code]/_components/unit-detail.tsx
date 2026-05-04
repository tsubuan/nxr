'use client'
import { useRouter } from "next/navigation"
import { ActionIcon, Group, Stack, Title } from "@mantine/core"
import { IconArrowBackUp } from "@tabler/icons-react"
import { Unit } from "@/lib/types/artist"
import ArtistList from "./artist-list"
import ScrollToTop from "@/app/_components/scroll-to-top"
import UnitDeleteButton from "./unit-delete-button"
import UnitEditButton from "./unit-edit-button"

export default function UnitDetail(props: {
  unit: Unit,
}) {
  const { unit } = props
  const router = useRouter()

  return (
    <>
      <Stack align="center" gap={'md'} w="100%" p={'md'}>
        <Group justify="space-between" w="100%" align="center" px={'md'}>
          <Title order={2} onClick={router.back} style={{ cursor: 'pointer' }}>
            {unit.name}
            <ActionIcon
              size="lg"
              variant="subtle"
            >
              <IconArrowBackUp />
            </ActionIcon>
          </Title>
          <Group gap={'sm'} align="center" px="md">
            <UnitEditButton code={unit.code} />

            <UnitDeleteButton
              id={unit.id}
              name={unit.name}
              disabled={unit.artists.length > 0}
            />
          </Group>
        </Group>

        <ArtistList unit={unit} />
      </Stack>

      <ScrollToTop />
    </>
  )
}
