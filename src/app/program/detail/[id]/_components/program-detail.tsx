'use client'
import { useRouter } from "next/navigation"
import { Badge, Button, Card, CardSection, Center, Container, Group, Image, Stack, Text, Title } from "@mantine/core"
import { Program } from "@/lib/types/program"
import Datetime from "@/app/_components/datetime"
import AudioControl from "./audio-control"

export default function ProgramDetail(props: {
  program: Program,
}) {
  const { program } = props
  const router = useRouter()

  return (
    <Container size={'xs'}>
      <Card withBorder radius={'md'} p={'md'}>
        <CardSection>
          <Center>
            <Image
              radius={'md'}
              src={program.artwork}
              alt={program.title}
              w={320}
              fallbackSrc="https://placehold.co/320x240?text=No+Image"
            />
          </Center>
        </CardSection>

        <CardSection mt={'md'} p={'md'}>
          <Stack gap={'xs'}>
            <Title order={2}>{program.title}</Title>
            <Group justify={'flex-start'} gap={'xs'}>
              <Badge color="pink">{program.stationCode}</Badge>
              <Text fw={400}>{program.stationName}</Text>
            </Group>
            <Datetime fw={400} datetime={program.dateTime} duration={program.duration} />
            <Text fw={400}>出演： {program.artists.join('、')}</Text>
            {program.performers && (
              <Text fw={400}>出演*： {program.performers}</Text>
            )}
            <Text fw={300}>{program.description}</Text>
            <Text fw={300}>{program.info}</Text>
            {program.contentLength > 0 && <AudioControl dateTime={program.dateTime} code={program.code || ''} />}
          </Stack>
        </CardSection>

        <CardSection mt={'md'} p={'md'}>
          <Group justify={'flex-end'}>
            <Button onClick={router.back}>
              DONE
            </Button>
          </Group>
        </CardSection>
      </Card>
    </Container>
  )
}