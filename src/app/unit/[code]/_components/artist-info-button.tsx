import Link from "next/link"
import { ActionIcon, Tooltip } from "@mantine/core"
import { IconInfoCircle } from "@tabler/icons-react"

export default function ArtistInfoButton(props: {
  id: number,
  unitCode: string,
}) {
  return (
    <Tooltip label="About Artist">
      <ActionIcon
        variant="subtle"
        color="blue"
        size="md"
        component={Link} href={`/unit/${props.unitCode}/${props.id}`}
      >
        <IconInfoCircle />
      </ActionIcon>
    </Tooltip>
  )
}