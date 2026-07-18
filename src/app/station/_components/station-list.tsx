"use client"
import { Checkbox, Image, TableTd, TableTr, Text } from "@mantine/core"
import { useState } from "react"
import { updateAreaChecked } from "@/lib/api/station"
import type { Area, Station } from "@/lib/types/station"
import StationRating from "./station-rating"

export default function StationList(props: { area: Area; stations: Station[] }) {
  const area = props.area
  const stations = props.stations
  const [checked, setChecked] = useState(area.checked)

  const toggleChecked = async (check: boolean) => {
    updateAreaChecked(area.id, check).then(() => {
      setChecked(check)
    })
  }

  return (
    <>
      {stations.map((station) => (
        <TableTr key={station.code}>
          <TableTd width={100}>
            <Checkbox
              checked={checked}
              label={area.name}
              onChange={(event) => toggleChecked(event.currentTarget.checked)}
            />
          </TableTd>
          <TableTd width={224} visibleFrom="sm">
            <Image src={station.logo} alt={station.code} />
          </TableTd>
          <TableTd>
            <Text size="sm" hiddenFrom="sm">
              {station.name}
            </Text>
            <Text size="xl" visibleFrom="sm">
              {station.name}
            </Text>
          </TableTd>
          <TableTd>
            <StationRating {...station} />
          </TableTd>
        </TableTr>
      ))}
    </>
  )
}
