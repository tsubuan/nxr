import { Flex, Stack } from "@mantine/core"
import { Channel } from "@/lib/types/channel"
import ChannelCard from "./channel-card"
import ChannelAddButton from "./channel-add-button"

export default function ChannelList(props: {
  channels: Channel[],
}) {
  const channels = props.channels

  return (
    <>
      <Stack gap={'xs'}>
        <Flex justify={'flex-start'} wrap={'wrap'} gap={'md'} w={'100%'}>
          {channels.map((channel) => (
            <ChannelCard
              key={channel.id}
              channel={channel}
            />
          ))}
          <ChannelAddButton />
        </Flex>
      </Stack>
    </>
  )
}