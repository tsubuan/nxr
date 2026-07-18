"use client"
import { Flex, Tooltip } from "@mantine/core"
import type { Unit } from "@/lib/types/artist"
import UnitAddButton from "./unit-add-button"
import UnitCard from "./unit-card"

export default function UnitList(props: { units: Unit[] }) {
  const units = props.units

  return (
    <Flex justify="flex-start" gap={"sm"} align="center" wrap="wrap">
      {units.map((unit) => (
        <UnitCard
          key={unit.id}
          code={unit.code}
          name={unit.name}
          avatarUrl={unit.avatarUrl}
          artists={unit.artists.map((artist) => artist.name)}
        />
      ))}
      <Tooltip label="Add New Unit">
        <UnitAddButton />
      </Tooltip>
    </Flex>
  )
}
