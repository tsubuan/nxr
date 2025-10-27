'use client'
import { Button, CloseButton, Container, Group, SegmentedControl, TextInput } from "@mantine/core"
import { IconSearch } from "@tabler/icons-react"
import { usePathname } from "next/navigation"
import { useQueryState } from "nuqs"

export default function SearchBox() {
  const [keyword, setKeyword] = useQueryState('kw')
  const [filter, setFilter] = useQueryState('filter', { defaultValue: 'FUTURE' })
  const path = usePathname()

  return (
    <Container>
      <form action={path} method="get">
        <Group gap={"xs"} align="center" justify="center">
        <TextInput
          name="kw"
          leftSection={<IconSearch size={16} />}
          placeholder="Search..."
          style={{ width: '300px' }}
          value={keyword || ''}
          onChange={(event) => setKeyword(event.currentTarget.value)}
          rightSection={
            <CloseButton
              aria-label="Clear input"
              onClick={() => setKeyword('')}
              style={{ display: keyword ? undefined : 'none' }}
            />
          }
        />
        <SegmentedControl
          name="filter"
          value={filter || 'ALL'}
          onChange={setFilter}
          data={[
            { label: 'All', value: 'ALL' },
            { label: 'Future', value: 'FUTURE' },
            { label: 'Past', value: 'PAST' },
          ]}
          defaultValue="ALL"
          style={{ marginLeft: '10px' }}
        />
        <Button type="submit">Search</Button>
        </Group>
      </form>
    </Container>
  )
}