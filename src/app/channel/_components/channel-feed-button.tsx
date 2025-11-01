'use client'

import { ActionIcon, CopyButton, Tooltip } from "@mantine/core"
import { IconCheck, IconCopy } from "@tabler/icons-react"

export default function ChannelFeedButton(props: {
  channelCode: string,
  webUrl: string,
}) {
  return (
    <CopyButton value={`${props.webUrl}/feed/${props.channelCode}.xml`}>
      {({ copied, copy }) => (
        <Tooltip label={copied ? 'Copied' : 'Copy feed URL'} withArrow position="right">
          <ActionIcon onClick={copy} variant="subtle">
            {copied ? <IconCheck size={16} /> : <IconCopy size={16} />}
          </ActionIcon>
        </Tooltip>
      )}
    </CopyButton>
  )
}