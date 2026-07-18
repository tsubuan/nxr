import { ActionIcon } from "@mantine/core"
import { IconEdit } from "@tabler/icons-react"
import Link from "next/link"

export default function UnitEditButton(props: { code: string }) {
  return (
    <ActionIcon size="lg" variant="subtle" color="primary" component={Link} href={`/unit/${props.code}/edit-unit`}>
      <IconEdit />
    </ActionIcon>
  )
}
