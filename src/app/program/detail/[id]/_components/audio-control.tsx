import dayjs from "dayjs"

const MEDIA_URL='https://tsubuan.com/radio/contents/radiko'

export default function AudioControl({
  dateTime,
  code,
}: {
  dateTime: string,
  code: string,
}) {
  return (
    <audio
      controls
      src={`${MEDIA_URL}/${dayjs(dateTime).format('YYYYMMDDHHmm')}-${code}.m4a`}
    />
  )
}