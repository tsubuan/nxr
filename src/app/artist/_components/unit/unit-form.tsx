import { Fieldset, Stack, TextInput, Switch, Divider, Group, Button, NumberInput } from "@mantine/core"
import { useForm } from "@mantine/form"
import { UnitProps } from "@/lib/types/artist"

type UnitFormProps = {
  initialValues: UnitProps,
  onSubmit: (unit: UnitProps) => void,
  onCancel: () => void,
}

export default function UnionForm(props: UnitFormProps) {
  const form = useForm({
    mode: 'uncontrolled',
    initialValues: props.initialValues,
    validate: {
      code: (value) => (/^\s*$/.test(value) ? 'Code required.' : null),
      name: (value) => (/^\s*$/.test(value) ? 'Name required.' : null),
      sortOrder: (value) => (!value || value<1 || value>9999 ? 'SortOrder out of range.' : null),
    }
  })

  const handleSubmit = async (values: typeof form.values) => {
    props.onSubmit(values)
  }

  return (
    <form onSubmit={form.onSubmit(handleSubmit)}>
      <Fieldset legend="Unit">
        <Stack gap={'md'}>
          <TextInput
            withAsterisk
            label="Code"
            key={form.key('code')}
            {...form.getInputProps('code')}
          />
          <TextInput
            withAsterisk
            label="Name"
            key={form.key('name')}
            {...form.getInputProps('name')}
          />
          <Switch
            label="Checked"
            key={form.key('checked')}
            {...form.getInputProps('checked', { type: 'checkbox' })}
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