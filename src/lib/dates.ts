import dayjs from "dayjs"
import "dayjs/locale/ja"

dayjs.locale("ja")

export function formatDatetime(datetime: string, duration: number): string {
  const start = dayjs(datetime)
  const end = start.add(duration, "m")
  return start.format("YYYY年MM月DD日(dd) HH:mm - ") + end.format("HH:mm")
}
