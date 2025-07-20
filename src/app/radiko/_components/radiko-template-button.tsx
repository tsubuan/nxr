import Link from "next/link"
import { ActionIcon, Tooltip } from "@mantine/core"
import { IconBookmarkPlus } from "@tabler/icons-react"
import { Radiko } from "@/lib/types/radiko"

export default function RadikoTemplateButton(props: {
  radiko: Radiko,
}) {
  const { radiko } = props

  if (!radiko.templateCode) {
      return (
        <Tooltip label='Create Template'>
          <ActionIcon
            component={Link}
            variant="filled"
            color="teal"
            href={`/radiko/create-template/${radiko.id}`}
          >
            <IconBookmarkPlus size={16} />
          </ActionIcon>
        </Tooltip>
      )
    }
    return null
}