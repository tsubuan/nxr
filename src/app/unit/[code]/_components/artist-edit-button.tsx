import { ActionIcon, Tooltip } from "@mantine/core"
import { IconEdit } from "@tabler/icons-react"
import Link from "next/link"

export default function ArtistEditButton(props: { id: number; unitCode: string }) {
  return (
    <Tooltip label="Edit Artist">
      <ActionIcon
        variant="subtle"
        size="md"
        component={Link}
        href={`/unit/${props.unitCode}/${props.id}/edit-artist`}
        color="blue"
      >
        <IconEdit />
      </ActionIcon>
    </Tooltip>
  )
}
