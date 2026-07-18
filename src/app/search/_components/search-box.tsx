"use client"
import { Button, CloseButton, Container, Group, NativeSelect, SegmentedControl, TextInput } from "@mantine/core"
import { IconSearch } from "@tabler/icons-react"
import { useQueryState } from "nuqs"
import { areaData } from "@/lib/area-data"

export default function SearchBox() {
  const [keyword, setKeyword] = useQueryState("kw")
  const [area, setArea] = useQueryState("area", { defaultValue: "" })
  const [filter, setFilter] = useQueryState("filter", { defaultValue: "future" })

  return (
    <Container>
      <form action="/search" method="GET">
        <Group gap={"xs"} align="center" justify="center">
          <TextInput
            name="kw"
            leftSection={<IconSearch size={16} />}
            placeholder="Search..."
            style={{ width: "300px" }}
            value={keyword || ""}
            onChange={(event) => setKeyword(event.currentTarget.value)}
            rightSection={
              <CloseButton
                aria-label="Clear input"
                onClick={() => setKeyword("")}
                style={{ display: keyword ? undefined : "none" }}
              />
            }
          />
          <NativeSelect
            name="area"
            data={areaData}
            value={area || ""}
            style={{ marginLeft: "10px" }}
            onChange={(event) => setArea(event.currentTarget.value)}
          />
          <SegmentedControl
            name="filter"
            value={filter || ""}
            onChange={setFilter}
            data={[
              { label: "All", value: "" },
              { label: "Future", value: "future" },
              { label: "Past", value: "past" },
            ]}
            defaultValue="future"
            style={{ marginLeft: "10px" }}
          />
          <Button type="submit">Search</Button>
        </Group>
      </form>
    </Container>
  )
}
