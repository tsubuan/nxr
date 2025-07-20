import { ActionIcon, Tooltip } from "@mantine/core"
import { IconPencil } from "@tabler/icons-react"
import Link from "next/link"

export default function EditButton(props: {
  href: string,
}) {
  return (
    <Tooltip label="Edit">
      <ActionIcon
        component={Link}
        variant={'filled'}
        href={props.href}
      >
        <IconPencil size={16} />
      </ActionIcon>
    </Tooltip>
  )
}