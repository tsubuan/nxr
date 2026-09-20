import { Badge, Card, CardSection, Image, OverflowList, Stack, Text } from "@mantine/core"
import Link from "next/link"
import type { Artist } from "@/lib/types/artist"

export default function UnitCard(props: { code: string; name: string; avatarUrl: string | null; artists: Artist[] }) {
  return (
    <Card padding="sm" withBorder orientation="horizontal" w={{ base: "100%", md: "45%" }}>
      <CardSection component={Link} href={`/unit/${props.code}`} inheritPadding p="xs" miw={162}>
        <Image
          src={props.avatarUrl || "https://placehold.co/150x100?text=No+Image"}
          w={150}
          alt={`${props.name} Profile Image`}
        />
      </CardSection>
      <CardSection inheritPadding px="lg">
        <Stack>
          <Text fz="xl">{props.name}</Text>
          <div style={{ resize: "horizontal", overflow: "auto", maxWidth: "100%" }}>
            <OverflowList
              data={props.artists}
              gap={4}
              maxRows={3}
              renderOverflow={(items) => <Badge>+{items.length} more</Badge>}
              renderItem={(item, index) => (
                <Badge
                  key={index}
                  component={Link}
                  href={`/unit/${props.code}/${item.id}`}
                  style={{ cursor: "pointer" }}
                >
                  {item.name}
                </Badge>
              )}
            />
          </div>
        </Stack>
      </CardSection>
    </Card>
  )
}
