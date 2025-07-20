import { Table, TableTbody } from "@mantine/core"
import { Area } from "@/lib/types/station"
import StationList from "./station-list"

export default function AreaList(props: {
  areas: Area[],
}) {
  const areas = props.areas

  const rows = areas.map((area) => (
    <StationList key={area.code} area={area} stations={area.stations} />
  ))

  return (
    <Table>
      <TableTbody>
        {rows}
      </TableTbody>
    </Table>
  )
}