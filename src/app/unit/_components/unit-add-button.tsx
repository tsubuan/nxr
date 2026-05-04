import Link from "next/link"
import { ActionIcon } from "@mantine/core"
import { IconCirclePlus } from "@tabler/icons-react"

export default function UnitAddButton() {
  return (
    <ActionIcon
      component={Link}
      variant={'light'}
      color={'gray'}
      radius={'lg'}
      size={120}
      href={'/unit/create-unit'}
    >
      <IconCirclePlus size={150}/>
    </ActionIcon>
  )
}