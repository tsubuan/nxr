import { Badge, Card, CardSection, Flex, Image, Stack, Text, Title } from "@mantine/core"
import { Channel } from "@/lib/types/channel"
import ChannelEditButton from "./channel-edit-button"
import ChannelDeleteButton from "./channel-delete-button"
import ChannelFeedButton from "./channel-feed-button"

export default function ChannelCard(props: {
  channel: Channel,
}) {
  const channel = props.channel

  return (
    <Card shadow="md" padding={'xs'} radius={'md'} withBorder w={320}>
      <CardSection>
        <Image
          src={channel.artwork}
          alt={channel.title}
          h={320}
          fallbackSrc="https://placehold.co/320x320?text=No+Image"
        />
      </CardSection>
      <Badge
        size={'lg'}
        pos={'absolute'}
        top={'var(--mantine-spacing-xs)'}
        right={'14px'}
        variant={'gradient'}
        gradient={{ from: 'pink', to: 'yellow' }}
      >
        {channel.code}
      </Badge>

      <Stack gap={'xs'} h={80}>
        <Title order={5} lineClamp={2}>
          {channel.title}
          <ChannelFeedButton channelCode={channel.code} webUrl={process.env.WEB_URL || 'http://localhost:3000'} />
        </Title>
        <Text>{channel.description}</Text>
      </Stack>

      <Flex justify={'flex-end'} gap={4}>
          <ChannelEditButton channel={channel} />
          <ChannelDeleteButton channel={channel} />
      </Flex>
    </Card>
  )
}