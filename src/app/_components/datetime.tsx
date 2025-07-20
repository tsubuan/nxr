import { Text, TextProps } from "@mantine/core"
import { formatDatetime } from "@/lib/dates"

type DatetimeProps = {
  datetime: string,
  duration: number,
} & TextProps

export default function Datetime(props: DatetimeProps) {
  const { datetime, duration, ...rest} = props
  return (
    <Text {...rest}>
      {formatDatetime(datetime, duration)}
    </Text>
  )
}