import { Switch } from "@mantine/core"
import { useQueryState } from "nuqs"

export default function SearchScheduled() {
  const [scheculedOnly, setScheduledOnly] = useQueryState('so')

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setScheduledOnly(event.currentTarget.checked ? 'true' : 'false', { shallow: false })
  }

  return (
    <Switch
      checked={scheculedOnly === 'true'}
      onChange={handleChange}
      label="Scheduled Only"
    />
  )
}