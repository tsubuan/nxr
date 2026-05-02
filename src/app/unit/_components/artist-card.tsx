import Link from "next/link"
import { Button, Card, CardSection, Image, Text } from "@mantine/core"

export default function ArtistCard(props: {
  id: number,
  name: string,
  unitName: string,
  profileUrl: string | null,
  birthday?: string | null,
}) {
  return (
    <Card
      padding="xs"
      withBorder
      orientation="horizontal"
      w={{ base: '100%', md: '45%' }}
    >
      <CardSection inheritPadding px="xs" withBorder>
        <Image
          src={props.profileUrl || "https://placehold.co/150x150?text=No+Image"}
          height={150}
          alt="Artist Image"
        />
      </CardSection>
      <CardSection inheritPadding px="lg">
        <Text fz="xl">
          {props.name}
        </Text>
        <Text fz="md">
          {props.unitName}
        </Text>
        <Text fz="md">
          {props.birthday ? props.birthday : "-"}
        </Text>
        <Button
          component={Link}
          href={`/artist/edit-artist/${props.id}`}
          variant="filled"
          color="blue"
          mt="md"
        >
          Edit
        </Button>
      </CardSection>
    </Card>
  )
}
