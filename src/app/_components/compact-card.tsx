import {
  Card,
  CardSection,
  Image,
  Stack,
  Text,
  Title
} from "@mantine/core"
import Datetime from "./datetime"

type CompactCardProps = {
  title: string,
  artists: string,
  datetime: string,
  duration: number,
  artwork: string,
}

export default function CompactCard(props: CompactCardProps) {
  return (
    <Card shadow="sm" padding={'xs'} radius={'sm'} withBorder w={280}>
      <CardSection>
        <Image src={props.artwork} h={160} />
      </CardSection>
      <Stack gap={2} h={160}>
        <Title order={5} lineClamp={2}>{props.title}</Title>
        <Text fw={500} lineClamp={2}>出演: {props.artists}</Text>
        <Datetime datetime={props.datetime} duration={props.duration} />
      </Stack>
    </Card>
  )
}