import { Input, TextInput } from "@mantine/core"
import { IconSearch } from "@tabler/icons-react"
import { useQueryState } from "nuqs"

export default function SearchKeyword() {
  const [keyword, setKeyword] = useQueryState('kw')

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setKeyword(event.currentTarget.value, { shallow: false })
  }

  return (
    <TextInput
      value={keyword || ''}
      onChange={handleChange}
      placeholder="Search by keyword"
      leftSection={<IconSearch />}
      rightSection={!!keyword ? <Input.ClearButton onClick={() => setKeyword(null, { shallow: false })} /> : undefined}
      style={{ width: '20em' }}
    />
  )
}
