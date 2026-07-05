'use client'
import { useRouter } from "next/navigation"
import { Badge, Button, Center, Container, Flex, Image, SimpleGrid, Stack, Text, Title } from "@mantine/core"
import { Carousel, CarouselSlide } from "@mantine/carousel"
import { Profile } from "@/lib/types/profile"
import '@mantine/carousel/styles.css'

export default function ArtistDetail({
  name,
  unitName,
  profile,
}: {
  name: string,
  unitName: string,
  profile?: Profile,
}) {
  const router = useRouter()

  return (
    <Container fluid p={{ base: 'sm', md: 'md' }}>
      <Title order={2}>
        {name}
      </Title>
      <Text fz="md">
        {unitName}
      </Text>

      <Stack gap={'md'} w="100%" py={'md'}>
        <Flex justify="space-between" align="flex-start" direction={{ base: "column", sm: "row" }} gap="md">
          <Stack>
            {profile?.details && (
              <SimpleGrid cols={{ base: 1, xl: 2 }} spacing="xl" verticalSpacing="md">
                {profile.details.map((detail, index) => (
                  <div key={index}>
                    <Text fw="bold">{detail.key}</Text>
                    {detail.key === "メンバーカラー" && profile.colorCode ? (
                      <Badge color={profile.colorCode} size="lg" radius="sm" autoContrast>
                        {detail.value}
                      </Badge>
                    ) : (
                      <Text>{detail.value}</Text>
                    )}
                  </div>
                ))}
              </SimpleGrid>
            )}
          </Stack>
          <Center>
            <Carousel withIndicators h={{ base: 410, sm: 550 }}>
              {profile?.profileUrls.map((url, index) => (
                <CarouselSlide key={index}>
                  <Image
                    src={url}
                    fit="contain"
                    h={{ base: 410, sm: 550 }}
                    radius="lg"
                    alt="Artist Image"
                    fallbackSrc="https://placehold.co/475x550?text=No+Image"
                  />
                </CarouselSlide>
              ))}
            </Carousel>
          </Center>
        </Flex>

        <Button fullWidth onClick={router.back}>
          Back
        </Button>
      </Stack>
    </Container>
  )
}