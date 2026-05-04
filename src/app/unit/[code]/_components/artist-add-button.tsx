import Link from "next/link"
import { ActionIcon } from "@mantine/core"
import { IconCirclePlus } from "@tabler/icons-react"

export default function ArtistAddButton(props: {
  unitCode: string,
}) {
  return (
    <ActionIcon
      component={Link}
      variant={'light'}
      color={'gray'}
      radius={'lg'}
      size={150}
      href={`/unit/${props.unitCode}/create-artist`}
    >
      <IconCirclePlus size={150}/>
    </ActionIcon>
  )
}