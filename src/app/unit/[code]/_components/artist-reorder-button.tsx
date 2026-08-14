import { ActionIcon, Tooltip } from "@mantine/core"
import { IconRestore } from "@tabler/icons-react"
import { useRouter } from "next/navigation"
import { useActionState } from "react"
import { reorderArtists } from "@/lib/api/artist"
import type { Artist } from "@/lib/types/artist"

export default function ReorderButton({
  unitCode,
  artists,
  status,
}: {
  unitCode: string
  artists: Artist[]
  status: boolean
}) {
  const router = useRouter()
  const [_state, updateAction, isPending] = useActionState(async (_prevState) => {
    const res = await reorderArtists(
      unitCode,
      artists.map((a) => a.id),
    )
    if (!res.success) {
      return true
    }
    router.refresh()
    return false
  }, true)

  return (
    <form action={updateAction}>
      <Tooltip label="Fix order">
        <ActionIcon component="button" type="submit" variant="subtle" disabled={!status} loading={isPending}>
          <IconRestore />
        </ActionIcon>
      </Tooltip>
    </form>
  )
}
