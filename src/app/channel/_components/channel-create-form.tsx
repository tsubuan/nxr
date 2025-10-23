import { Channel } from "@/lib/types/channel"
import ChannelForm from "./channel-form"

export default function ChannelCreateForm(props: {
  onSubmit: (channel: Channel) => void,
  onCancel: () => void,
}) {
  const initialValues = {
    id: 0,
    code: '',
    title: '',
    artwork: '',
    description: '',
    link: '',
    feedPeriod: 14,
  }

  return (
    <ChannelForm
      initialValues={initialValues}
      submitLabel="CREATE"
      onCancel={props.onCancel}
      onSubmit={props.onSubmit}
    />
  )
}