import EditButton from "@/app/_components/buttons/edit-button"
import { Radiko } from "@/lib/types/radiko"

export default function RadikoEditButton(props: {
  radiko: Radiko,
}) {
  const { id } = props.radiko

  return (
    <EditButton href={`/radiko/edit/${id}`} />
  )
}