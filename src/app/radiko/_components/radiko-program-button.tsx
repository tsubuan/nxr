import Link from "next/link"
import { Button, Tooltip } from "@mantine/core"
import { IconCheck, IconLibraryPlus, IconPlayerPlay } from "@tabler/icons-react"
import { Radiko } from "@/lib/types/radiko"

export default function RadikoProgramButton(props: {
  radiko: Radiko,
}) {
  const { radiko } = props

  if (radiko.programCode) {
      const icon = radiko.downloaded ? <IconPlayerPlay /> : <IconCheck />
      return (
        <Button
          size="compact-md"
          color={'teal'}
          leftSection={icon}
        >
          {radiko.programCode}
        </Button>
      )
    } else {
      return (
        <Tooltip label='Import Program'>
          <Button
            component={Link}
            size={'compact-md'}
            color={'teal'}
            leftSection={<IconLibraryPlus />}
            href={`/radiko/create-program/${radiko.id}`}
          >
            {radiko.templateCode || 'IMPORT'}
          </Button>
        </Tooltip>
      )
    }
}