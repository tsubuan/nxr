'use client'
import { startTransition, useActionState, useState } from "react"
import { useRouter } from "next/navigation"
import { Button, Group, Indicator, Stack } from "@mantine/core"
import { DatePicker, DatePickerProps } from "@mantine/dates"
import { IconDownload } from "@tabler/icons-react"
import { downloadProgram } from "@/lib/api/program"
import dayjs from "dayjs"
import '@mantine/dates/styles.css'

export default function FetchProgram(props: {
  dates: ReadonlyArray<string>,
}) {
  const today = dayjs().subtract(5, 'hour')
  const defaultDate = today.format('YYYY-MM-DD')
  const minDate = today.subtract(1, 'year').format('YYYY-MM-DD')
  const maxDate = today.add(6, 'day').format('YYYY-MM-DD')
  const [date, setDate] = useState<string | null>(defaultDate)
  const router = useRouter()

  const fetchProgram = async () => {
    return await downloadProgram(dayjs(date).format('YYYYMMDD'))
      .then((res) => res.success ? 'Radikoデータを取得しました。' : `Radikoデータの取得に失敗しました: ${res.message}`)
      .catch((e) => `Radikoデータの取得に失敗しました: ${e.message}`)
  }

  const [state, action, pending] = useActionState(fetchProgram, null)

  const dayRenderer: DatePickerProps['renderDay'] = (date) => {
    const day = dayjs(date).format('YYYY-MM-DD')
    return (
      <Indicator size={6} color="red" disabled={!props.dates?.includes(day)}>
        <div>{dayjs(date).date()}</div>
      </Indicator>
    )
  }

  return (
    <Stack gap={'md'} align="center">
      <DatePicker
        size="md"
        value={date}
        onChange={setDate}
        minDate={minDate}
        maxDate={maxDate}
        defaultDate={new Date()}
        renderDay={dayRenderer}
      />
      <Group justify="space-between">
        <Button
          size={'md'}
          rightSection={<IconDownload size={14} />}
          onClick={() => startTransition(action)}
          disabled={pending}
        >
          FETCH
        </Button>
        <Button
          size={'md'}
          onClick={router.back}
          color="green"
          disabled={pending}
        >
          DONE
        </Button>
      </Group>
      {state && <p>{state}</p>}
    </Stack>
  )
}