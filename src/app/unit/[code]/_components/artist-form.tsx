import { Button, Divider, Fieldset, Group, NumberInput, Stack, Switch, TextInput } from "@mantine/core"
import { DatePickerInput } from "@mantine/dates"
import { useForm } from "@mantine/form"
import { ArtistProps } from "@/lib/types/artist"
import UnitSelect from "../[id]/_components/unit-select"

export default function ArtistForm(props: {
  initialValues: ArtistProps,
  onSubmit: (artist: ArtistProps) => void,
  onCancel: () => void,
}) {
  const form = useForm({
    mode: 'uncontrolled',
    initialValues: props.initialValues,
    validate: {
      name: (value) => (/^\s*$/.test(value) ? 'Name required.' : null),
      code: (value) => (!/^\w{0,32}$/.test(value) ? 'Invalid code.' : null),
      sortOrder: (value) => (!value || value<1 || value>9999 ? 'SortOrder out of range.' : null),
    }
  })

  const handleSubmit = async (values: typeof form.values) => {
    props.onSubmit(values)
  }

  return (
    <form onSubmit={form.onSubmit(handleSubmit)}>
      <Fieldset legend="Artist">
        <Stack gap={'md'}>
          <TextInput
            withAsterisk
            label="Name"
            key={form.key('name')}
            {...form.getInputProps('name')}
          />
          <DatePickerInput
            label="Birthday"
            key={form.key('birthday')}
            locale="ja"
            valueFormat="YYYY年MM月DD日"
            {...form.getInputProps('birthday')}
          />
          <UnitSelect
            label="Unit"
            key={form.key('unitCode')}
            {...form.getInputProps('unitCode')}
          />
          <Group justify={'flex-start'} gap={'lg'}>
            <Switch
              label="Need Fix"
              key={form.key('needFix')}
              {...form.getInputProps('needFix', { type: 'checkbox' })}
            />
            <Switch
              label="Checked"
              key={form.key('checked')}
              {...form.getInputProps('checked', { type: 'checkbox' })}
            />
          </Group>
          <TextInput
            label="Code"
            key={form.key('code')}
            {...form.getInputProps('code')}
          />
          <NumberInput
            label="SortOrder"
            key={form.key('sortOrder')}
            min={1}
            max={9999}
            allowDecimal={false}
            {...form.getInputProps('sortOrder')}
          />
        </Stack>
        <Divider my={'md'} />
        <Group justify="flex-end">
          <Button color="red" onClick={props.onCancel}>
            CANCEL
          </Button>
          <Button type="submit" loading={form.submitting}>
            {props.initialValues.id ? 'UPDATE' : 'CREATE'}
          </Button>
        </Group>
      </Fieldset>
    </form>
  )
}