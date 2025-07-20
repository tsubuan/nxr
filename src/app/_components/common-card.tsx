import {
  Badge,
  Box,
  Card,
  Grid,
  Group,
  Image,
  Space,
  Stack,
  Text,
  Title,
} from "@mantine/core"
import { formatDatetime } from "@/lib/dates"
import dayjs from "dayjs"
import React from "react"

export default function CommonCard(props: {
  title: string,
  stationCode: string,
  artwork?: string,
  dateTime?: string,
  duration?: number,
  artists?: string,
  info?: string,
  description?: string,
  height: number,
  children?: React.ReactNode,
  editButton?: React.ReactNode,
  deleteButton?: React.ReactNode,
}) {
  const datetime = dayjs(props.dateTime).format('YYYYMMDDHHmmss')
  const info = props.info || ''
  const desc = props.description || ''

  return (
    <Card shadow="sm" padding={'xs'} radius="md" withBorder w={350}>
      <Card.Section>
        <a href={`https://radiko.jp/#!/ts/${props.stationCode}/${datetime}`} target="radiko_page">
          <Image
            src={props.artwork}
            h={240}
            fallbackSrc="https://placehold.co/320x240?text=Placeholder"
          />
        </a>
      </Card.Section>

      <Badge
        size={'lg'}
        pos={'absolute'}
        top={'var(--mantine-spacing-xs)'}
        right={'14px'}
        variant={'gradient'}
        gradient={{ from: 'blue', to: 'green' }}
      >
        {props.stationCode}
      </Badge>

      <Stack gap={'xs'} h={props.height}>
        <Box h={220}>
          <Title order={4} lineClamp={3}>{props.title}</Title>
          {props.artists &&
            <Text size="md" lineClamp={1}>出演: {props.artists}</Text>
          }
          {props.dateTime && props.duration &&
            <Text>{formatDatetime(props.dateTime, props.duration)}</Text>
          }
          <Space h={'xs'}/>
          <Text c={'dimmed'} size='sm' lineClamp={3}>{info.length > desc.length ? info : desc}</Text>
        </Box>
        <Grid align={'center'} mx={1}>
          <Grid.Col span={'auto'}>
            {props.children}
          </Grid.Col>
          <Grid.Col span={3}>
            <Group justify={'flex-end'} gap={4}>
              {props.editButton}
              {props.deleteButton}
            </Group>
          </Grid.Col>
        </Grid>
      </Stack>
    </Card>
  )
}