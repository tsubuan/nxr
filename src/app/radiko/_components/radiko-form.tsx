import { Button, Divider, Fieldset, Group, NumberInput, Stack, TagsInput, Textarea, TextInput } from "@mantine/core"
import { useForm } from "@mantine/form"
import { DateTimePicker } from "@mantine/dates"
import { RadikoProps } from "@/lib/types/radiko"
import StationSelect from "@/app/_components/station-select"

export default function RadikoForm(props: {
  initialValues: RadikoProps,
  onSubmit: (radiko: RadikoProps) => void,
  onCancel: () => void,
}) {
  const form = useForm({
    mode: 'uncontrolled',
    initialValues: props.initialValues,

    validate: {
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
          <TagsInput
            withAsterisk
            label="Artists"
            key={form.key('artists')}
            {...form.getInputProps('artists')}
          />
          <DateTimePicker
            withAsterisk
            label="Datetime"
            locale="ja"
            valueFormat="YYYY/MM/DD HH:mm"
            timePickerProps={{ format: '24h', withDropdown: true }}
            key={form.key("dateTime")}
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
          <TagsInput
            label="Tags"
            key={form.key('tag')}
            {...form.getInputProps('tag')}
          />
        </Stack>
        <Divider my={'md'} />
        <Group justify="flex-end">
          <Button color="red" onClick={props.onCancel}>
            CANCEL
          </Button>
          <Button type="submit">
            UPDATE
          </Button>
        </Group>
      </Fieldset>
    </form>
  )
}