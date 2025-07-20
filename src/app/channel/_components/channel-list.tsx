import { Flex, Stack } from "@mantine/core"
import { Channel } from "@/lib/types/channel"
import ChannelItem from "./channel-item"

export default function ChannelList(props: {
  channels: Channel[],
}) {
  const channels = props.channels

  return (
    <>
      <Stack gap={'xs'}>
        <Flex justify={'flex-start'} wrap={'wrap'} gap={'md'} w={'100%'}>
          {channels.map((channel) => (
            <ChannelItem
              key={channel.id}
              channel={channel}
            />
          ))}
        </Flex>
      </Stack>
    </>
  )
}