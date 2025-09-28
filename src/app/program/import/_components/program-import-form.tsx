'use client'
import { useRouter } from "next/navigation"
import { Badge, Button, Divider, Fieldset, Group, Stack, Text, TextInput, Title } from "@mantine/core"
import { useForm } from "@mantine/form"
import { notifications } from "@mantine/notifications"
import { Program } from "@/lib/types/program"
import Datetime from "@/app/_components/datetime"
import { updateProgramCode } from "@/lib/api/program"

export default function ProgramImportForm(props: {
  program: Program,
}) {
  const { program } = props
  const router = useRouter()
  const form = useForm({
    mode: 'uncontrolled',
    initialValues: {
      code: program.stationCode.replace(/-/g, '_'),
    },

    validate: {
      code: (value) => !value || (/^[0-9A-Za-z_]+$/.test(value) ? null : 'Invalid code'),
    }
  })

  const handleSubmit = async (values: typeof form.values) => {
    updateProgramCode(program.id, values.code).then((res) => {
      if (res.success) {
        notifications.show({
          title: 'Success',
          message: `Program code updated: ${values.code}`
        })
        router.back()
      } else {
        notifications.show({
          color: 'red',
          title: 'Error',
          message: res.message,
        })
      }
    })
  }

  return (
    <form onSubmit={form.onSubmit(handleSubmit)}>
      <Fieldset legend="Program">
        <TextInput
          withAsterisk
          label="Code"
          key={form.key('code')}
          {...form.getInputProps('code')}
        />
        <Stack mt={'md'} gap={'sm'}>
            <Title order={2}>{program.title}</Title>
            <Group justify={'flex-start'} gap={'xs'}>
              <Badge color="pink">{program.stationCode}</Badge>
              <Text fw={400}>{program.stationName}</Text>
            </Group>
            <Datetime fw={400} datetime={program.dateTime} duration={program.duration} />
            <Text fw={400}>出演： {program.artists}</Text>
        </Stack>
        <Divider my="md" />
        <Group justify="flex-end">
          <Button color="red" onClick={router.back}>CANCEL</Button>
          <Button type="submit">IMPORT</Button>
        </Group>
      </Fieldset>
    </form>
  )
}
