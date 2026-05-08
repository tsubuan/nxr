import { Avatar, Card, CardSection, Group, Paper, Stack, Text } from "@mantine/core"
import ArtistDeleteButton from "./artist-delete-button"
import ArtistEditButton from "./artist-edit-button"
import Link from "next/link"

export default function ArtistCard(props: {
  id: number,
  name: string,
  unitCode: string,
  unitName: string,
  avatarUrl: string | null,
  birthday: string | null,
}) {
  const cardHeight = 150

  return (
    <Card
      padding="xs"
      withBorder
      orientation="horizontal"
      w={{ base: '100%', md: '45%' }}
    >
      <CardSection inheritPadding px="xs">
        <Avatar
          src={props.avatarUrl}
          size={cardHeight}
          alt={props.name}
          component={Link}
          href={`${props.unitCode}/${props.id}`}
        />
      </CardSection>
      <CardSection inheritPadding px="lg" w="100%">
        <Stack justify="space-around" h={cardHeight}>
          <Paper>
            <Text fz="xl">
              {props.name}
            </Text>
            <Text fz="md">
              {props.unitName}
            </Text>
            <Text fz="md">
              {props.birthday ?? "-"}
            </Text>
          </Paper>

          <Group justify="flex-end">
            <ArtistEditButton {...props} />
            <ArtistDeleteButton {...props} />
          </Group>
        </Stack>
      </CardSection>
    </Card>
  )
}
