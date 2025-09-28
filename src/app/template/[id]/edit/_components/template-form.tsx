import '@mantine/dates/styles.css'
import { useRouter } from 'next/navigation'
import { useForm } from "@mantine/form"
import {
  Button,
  Divider,
  Fieldset,
  Group,
  Select,
  Stack,
  Switch,
  TagsInput,
  TextInput
} from "@mantine/core"
import { TimePicker } from "@mantine/dates"
import { TemplateProps } from "@/lib/types/template"
import StationSelect from "@/app/_components/station-select"

export default function TemplateForm(props: {
  initialValues: TemplateProps,
  submitLabel: string,
  onSubmit: (template: TemplateProps) => void,
}) {
  const router = useRouter()
  const form = useForm({
    mode: 'uncontrolled',
    initialValues: props.initialValues,

    validate: {
      code: (value) => (/^[0-9A-Za-z_]+$/.test(value) ? null : 'Invalid code'),
      stationCode: (value) => (/^[-0-9A-Za-z_]+$/.test(value) ? null : 'Invalid station code'),
      title: (value) => (/^\s*$/.test(value) ? 'Title required.' : null),
    },
  })

  const handleSubmit = async (values: typeof form.values) => {
    props.onSubmit(values)
  }

  return (
    <form onSubmit={form.onSubmit(handleSubmit)}>
      <Fieldset legend="Template">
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
            label="Title Pattern"
            key={form.key('titlePattern')}
            {...form.getInputProps('titlePattern')}
          />
          <TagsInput
            label="Artists"
            data={props.initialValues.artists}
            key={form.key('artists')}
            {...form.getInputProps('artists')}
          />
          <TimePicker
            label="Time"
            key={form.key('startTime')}
            clearable
            withDropdown
            {...form.getInputProps('startTime')}
          />
          <Select
            label="Day of Week"
            data={['SUNDAY', 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY']}
            key={form.key('dayOfWeek')}
            clearable
            {...form.getInputProps('dayOfWeek')}
          />
          <TextInput
            label="Artwork"
            key={form.key('artwork')}
            {...form.getInputProps('artwork')}
          />
          <Switch
            label="Auto Import"
            key={form.key('autoImport')}
            {...form.getInputProps('autoImport', { type: 'checkbox' })}
          />
        </Stack>
        <Divider my={'md'} />
        <Group justify="flex-end">
          <Button color="red" onClick={router.back}>
            CANCEL
          </Button>
          <Button type="submit" loading={form.submitting}>
            {props.submitLabel}
          </Button>
        </Group>
      </Fieldset>
    </form>
  )
}