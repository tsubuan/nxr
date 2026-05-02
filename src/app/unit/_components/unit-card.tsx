import { Badge, Card, CardSection, Image, OverflowList, Text } from "@mantine/core"
import Link from "next/link"

export default function UnitCard(props: {
  code: string,
  name: string,
  profileUrl: string | null,
  artists: string[],
}) {
  return (
    <Card
      padding="sm"
      withBorder
      orientation="horizontal"
      w={{ base: '100%', md: '45%' }}
    >
      <CardSection
        component={Link}
        href={`/unit/${props.code}`}
        inheritPadding
        p={6}
        withBorder
        miw={162}
      >
        <Image
          src={props.profileUrl || "https://placehold.co/150x100?text=No+Image"}
          w={150}
          alt={`${props.name} Profile Image`}
        />
      </CardSection>
      <CardSection inheritPadding px="lg">
        <Text fz="xl">
          {props.name}
        </Text>
        <div style={{ resize: 'horizontal', overflow: 'auto', maxWidth: '100%' }}>
          <OverflowList
            data={props.artists}
            gap={4}
            maxRows={3}
            renderOverflow={(items) => <Badge>+{items.length} more</Badge>}
            renderItem={(item, index) => <Badge key={index}>{item}</Badge>}
          />
        </div>
      </CardSection>
    </Card>
  )
}
