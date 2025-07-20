import { Button, Divider, Fieldset, Group, NumberInput, Stack, Textarea, TextInput } from "@mantine/core"
import { useForm } from "@mantine/form"
import { DateTimePicker } from "@mantine/dates"
import { ProgramProps } from "@/lib/types/program"
import StationSelect from "@/app/_components/station-select"
import { useRouter } from "next/navigation"

type ProgramFormProps = {
  initialValues: ProgramProps,
  submitLabel?: string,
  onSubmit: (program: ProgramProps) => void,
}

export default function ProgramForm(props: ProgramFormProps) {
  const router = useRouter()
  const form = useForm({
    mode: 'uncontrolled',
    initialValues: props.initialValues,

    validate: {
      code: (value) => (/^[0-9A-Za-z_]+$/.test(value) ? null : 'Invalid code'),
      stationCode: (value) => (/^[0-9A-Za-z_]+$/.test(value) ? null : 'Invalid station code'),
      title: (value) => (/^\s*$/.test(value) ? 'Title required.' : null),
      duration: (value) => (value > 0) ? null : 'Duration required',
    },
  })

  const handleSubmit = async (values: typeof form.values) => {
    props.onSubmit(values)
  }

  return (
    <form onSubmit={form.onSubmit(handleSubmit)}>
      <Fieldset legend="Program">
        <Stack gap={'md'}>
          <TextInput
            withAsterisk
            label="Code"
            key={form.key('code')}
            {...form.getInputProps('code')}
          />
          <StationSelect
            withAsterisk
            required
            label="Station"
            key={form.key('stationCode')}
            {...form.getInputProps('stationCode')}
          />
          <TextInput
            withAsterisk
            label="Title"
            key={form.key('title')}
            {...form.getInputProps('title')}
          />
          <TextInput
            withAsterisk
            label="Artists"
            key={form.key('artists')}
            {...form.getInputProps('artists')}
          />
          <DateTimePicker
            withAsterisk
            label="Datetime"
            key={form.key("dateTime")}
            locale="ja"
            valueFormat="YYYY/MM/DD HH:mm"
            timePickerProps={{ format: '24h', withDropdown: true }}
            {...form.getInputProps('dateTime')}
          />
          <NumberInput
            withAsterisk
            label="Duration"
            key={form.key('duration')}
            {...form.getInputProps('duration')}
          />
          <TextInput
            label="Artwork"
            key={form.key('artwork')}
            {...form.getInputProps('artwork')}
          />
          <Textarea
            label="Description"
            key={form.key('description')}
            {...form.getInputProps('description')}
          />
          <Textarea
            label="Info"
            key={form.key('info')}
            {...form.getInputProps('info')}
          />
        </Stack>
        <Divider my={'md'} />
        <Group justify="flex-end">
          <Button color="red" onClick={router.back}>
            CANCEL
          </Button>
          <Button type="submit">
            {props.submitLabel || 'SUBMIT'}
          </Button>
        </Group>
      </Fieldset>
    </form>
  )
}