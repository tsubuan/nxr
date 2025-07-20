'use client'
import { startTransition, useActionState, useState } from "react"
import { Button, Container, Stack } from "@mantine/core"
import { DatePicker } from "@mantine/dates"
import { IconDownload } from "@tabler/icons-react"
import { downloadRadiko } from "@/lib/api/radiko"
import dayjs from "dayjs"
import '@mantine/dates/styles.css'

export default function FetchRadiko() {
  const today = dayjs().subtract(5, 'hour')
  const defaultDate = today.format('YYYY-MM-DD')
  const minDate = today.subtract(6, 'day').format('YYYY-MM-DD')
  const maxDate = today.add(6, 'day').format('YYYY-MM-DD')
  const [date, setDate] = useState<string | null>(defaultDate)

  const fetchRadiko = async () => {
    return await downloadRadiko(dayjs(date).format('YYYYMMDD'))
      .then((res) => 'Radikoデータを取得しました。')
      .catch((error) => 'Radikoデータ取得に失敗しました。')
  }

  const [state, action, pending] = useActionState(fetchRadiko, null)

  return (
    <>
      <Container pt={'md'} size={'xs'}>
        <Stack gap={'md'} align="center">
          <DatePicker
            size="md"
            value={date}
            onChange={setDate}
            minDate={minDate}
            maxDate={maxDate}
          />
          <Button
            size={'md'}
            rightSection={<IconDownload size={14}/>}
            onClick={() => startTransition(action)}
            disabled={pending}
          >
            FETCH
          </Button>
          {state && <p>{state}</p>}
        </Stack>
      </Container>
    </>
  )
}