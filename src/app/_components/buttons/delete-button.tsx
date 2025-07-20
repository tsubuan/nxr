import { ActionIcon, Tooltip } from "@mantine/core"
import { IconTrash } from "@tabler/icons-react"

export default function DeleteButton(props: {
  onClick: () => void,
}) {
  return (
    <Tooltip label="Delete">
      <ActionIcon
        variant={'filled'}
        color="red"
        onClick={props.onClick}
      >
        <IconTrash size={16} />
      </ActionIcon>
    </Tooltip>
  )
}