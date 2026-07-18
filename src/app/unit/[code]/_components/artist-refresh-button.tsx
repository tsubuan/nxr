import { ActionIcon, Tooltip } from "@mantine/core"
import { IconRefresh } from "@tabler/icons-react"
import { useActionState } from "react"
import { updateProfile } from "@/lib/api/profile"

export default function ArtistRefreshButton(props: { id: number; code: string }) {
  const [_state, refresh, isPending] = useActionState(async (_currentState) => {
    await updateProfile(props.id)
    return true
  }, false)

  return (
    <Tooltip label="Refresh profile">
      <form action={refresh}>
        <ActionIcon variant="subtle" size="md" disabled={isPending} component="button" type="submit">
          <IconRefresh />
        </ActionIcon>
      </form>
    </Tooltip>
  )
}
