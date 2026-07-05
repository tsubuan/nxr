import { updateProfile } from "@/lib/api/profile"
import { ActionIcon, Tooltip } from "@mantine/core"
import { IconRefresh } from "@tabler/icons-react"
import { useActionState } from "react"

export default function ArtistRefreshButton(props: {
  id: number,
  code: string,
}) {
  const [state, refresh, isPending] = useActionState(async (currentState) => {
    await updateProfile(props.id)
    return true
  }, false)

  return (
    <Tooltip label="Refresh profile">
      <form action={refresh}>
        <ActionIcon
          variant="subtle"
          size="md"
          disabled={isPending}
          component="button"
          type="submit"
        >
          <IconRefresh />
        </ActionIcon>
      </form>
    </Tooltip>
  )
}