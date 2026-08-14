import { useSortable } from "@dnd-kit/react/sortable"
import { Avatar, Card, Center, Group, Paper, Stack, Text } from "@mantine/core"
import { IconGripVertical } from "@tabler/icons-react"
import Link from "next/link"
import ArtistDeleteButton from "./artist-delete-button"
import ArtistEditButton from "./artist-edit-button"
import ArtistRefreshButton from "./artist-refresh-button"

const cardHeight = 150

export default function ArtistCard(props: {
  id: number
  index: number
  code: string
  name: string
  unitCode: string
  unitName: string
  avatarUrl: string | null
  birthday: string | null
  sortOrder: number
}) {
  const { id, index } = props
  const { ref, handleRef, isDragging } = useSortable({ id, index })

  const styles = {
    opacity: isDragging ? 0.5 : 1,
    paddingBottom: 4,
  }

  return (
    <Card
      ref={ref}
      padding="xs"
      withBorder
      orientation="horizontal"
      style={styles}
      w={{ base: 400, md: 480 }}>
      <Card.Section inheritPadding px="xs">
        <Center h={cardHeight}>
          <IconGripVertical
            ref={handleRef}
            style={{
              cursor: "grab"
            }}
          />
        </Center>
      </Card.Section>
      <Card.Section inheritPadding px="xs">
        <Avatar
          src={props.avatarUrl}
          size={cardHeight}
          alt={props.name}
          component={Link}
          href={`${props.unitCode}/${props.id}`}
        />
      </Card.Section>
      <Card.Section inheritPadding px="lg" w="100%">
        <Stack justify="space-around" h={cardHeight}>
          <Paper>
            <Text fz="xl">{props.name}</Text>
            <Text fz="md">{props.unitName}</Text>
            <Text fz="md">{props.birthday ?? "-"}</Text>
          </Paper>

          <Group justify="flex-end">
            <ArtistRefreshButton {...props} />
            <ArtistEditButton {...props} />
            <ArtistDeleteButton {...props} />
          </Group>
        </Stack>
      </Card.Section>
    </Card>
  )
}
