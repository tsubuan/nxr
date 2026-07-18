"use client"
import { Badge, Button, Card, CardSection, Container, Image, Stack } from "@mantine/core"
import {
  IconArticle,
  IconBuildingBroadcastTower,
  IconCalendar,
  IconClock,
  IconNews,
  IconUsers,
  IconZoomCheck,
} from "@tabler/icons-react"
import { useRouter } from "next/navigation"
import type { Template } from "@/lib/types/template"
import TemplateData from "./template-data"

export default function TemplateDetail(props: { template: Template }) {
  const { template } = props
  const router = useRouter()

  return (
    <Container fluid>
      <Card shadow="sm" padding="lg" radius="md" withBorder>
        <CardSection>
          <Image
            radius={"md"}
            src={template.artwork}
            alt={template.title}
            height={240}
            width={"auto"}
            fit={"contain"}
            fallbackSrc="https://placehold.co/320x240?text=Placeholder"
          />
        </CardSection>

        <Badge variant="gradient" gradient={{ from: "blue", to: "green" }} size={"lg"} mt="sm">
          {template.code}
        </Badge>

        <Stack mt="md">
          <TemplateData icon={IconBuildingBroadcastTower} title="Station" description={template.stationName} />
          <TemplateData icon={IconArticle} title="Title" description={template.title} />
          <TemplateData icon={IconNews} title="Title Pattern" description={template.titlePattern} />
          <TemplateData icon={IconUsers} title="Artists" description={template.artists.join(", ")} />
          <TemplateData icon={IconCalendar} title="Day of Week" description={template.dayOfWeek || ""} />
          <TemplateData icon={IconClock} title="Start Time" description={template.startTime} />
          <TemplateData icon={IconZoomCheck} title="Auto Import" description={template.autoImport ? "Yes" : "No"} />
        </Stack>

        <Button fullWidth mt="md" onClick={router.back}>
          OK
        </Button>
      </Card>
    </Container>
  )
}
