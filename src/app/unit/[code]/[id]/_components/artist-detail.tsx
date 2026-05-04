'use client'
import { useRouter } from "next/navigation"
import { Box, Button, Center, Container, Group, Image, Stack, Text, Title } from "@mantine/core"
import { Artist } from "@/lib/types/artist"

export default function ArtistDetail({
  artist,
}: {
  artist: Artist,
}) {
  const router = useRouter()

  return (
    <Container>
      <Stack gap={'md'} w="100%" p={'md'}>
        <Center hiddenFrom="sm">
          <Image
            src={artist.profileUrl || "https://placehold.co/400x400?text=No+Image"}
            w={400}
            alt="Artist Image"
          />
        </Center>

        <Group justify="space-between" align="flex-start">
          <Stack>
            <Title order={2}>
              {artist.name}
            </Title>
            <Text fz="md">
              {artist.unitName}
            </Text>
            <Text fz="md">
              {artist.birthday ?? "-"}
            </Text>
          </Stack>
          <Box visibleFrom="sm">
            <Image
              src={artist.profileUrl || "https://placehold.co/400x400?text=No+Image"}
              w={400}
              alt="Artist Image"
            />
          </Box>
        </Group>

        <Button fullWidth onClick={router.back}>
          Back
        </Button>
      </Stack>
    </Container>
  )
}