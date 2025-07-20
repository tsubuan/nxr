import { notFound } from "next/navigation"
import { Container } from "@mantine/core"
import { fetchChannel } from "@/lib/api/channel"
import ChannelEditForm from "../../_components/channel-edit-form"

export default async function EditChannel({
    params,
}: {
    params: Promise<{ id: number }>
}) {
  const { id } = await params
  const channel = await fetchChannel(id)

  if (!channel) {
    notFound()
  }
  
  return (
    <Container size={'sm'}>
      <ChannelEditForm channel={channel} />
    </Container>
  )
}