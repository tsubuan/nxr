import { ActionIcon, BoxProps, Container, Drawer, Group, Stack, Text } from "@mantine/core"
import { useDisclosure } from "@mantine/hooks"
import { IconSearch } from "@tabler/icons-react"
import SearchStation from "./search-station"
import SearchDate from "./search-date"
import SearchKeyword from "./search-keyword"

export default function SearchFilterButton(props: BoxProps) {
  const [opened, { open, close }] = useDisclosure(false)

  return (
    <>
      <Drawer
        opened={opened}
        onClose={close}
        title="Search Filters"
        padding="md"
        position="top"
        radius={'md'}
        offset={24}
      >
        <Container fluid>
          <Stack gap={'md'}>
            <Stack gap={'xs'}>
              <Text>Date range:</Text>
              <SearchDate />
            </Stack>
            <Stack gap={'xs'}>
              <Text>Station:</Text>
              <SearchStation />
            </Stack>
            <Stack gap={'xs'}>
              <Text>Keyword:</Text>
              <SearchKeyword />
            </Stack>
          </Stack>
        </Container>
      </Drawer>
      <ActionIcon
        variant="default"
        hiddenFrom="sm"
        size={36}
        {...props}
      >
        <IconSearch size={20} onClick={open}/>
      </ActionIcon>
    </>
  )
}
