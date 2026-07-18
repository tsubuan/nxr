import {
  Badge,
  Box,
  Card,
  CardSection,
  HoverCard,
  HoverCardDropdown,
  HoverCardTarget,
  Image,
  Space,
  Stack,
  Text,
  Title,
} from "@mantine/core"
import dayjs from "dayjs"
import type React from "react"
import { formatDatetime } from "@/lib/dates"

export interface CommonCardProps {
  title: string
  stationCode: string
  stationName?: string
  artists?: string[]
  artwork?: string
  dateTime?: string
  duration?: number
  description?: string
  info?: string
  height: number
  children?: React.ReactNode
}

export default function CommonCard(props: CommonCardProps) {
  const datetime = dayjs(props.dateTime).format("YYYYMMDDHHmmss")
  const info = props.info || ""
  const desc = props.description || ""
  const link = props.dateTime ? `https://radiko.jp/#!/ts/${props.stationCode}/${datetime}` : undefined

  return (
    <Card shadow="sm" padding={"xs"} radius="md" withBorder w={350}>
      <CardSection>
        <a href={link} target="radiko_page">
          <Image
            src={props.artwork}
            alt={props.title}
            h={240}
            fallbackSrc="https://placehold.co/320x240?text=Placeholder"
          />
        </a>
      </CardSection>

      <Badge
        size={"lg"}
        pos={"absolute"}
        top={"var(--mantine-spacing-xs)"}
        right={"14px"}
        variant={"gradient"}
        gradient={{ from: "blue", to: "green" }}
      >
        {props.stationCode}
      </Badge>

      <Stack gap={"xs"} h={props.height}>
        <Box h={220}>
          <Title order={4} lineClamp={2}>
            {props.title}
          </Title>
          {props.stationName && <Text>{props.stationName}</Text>}
          {props.dateTime && props.duration && <Text>日時: {formatDatetime(props.dateTime, props.duration)}</Text>}
          {props.artists && (
            <Text size="md" lineClamp={1}>
              出演: {props.artists.join("、")}
            </Text>
          )}
          <Space h={"xs"} />
          {(info || desc) && (
            <HoverCard shadow={"md"} width={320} openDelay={500}>
              <HoverCardTarget>
                <Text c={"dimmed"} size="sm" lineClamp={3}>
                  {info.length > desc.length ? info : desc}
                </Text>
              </HoverCardTarget>
              <HoverCardDropdown>
                <Text size="sm">{desc}</Text>
                <Text size="sm">{info}</Text>
              </HoverCardDropdown>
            </HoverCard>
          )}
        </Box>
        {props.children}
      </Stack>
    </Card>
  )
}
