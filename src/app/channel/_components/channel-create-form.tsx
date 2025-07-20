import { Channel } from "@/lib/types/channel"
import ChannelForm from "@/app/_components/channel/channel-form"

type ChannelCreateFormProps = {
  onSubmit: (channel: Channel) => void,
  onCancel: () => void,
}

export default function ChannelCreateForm(props: ChannelCreateFormProps) {
  const initialValues = {
    id: 0,
    code: '',
    title: '',
    artwork: '',
    description: '',
    link: '',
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