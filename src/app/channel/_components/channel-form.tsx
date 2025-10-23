import { useForm } from "@mantine/form"
import {
  Button,
  Divider,
  Fieldset,
  Group,
  NumberInput,
  Stack,
  Textarea,
  TextInput
} from "@mantine/core"
import { ChannelProps } from "@/lib/types/channel"

export type ChannelFormProps = {
  initialValues: ChannelProps,
  submitLabel?: string,
  onSubmit: (channel: ChannelProps) => void,
  cancelLabel?: string,
  onCancel: () => void,
}

export default function ChannelForm(props: ChannelFormProps) {
  const form = useForm({
    mode: 'uncontrolled',
    initialValues: props.initialValues,
    validate: {
      code: (value) => (/^[0-9A-Za-z_]+$/.test(value) ? null : 'Invalid code'),
      title: (value) => (/^\s*$/.test(value) ? 'Title required.' : null),
    },
  })

  const handleSubmit = async (values: typeof form.values) => {
    props.onSubmit(values)
  }

  return (
    <form onSubmit={form.onSubmit(handleSubmit)}>
      <Fieldset legend="Channel">
        <Stack gap={'md'}>
          <TextInput
            withAsterisk
            label="Code"
            key={form.key('code')}
            {...form.getInputProps('code')}
          />
          <TextInput
            withAsterisk
            label="Title"
            key={form.key('title')}
            {...form.getInputProps('title')}
          />
          <TextInput
            label="Artwork"
            key={form.key('artwork')}
            {...form.getInputProps('artwork')}
          />
          <TextInput
            label="Link"
            key={form.key('link')}
            {...form.getInputProps('link')}
          />
          <Textarea
            label="Description"
            key={form.key('description')}
            {...form.getInputProps('description')}
          />
          <NumberInput
            withAsterisk
            label="Feed Period"
            min={0}
            key={form.key('feedPeriod')}
            {...form.getInputProps('feedPeriod')}
          />
        </Stack>
        <Divider my={'md'} />
        <Group justify="flex-end">
          <Button color="red" onClick={props.onCancel}>
            {props.cancelLabel || 'CANCEL'}
          </Button>
          <Button type="submit" loading={form.submitting}>
            {props.submitLabel || 'SUBMIT'}
          </Button>
        </Group>
      </Fieldset>
    </form>
  )
}