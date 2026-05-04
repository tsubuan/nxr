import { Card, CardSection, Group, Image, Paper, Stack, Text } from "@mantine/core"
import ArtistDeleteButton from "./artist-delete-button"
import ArtistEditButton from "./artist-edit-button"
import ArtistInfoButton from "./artist-info-button"

export default function ArtistCard(props: {
  id: number,
  name: string,
  unitCode: string,
  unitName: string,
  profileUrl: string | null,
  birthday?: string | null,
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
        <Image
          src={props.profileUrl || "https://placehold.co/150x150?text=No+Image"}
          height={cardHeight}
          alt="Artist Image"
        />
      </CardSection>
      <CardSection inheritPadding px="lg">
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

          <Group>
            <ArtistInfoButton {...props} />
            <ArtistEditButton {...props} />
            <ArtistDeleteButton {...props} />
          </Group>
        </Stack>
      </CardSection>
    </Card>
  )
}
